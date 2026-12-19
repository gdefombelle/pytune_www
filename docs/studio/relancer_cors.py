#!/usr/bin/env python3
"""Relire les origines au démarrage des API PyTune, une à la fois."""
import argparse
from http.client import HTTPSConnection
from pathlib import Path
import runpy
import subprocess
import sys
import time

diag = runpy.run_path(str(Path(__file__).resolve().with_name("diagnostic_cors.py")))
STUDIO = diag["STUDIO"]
APIS = {row[0]: row for row in diag["APIS"]}
ORDER = ("marketplace", "piano", "diagnosis", "ai_router", "user", "stream", "oauth")
ORIGINS = (STUDIO, "https://www.pytune.com", "https://pytune.com")


def params(service):
    _, port, domain, path = APIS[service]
    method, headers = ("POST", "x-user-lang,content-type") if service == "ai_router" else ("GET", "x-user-lang")
    return port, domain + ".pytune.com", path, method, headers


def check_direct(service):
    d = diag["inspect_service"](service, *params(service))
    if d["db"] != "oui" or d["www"] != "OK" or d["nu"] != "OK":
        raise RuntimeError(f"{service} — base={d['db']}, www={d['www']}, domaine nu={d['nu']}. Arrêt.")
    if d["studio"] not in ("OK", "400 origine") or d["simple"] != d["studio"]:
        raise RuntimeError(f"{service} — réponse inattendue pour Studio ({d['studio']}, {d['simple']}).")
    return d["studio"]


def public(service, origin):
    _, host, path, method, headers = params(service)
    return diag["probe"](HTTPSConnection(host, timeout=5), host, path, origin, method, headers)


def verify(service):
    deadline = time.monotonic() + 90
    while True:
        result = public(service, STUDIO)
        if result == "OK":
            for origin in ORIGINS[1:]:
                result = public(service, origin)
                if result != "OK":
                    raise RuntimeError(f"{service} — {origin} renvoie {result}. Arrêt.")
            print(f"{service} — Studio, www et domaine nu OK", flush=True)
            return
        if time.monotonic() >= deadline:
            raise RuntimeError(f"{service} — Studio renvoie encore {result}. Arrêt avant le service suivant.")
        time.sleep(3)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--apply", action="store_true", help="Redémarrer les seules API qui refusent encore Studio")
    args = parser.parse_args()
    pending = []
    for service in ORDER:
        status = check_direct(service)
        print(f"{service} — Studio en base, API {status}", flush=True)
        if status != "OK":
            pending.append(service)
    if not args.apply:
        print("Aucun redémarrage. API à relancer", ", ".join(pending) or "aucune")
        return
    for service in ORDER:
        if service in pending and check_direct(service) != "OK":
            name = "pytune_" + service
            print(f"Redémarrage de {name}", flush=True)
            subprocess.run(["docker", "restart", "--timeout", "30", name], check=True, timeout=75)
        verify(service)
    print("Les sept API acceptent les trois origines. Nginx et PostgreSQL restent inchangés.")


if __name__ == "__main__":
    try:
        main()
    except (OSError, ValueError, RuntimeError, subprocess.SubprocessError) as exc:
        sys.exit(str(exc))
