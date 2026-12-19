#!/usr/bin/env python3
"""Diagnostic PyTune côté serveur. Uniquement OPTIONS, lecture des fichiers et SELECT."""
import inspect
import json
import subprocess
from http.client import HTTPSConnection

STUDIO = "https://studio.pytune.com"
APIS = (
    ("oauth", 8000, "oauth", "/oauth/users/me"),
    ("user", 8002, "user", "/user/profile"),
    ("piano", 8001, "pianos", "/user/pianos"),
    ("diagnosis", 8008, "diagnosis", "/sessions/"),
    ("ai_router", 8006, "ai-router", "/ai/chat"),
    ("stream", 8009, "stream", "/events/sse"),
    ("marketplace", 8012, "marketplace", "/marketplace/public/nearby"),
)

# Même contrôle à travers Nginx et sur le port local du processus FastAPI.
# Les valeurs renvoyées sont prédéfinies. Aucune valeur brute de la réponse n'est affichée.
def probe(conn, host, path, origin, method, headers):
    try:
        request = {"Host": host, "Origin": origin, "Access-Control-Request-Method": method}
        if headers:
            request["Access-Control-Request-Headers"] = headers
        conn.request("OPTIONS", path, headers=request)
        response = conn.getresponse()
        names = [name for name, value in response.getheaders() if name.lower() == "access-control-allow-origin"]
        errors = []
        if len(names) != 1 or response.getheader("Access-Control-Allow-Origin") != origin:
            errors.append("origine")
        if response.getheader("Access-Control-Allow-Credentials") != "true":
            errors.append("cookies")
        def options(field):
            return {v.strip().lower() for v in response.getheader(field, "").split(",")}
        if method.lower() not in options("Access-Control-Allow-Methods"):
            errors.append("méthode")
        allowed = options("Access-Control-Allow-Headers")
        if headers and not set(headers.split(",")).issubset(allowed):
            errors.append("en-têtes")
        if not errors and response.status in (200, 204):
            return "OK"
        return str(response.status) + " " + ("+".join(errors) or "refus")
    except Exception as exc:
        return type(exc).__name__
    finally:
        conn.close()

# Exécuté avec le Python existant de chaque image, sans importer l'application.
READ_API = inspect.getsource(probe) + r'''
import ast
import importlib.util
import json
import os
from pathlib import Path
import sys
from http.client import HTTPConnection

port, host, path, studio, method, headers = sys.argv[1:]
def local(origin, fields):
    return probe(HTTPConnection("127.0.0.1", int(port), timeout=4),
                 host, path, origin, method, fields)

report = {
    "studio": local(studio, headers),
    "simple": local(studio, ""),
    "www": local("https://www.pytune.com", headers),
    "nu": local("https://pytune.com", headers),
}
try:
    spec = importlib.util.find_spec("pytune_configuration")
    root = Path(spec.origin).parent
    loader = (root / "sync_config_singleton.py").read_text()
    report["patch"] = "oui" if "configure_studio(self)" in loader and (root / "studio.py").is_file() else "non"
except Exception:
    report["patch"] = "indéterminé"

try:
    import psycopg2
    env = os.environ
    db = psycopg2.connect(user=env["CONFIG_MANAGER_USER"], password=env["CONFIG_MANAGER_PWD"],
                          dbname=env.get("DB_NAME", "pianos"), host=env.get("DB_HOST", "localhost"), port=env.get("DB_PORT", "5432"),
                          connect_timeout=4, options="-c default_transaction_read_only=on -c statement_timeout=4000")
    try:
        db.set_session(readonly=True)
        with db.cursor() as cur:
            cur.execute("SELECT value FROM configurations WHERE name = %s LIMIT 2", ("ALLOWED_CORS_ORIGINS",))
            rows = cur.fetchall()
        db.rollback()
    finally:
        db.close()
    if not rows:
        report["db"] = "clé absente"
    elif len(rows) != 1:
        report["db"] = "clé en double"
    else:
        value = rows[0][0]
        if isinstance(value, str):
            try:
                value = ast.literal_eval(value)
            except (ValueError, SyntaxError):
                value = None
        if isinstance(value, list) and all(isinstance(s, str) for s in value):
            report["db"] = "oui" if studio in value else "non"
            if studio not in value and any(s.strip().rstrip("/") == studio for s in value):
                report["db"] = "format à corriger"
        else:
            report["db"] = "format inattendu"
except Exception as exc:
    report["db"] = "indisponible (" + type(exc).__name__ + ")"

print(json.dumps(report))
'''


def inspect_service(service, port, host, path, method, headers):
    result = subprocess.run(
        ["docker", "exec", "pytune_" + service, "/app/.venv/bin/python", "-I", "-B", "-c",
         READ_API, str(port), host, path, STUDIO, method, headers],
        stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, text=True, timeout=30
    )
    if result.returncode:
        raise RuntimeError("docker exec")
    return json.loads(result.stdout)


def main():
    print("Studio via HTTPS et en direct dans les conteneurs. Contrôle sans cookies.")
    for service, port, domain, path in APIS:
        host = domain + ".pytune.com"
        method, fields = ("POST", "x-user-lang,content-type") if service == "ai_router" else ("GET", "x-user-lang")
        public = probe(HTTPSConnection(host, timeout=6), host, path, STUDIO, method, fields)
        print(f"{service}  HTTPS={public}", flush=True)
        try:
            d = inspect_service(service, port, host, path, method, fields)
        except (OSError, ValueError, RuntimeError, subprocess.TimeoutExpired) as exc:
            print("  Lecture du conteneur impossible —", type(exc).__name__)
            continue
        print(f"  API Studio={d['studio']} | sans en-tête personnalisé={d['simple']} | www={d['www']} | nu={d['nu']}")
        print(f"  Studio en base={d['db']} | correctif dans l’image={d['patch']}", flush=True)
    print("Diagnostic terminé. Aucun redémarrage ni modification de configuration.")


if __name__ == "__main__":
    main()
