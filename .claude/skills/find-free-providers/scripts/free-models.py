#!/usr/bin/env python3
"""List providers with free models on models.dev and mark which are already listed in data/providers/.

A model counts as free when its models.dev input and output cost are both 0.
Deprecated models are skipped unless --include-deprecated is given.

Usage:
  python3 -I free-models.py [--providers id1,id2] [--new-only] [--include-deprecated]
                            [--min-free N] [--file api.json] [--data data/providers] [--json]
"""
import argparse
import json
import pathlib
import re
import sys
import urllib.parse
import urllib.request

API_URL = "https://models.dev/api.json"
DEFAULT_DATA = pathlib.Path(__file__).resolve().parents[4] / "data" / "providers"


def load_catalog(path):
    if path:
        return json.loads(pathlib.Path(path).read_text(encoding="utf-8"))
    req = urllib.request.Request(API_URL, headers={"User-Agent": "free-models-check"})
    with urllib.request.urlopen(req, timeout=60) as resp:
        return json.load(resp)


def is_free(model):
    cost = model.get("cost") or {}
    return cost.get("input") == 0 and cost.get("output") == 0


def host_of(url):
    if not url:
        return ""
    host = urllib.parse.urlparse(url).hostname or ""
    parts = host.split(".")
    # Keep the registrable part (e.g. api.kilo.ai -> kilo.ai).
    return ".".join(parts[-2:]) if len(parts) >= 2 else host


def listed_hits(provider_id, provider, files):
    """Return the ids of data files that already cover this provider."""
    hosts = {host_of(provider.get("api")), host_of(provider.get("doc"))}
    hosts -= {"", "github.com", "githubusercontent.com"}
    name = (provider.get("name") or "").strip().lower()
    hits = []
    for file_id, text in files.items():
        listed = re.search(r"^name: (.*)$", text, re.M)
        listed = listed.group(1).strip("\"' ") if listed else ""
        if file_id == provider_id.lower() or (name and name in listed) or any(h in text for h in hosts):
            hits.append(file_id)
    return sorted(hits)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--providers", help="comma-separated models.dev provider ids to check (default: all)")
    ap.add_argument("--new-only", action="store_true", help="hide providers already listed")
    ap.add_argument("--include-deprecated", action="store_true", help="count deprecated models too")
    ap.add_argument("--min-free", type=int, default=1, help="minimum free models to list a provider")
    ap.add_argument("--file", help="read a saved api.json instead of downloading it")
    ap.add_argument("--data", default=str(DEFAULT_DATA), help="folder of provider files to compare against")
    ap.add_argument("--json", action="store_true", help="print JSON instead of text")
    args = ap.parse_args()

    catalog = load_catalog(args.file)
    files = {p.stem: p.read_text(encoding="utf-8").lower() for p in pathlib.Path(args.data).glob("*.md")}
    wanted = {p.strip() for p in args.providers.split(",")} if args.providers else None

    rows = []
    for pid, prov in sorted(catalog.items()):
        if wanted and pid not in wanted:
            continue
        models = prov.get("models") or {}
        free = [
            {"id": mid, "name": m.get("name", ""), "status": m.get("status", "")}
            for mid, m in models.items()
            if is_free(m) and (args.include_deprecated or m.get("status") != "deprecated")
        ]
        if len(free) < args.min_free and not wanted:
            continue
        hits = listed_hits(pid, prov, files)
        if args.new_only and hits:
            continue
        rows.append({
            "provider": pid,
            "name": prov.get("name", ""),
            "api": prov.get("api") or "",
            "doc": prov.get("doc") or "",
            "total_models": len(models),
            "free_models": free,
            "listed_in": hits,
        })

    if wanted:
        for pid in sorted(wanted - {r["provider"] for r in rows} - set(catalog)):
            print(f"warning: {pid} is not a models.dev provider id", file=sys.stderr)

    if args.json:
        json.dump(rows, sys.stdout, indent=2)
        print()
        return

    for r in rows:
        status = "LISTED (" + ", ".join(r["listed_in"]) + ")" if r["listed_in"] else "NEW"
        print(f"== {r['provider']} | {r['name']} | free {len(r['free_models'])}/{r['total_models']} | {status}")
        print(f"   api: {r['api'] or '-'}   doc: {r['doc'] or '-'}")
        for m in r["free_models"]:
            extra = f" [{m['status']}]" if m["status"] else ""
            print(f"   - {m['id']} ({m['name']}){extra}")
    print(f"\n{len(rows)} provider(s) shown.", file=sys.stderr)


if __name__ == "__main__":
    main()
