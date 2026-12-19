#!/usr/bin/env python3
"""PyTune Studio — prepare affiche la cible, stage ouvre Studio, switch redirige le domaine nu vers www."""
import argparse
from datetime import datetime, timezone
import difflib
import fcntl
import os
from pathlib import Path
import re
import subprocess
import sys
import time

CONF = Path("/home/gabriel/nginx/conf/default.conf")
CERT = "/etc/letsencrypt/live/pytune-split"
NGINX = ["docker", "exec", "pytune-nginx", "nginx"]
APP = "https://studio.pytune.com"
MARK = "# PyTune Studio — coexistence"
CUT = "# PyTune Studio — adresse publique www"
APEX = "https://pytune.com"
WWW = "https://www.pytune.com"
CONTAINER_CONF = "/etc/nginx/conf.d/default.conf"
HTTP = """
server {
    listen 80;
    server_name pytune.com www.pytune.com studio.pytune.com;
    return 307 https://$host$request_uri;
}
"""
PUBLIC = """
    location ~ ^/(?:about|contacts|discover|for|how-it-works|legal|plan-(?:enterprise|faith|indy|pro)|plans|privacy|terms)(?:/|$) {
        return 307 https://www.pytune.com$request_uri;
    }

"""
LEGACY = r"""
    # Liens qui ouvraient l'application à la racine.
    if ($request_uri ~* "^/[?](?:[^&]*&)*(?:pwa_installed|externalOauthProvider|access_token|refresh_token|redirect_uri)=") {
        return 307 https://studio.pytune.com$request_uri;
    }

    # Retirer l'ancien service worker sans effacer les données du navigateur.
    location = /sw.js {
        default_type application/javascript;
        add_header Cache-Control "no-store";
        return 200 'self.addEventListener("install", e => e.waitUntil(self.skipWaiting())); self.addEventListener("activate", e => e.waitUntil(self.registration.unregister()));';
    }

    location ~ ^/dashboard(?:-pro)?/?$ {
        return 307 https://studio.pytune.com/studio$is_args$args;
    }
    location ~ ^/register/?$ {
        return 307 https://studio.pytune.com/signup$is_args$args;
    }
    location ~ ^/profile/?$ {
        return 307 https://studio.pytune.com/user$is_args$args;
    }
    # Certains anciens courriels contiennent un slug après l'UUID.
    location ~ "^/listings/([a-fA-F0-9-]{36})/[^/]+/?$" {
        return 307 https://studio.pytune.com/listings/$1$is_args$args;
    }

    # Seuls les anciens chemins applicatifs rejoignent Studio.
    location ~ ^/(?:api/backend-health|beta-access|cognitive|diag|email-invalid|get-started|identifications|identify-pro|listings|login|my-piano|operations|piano-identify|pianos|pro|pro-access|professionals|pytuner|reset-password|shared-identifications|shared-pianos|signup|studio|studio-community|studio-indy|studio-schools|subscribe|team|tutorials|user|verify-email|welcome|welcome-pro)(?:/|$) {
        return 307 https://studio.pytune.com$request_uri;
    }
    location / {
        return 307 https://www.pytune.com$request_uri;
    }
"""
REDIRECT = """server {
    listen 443 ssl;
    server_name pytune.com;
    ssl_certificate /etc/letsencrypt/live/pytune-split/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/pytune-split/privkey.pem;
""" + LEGACY + "}"


def require(ok, message):
    if not ok:
        raise RuntimeError(message)


def block(text, domains, upstream):
    # Ne sélectionner que les blocs attendus. Les autres hôtes restent inchangés.
    name = re.compile(r"(?m)^[ \t]*server_name\s+" + r"\s+".join(map(re.escape, domains.split())) + r"\s*;")
    found = list(name.finditer(text))
    require(len(found) == 1, f"Bloc absent ou ambigu pour {domains}")
    pos = found[0].start()
    starts = list(re.finditer(r"(?m)^[ \t]*server[ \t]*\{[ \t]*$", text[:pos]))
    require(starts, f"Début de bloc absent pour {domains}")
    begin = starts[-1].start()
    nxt = re.search(r"(?m)^[ \t]*server[ \t]*\{", text[pos:])
    limit = pos + nxt.start() if nxt else len(text)
    end = text.rfind("}", pos, limit) + 1
    part = text[begin:end]
    require(part.count("{") == part.count("}") and "listen 443 ssl;" in part
            and name.search(part) is not None
            and "proxy_pass http://" + upstream + ";" in part, f"Bloc inattendu pour {domains}")
    return part


def check_hosts(text, phase):
    lines = re.findall(r"(?m)^[ \t]*server_name\s+([^;\n]+);", text)
    names = [name for line in lines for name in line.split()]
    domains = ("pytune.com", "www.pytune.com", "studio.pytune.com")
    expected = {"initial": (1, 2, 0), "stage": (2, 2, 2), "switch": (2, 2, 2)}
    require(tuple(names.count(name) for name in domains) == expected[phase],
            "Déclarations des hôtes PyTune inattendues. Vérifier les server_name et les ports.")
    if phase == "initial":
        return
    require(HTTP.strip() in text, "Le bloc HTTP a été modifié.")
    studio = block(text, "studio.pytune.com", "pytune_web:3000")
    require("microphone=(self)" in studio and PUBLIC in studio, "Bloc Studio inattendu.")
    if phase == "switch":
        block(text, "www.pytune.com", "pytune_www:3000")
        require(CUT + "\n" + REDIRECT in text, "Les règles du domaine nu ont changé.")
    else:
        block(text, "www.pytune.com", "pytune_www:3000")
        block(text, "pytune.com", "pytune_web:3000")


def transform(text, phase):
    if CUT in text:
        check_hosts(text, "switch")
        require(phase == "switch", "Vitrine déjà active sur les deux noms. Utiliser rollback pour annuler.")
        return text
    require("# PyTune Studio — redirections" not in text and "# PyTune Studio — vitrine commune" not in text, "Ancienne bascule détectée. Vérifier la configuration.")
    www = block(text, "www.pytune.com", "pytune_www:3000")
    require(www.count("location / {") == 1 and len(re.findall(r"(?m)^[ \t]*location\s+", www)) == 1
            and f"{CERT}/fullchain.pem" in www, "Bloc de la vitrine inattendu.")
    if MARK not in text:
        check_hosts(text, "initial")
        old = block(text, "pytune.com www.pytune.com", "pytune_web:3000")
        require(old.count("location / {") == 1 and len(re.findall(r"(?m)^[ \t]*location\s+", old)) == 1
                and f"{CERT}/fullchain.pem" in old and "microphone=(self)" in old,
                "Le serveur de l’application a changé. Vérifier le diff.")
        app = re.sub(r"server_name\s+pytune\.com\s+www\.pytune\.com\s*;",
                     "server_name studio.pytune.com;", old, count=1)
        app = re.sub(r"(?m)^[ \t]*location / \{", lambda m: PUBLIC + m.group(), app, count=1)
        legacy = re.sub(r"server_name\s+pytune\.com\s+www\.pytune\.com\s*;",
                        "server_name pytune.com;", old, count=1)
        ai = block(text, "ai-router.pytune.com", "pytune_ai_router:8006")
        pattern = r"(?ms)^[ \t]*(?:# --- CORS preflight ---\s*)?if\s*\(\s*\$request_method\s*=\s*OPTIONS\s*\)\s*\{[^{}]*?\}"
        opts = re.findall(pattern, ai)
        require(len(opts) == 1 and "https://www.pytune.com" in opts[0] and "return 204;" in opts[0]
                and all(line.strip().startswith(("#", "if ", "add_header ", "return 204;", "}"))
                        for line in opts[0].splitlines() if line.strip()), "Prévol AI Router inattendu")
        text = text.replace(ai, ai.replace(opts[0], "        # CORS et OPTIONS sont traités par FastAPI."), 1)
        text = text.replace(old, app + "\n\n" + MARK + "\n" + legacy + "\n" + HTTP, 1)
    check_hosts(text, "stage")
    if phase == "switch":
        legacy = block(text, "pytune.com", "pytune_web:3000")
        studio = block(text, "studio.pytune.com", "pytune_web:3000")
        require(legacy == studio.replace(PUBLIC, "", 1).replace("server_name studio.pytune.com;", "server_name pytune.com;", 1),
                "Les deux hôtes ont divergé. Relire le diff avant de basculer.")
        require(MARK + "\n" + legacy in text and len(re.findall(r"(?m)^[ \t]*location\s+", legacy)) == 1,
                "Conserver les éventuelles adaptations manuelles du domaine nu.")
        text = text.replace(MARK + "\n" + legacy, CUT + "\n" + REDIRECT, 1)
        check_hosts(text, "switch")
    return text


def execute(*args):
    return subprocess.check_output(args, text=True, timeout=30).strip()


def check_cors():
    endpoints = ["oauth.pytune.com/oauth/users/me", "user.pytune.com/user/profile",
                 "pianos.pytune.com/user/pianos", "diagnosis.pytune.com/sessions/",
                 "ai-router.pytune.com/ai/chat", "stream.pytune.com/events/sse",
                 "marketplace.pytune.com/marketplace/public/nearby"]
    failed = []
    for endpoint in endpoints:
        method = "POST" if endpoint.startswith("ai-router.") else "GET"
        headers = "x-user-lang,content-type" if method == "POST" else "x-user-lang"
        reply = execute("curl", "-q", "-sS", "--max-time", "8", "-D", "-", "-o", "/dev/null",
                        "-X", "OPTIONS", "-H", "Origin: " + APP,
                        "-H", "Access-Control-Request-Method: " + method,
                        "-H", "Access-Control-Request-Headers: " + headers, "https://" + endpoint)
        lines = reply.splitlines()
        require(lines and len(lines[0].split()) >= 2, "Réponse HTTP absente pour " + endpoint)
        values = [line.partition(":")[2].strip() for line in lines if line.lower().startswith("access-control-allow-origin:")]
        ok = (lines[0].split()[1] in ("200", "204") and values == [APP]
              and "access-control-allow-credentials: true" in reply.lower())
        print(endpoint.split("/")[0], "OK" if ok else "REFUS")
        if not ok:
            failed.append(endpoint)
    require(not failed, "Bascule bloquée. Corriger les origines sur les API signalées.")


def probe(url, expected="200", location=""):
    result = execute("curl", "-q", "-sS", "--max-time", "8", "-o", "/dev/null", "-w",
                     "%{http_code}|%{redirect_url}", url)
    require(result == expected + "|" + location, "Réponse inattendue pour " + url + " — " + result)


def verify(phase):
    probe(APP + "/")
    probe(APP + "/plans?tab=pros", "307", WWW + "/plans?tab=pros")
    probe(WWW + "/")
    probe(WWW + "/plans")
    if phase == "stage":
        probe(APEX + "/")
    if phase == "switch":
        probe(APEX + "/", "307", WWW + "/")
        probe(APEX + "/plans?tab=pros", "307", WWW + "/plans?tab=pros")
        probe(APEX + "/about", "307", WWW + "/about")
        probe(APEX + "/signup", "307", APP + "/signup")
        probe(APEX + "/piano-identify", "307", APP + "/piano-identify")
        probe(APEX + "/login", "307", APP + "/login")
        probe(APEX + "/shared-pianos/example?test=1", "307", APP + "/shared-pianos/example?test=1")
        probe(APEX + "/subscribe?plan=indy", "307", APP + "/subscribe?plan=indy")
        probe(APEX + "/?pwa_installed=true", "307", APP + "/?pwa_installed=true")
    print("Routage HTTPS vérifié.")


def mounted_content():
    return subprocess.check_output(["docker", "exec", "pytune-nginx", "cat", CONTAINER_CONF], timeout=15)


def preflight(phase, old):
    require(os.geteuid() == 0, "Sur le serveur, utiliser sudo python3 -I.")
    require(not CONF.is_symlink() and CONF.is_file(), "Fichier de configuration inattendu.")
    mount = execute("docker", "inspect", "pytune-nginx", "--format",
                    '{{range .Mounts}}{{if eq .Destination "/etc/nginx/conf.d/default.conf"}}{{.Source}}{{end}}{{end}}')
    require(mount == str(CONF) and mounted_content() == old.encode(),
            "Montage ou contenu différent dans le conteneur. Vérifier le montage de default.conf.")
    print(f"Montage vérifié   {CONF} → pytune-nginx:{CONTAINER_CONF}", flush=True)
    if phase != "rollback":
        print("Test de la configuration en service avant modification", flush=True)
        execute(*NGINX, "-t")
        for host in ("pytune.com", "www.pytune.com", "studio.pytune.com"):
            result = execute("openssl", "x509", "-in", CERT + "/fullchain.pem", "-noout", "-checkhost", host)
            require("does match certificate" in result, "Certificat pytune-split à compléter pour " + host)
        execute("openssl", "x509", "-in", CERT + "/fullchain.pem", "-noout", "-checkend", "0")
        print("Certificat pytune-split vérifié pour les trois noms.")


def install(phase, old, updated):
    preflight(phase, old)
    if phase == "switch":
        require(MARK in old, "Ouvrir Studio avec stage --apply avant la bascule.")
        verify("stage")
        check_cors()
    # Le fichier est monté individuellement dans Docker. Conserver son inode.
    stamp = datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%S%fZ")
    backup = CONF.with_name("default.conf.pytune-" + stamp + ".bak")
    with CONF.open("r+b") as handle:
        fcntl.flock(handle, fcntl.LOCK_EX | fcntl.LOCK_NB)
        require(handle.read() == old.encode(), "Le fichier a changé pendant les vérifications.")
        with backup.open("xb") as save:
            os.fchmod(save.fileno(), 0o600)
            save.write(old.encode())
            save.flush()
            os.fsync(save.fileno())
        print("Sauvegarde", backup, flush=True)
        print(f"Retour arrière   sudo python3 -I {Path(__file__).resolve()} rollback --backup {backup} --apply", flush=True)

        def reload(data):
            handle.seek(0)
            handle.write(data.encode())
            handle.truncate()
            handle.flush()
            os.fsync(handle.fileno())
            require(mounted_content() == data.encode(), "Le conteneur ne voit pas le nouveau contenu.")
            test = subprocess.run([*NGINX, "-t"], timeout=30, stdout=subprocess.PIPE,
                                  stderr=subprocess.STDOUT, text=True)
            print(test.stdout, end="", flush=True)
            require(test.returncode == 0, "Test nginx -t en échec.")
            if data == updated and phase != "rollback":
                require(not re.search(r'conflicting server name "(?:studio\.|www\.)?pytune\.com"', test.stdout),
                        "Déclaration en double d’un domaine PyTune.")
            execute(*NGINX, "-s", "reload")

        try:
            reload(updated)
            if phase != "rollback":
                time.sleep(2)
                verify(phase)
        except BaseException:
            print("Échec du contrôle, restauration de la configuration précédente.", file=sys.stderr)
            reload(old)
            raise
    print("Configuration vérifiée et rechargée.")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("phase", choices=["prepare", "stage", "switch", "rollback", "check"])
    parser.add_argument("--apply", action="store_true", help="Sans cette option, afficher uniquement le diff")
    parser.add_argument("--input", type=Path, default=CONF, help="Fichier pour simulation hors serveur")
    parser.add_argument("--backup", type=Path)
    args = parser.parse_args()
    if args.apply and (args.phase in ("check", "prepare") or args.input != CONF):
        parser.error("--apply est réservé à stage, switch et rollback sur le serveur.")
    if args.backup and args.phase != "rollback":
        parser.error("--backup est réservé à rollback.")
    old = args.input.read_bytes().decode()
    if args.phase == "check":
        require(args.input == CONF, "Le contrôle HTTPS s’exécute sur le serveur.")
        preflight("check", old)
        require(MARK in old or CUT in old, "Studio n'est pas encore ouvert.")
        phase = "switch" if CUT in old else "stage"
        check_hosts(old, phase)
        verify(phase)
        check_cors()
        return
    if args.phase == "rollback":
        require(args.backup and args.backup.parent == CONF.parent and
                re.fullmatch(r"default\.conf\.pytune-[0-9TZ]+\.bak", args.backup.name) and not args.backup.is_symlink()
                and args.backup.is_file() and args.backup.stat().st_uid == 0
                and not (args.backup.stat().st_mode & 0o077), "Indiquer la sauvegarde créée par ce script avec --backup.")
        new = args.backup.read_bytes().decode()
    else:
        new = transform(old, "stage" if args.phase == "stage" else "switch")
    if new == old:
        if args.input == CONF:
            preflight(args.phase, old)
        print("Configuration déjà en place.")
        return
    if not args.apply:
        label = "vitrine et Studio" if args.phase == "prepare" else args.phase
        print("".join(difflib.unified_diff(old.splitlines(True), new.splitlines(True), "actuelle", label)), flush=True)
        print("Aperçu uniquement. Aucune modification de la configuration.", flush=True)
        if args.input == CONF:
            preflight(args.phase, old)
        return
    install(args.phase, old, new)


if __name__ == "__main__":
    try:
        main()
    except (OSError, RuntimeError, subprocess.SubprocessError) as exc:
        sys.exit(str(exc))
