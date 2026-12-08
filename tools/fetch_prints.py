#!/usr/bin/env python3
"""Download public-domain ukiyo-e prints from Wikimedia Commons for the exhibition."""
import json
import os
import sys
import time
import urllib.parse
import urllib.request

OUT_DIR = os.path.join(os.path.dirname(__file__), "..", "assets", "img")
API = "https://commons.wikimedia.org/w/api.php"
UA = "TheFloatingWorld/1.0 (educational exhibition project)"

# (slug, search query, preferred title fragment or None)
PRINTS = [
    ("great-wave",       "The Great Wave off Kanagawa", "Great Wave"),
    ("red-fuji",         "Fine Wind Clear Morning Hokusai", "Red Fuji"),
    ("shower-ohashi",    "Hiroshige Sudden shower Shin-Ohashi Atake", None),
    ("kameido-plum",     "Hiroshige Plum park Kameido", None),
    ("sharaku-actor",    "Sharaku Otani Oniji III Edobei", None),
    ("utamaro-beauty",   "Kitagawa Utamaro beauty woman portrait", None),
    ("nihonbashi",       "Hiroshige Nihonbashi Edo famous views", None),
    ("kinryuzan",        "Hokusai Asakusa Kinryuzan temple Edo", None),
    ("saruwaka",         "Hiroshige Saruwaka-cho night", None),
    ("kabuki-baiko",     "Utagawa Kunisada kabuki actor", None),
    ("yoshiwara",        "Utamaro Yoshiwara courtesans", None),
    ("fuji-hakone",      "Hokusai thirty-six views Mount Fuji Hakone", None),
]


def api(params, tries=5):
    params = dict(params, format="json")
    url = API + "?" + urllib.parse.urlencode(params)
    for attempt in range(tries):
        req = urllib.request.Request(url, headers={"User-Agent": UA})
        try:
            with urllib.request.urlopen(req, timeout=30) as r:
                time.sleep(2.5)  # be polite to Commons
                return json.load(r)
        except urllib.error.HTTPError as e:
            if e.code == 429 and attempt < tries - 1:
                time.sleep(15 * (attempt + 1))
                continue
            raise
    raise RuntimeError("unreachable")


def search_file(query):
    data = api({"action": "query", "list": "search", "srsearch": query,
                "srnamespace": 6, "srlimit": 8})
    hits = data.get("query", {}).get("search", [])
    for h in hits:
        title = h["title"]
        if title.lower().endswith((".jpg", ".jpeg", ".png")):
            return title
    return None


def fetch_info(title, width=1400):
    data = api({"action": "query", "titles": title, "prop": "imageinfo",
                "iiprop": "url|size|extmetadata", "iiurlwidth": width})
    pages = data["query"]["pages"]
    for _, page in pages.items():
        info = page.get("imageinfo")
        if info:
            return info[0]
    return None


def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    manifest = {}
    for slug, query, frag in PRINTS:
        dest = os.path.join(OUT_DIR, slug + ".jpg")
        if os.path.exists(dest) and os.path.getsize(dest) > 20000:
            print(f"skip {slug} (exists)")
            continue
        try:
            title = search_file(query)
            if not title:
                print(f"MISS {slug}: no result for {query!r}")
                continue
            if frag and frag.lower() not in title.lower():
                # still accept, but note it
                print(f"note {slug}: chose {title!r} (fragment {frag!r} absent)")
            info = fetch_info(title)
            if not info:
                print(f"MISS {slug}: no imageinfo for {title!r}")
                continue
            src = info.get("thumburl") or info["url"]
            req = urllib.request.Request(src, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=60) as r:
                blob = r.read()
            if len(blob) < 20000:
                print(f"MISS {slug}: tiny download ({len(blob)} bytes)")
                continue
            with open(dest, "wb") as f:
                f.write(blob)
            meta = info.get("extmetadata", {})
            manifest[slug] = {
                "title": title,
                "artist": strip_html(meta.get("Artist", {}).get("value", "")),
                "license": strip_html(meta.get("LicenseShortName", {}).get("value", "")),
                "bytes": len(blob),
            }
            print(f"ok   {slug}: {title} ({len(blob)//1024} KB)")
        except Exception as e:  # noqa: BLE001
            print(f"FAIL {slug}: {e}")
    if manifest:
        mpath = os.path.join(OUT_DIR, "manifest.json")
        old = {}
        if os.path.exists(mpath):
            with open(mpath) as f:
                old = json.load(f)
        old.update(manifest)
        with open(mpath, "w") as f:
            json.dump(old, f, indent=2, ensure_ascii=False)


def strip_html(s):
    out, depth = [], 0
    for ch in s:
        if ch == "<":
            depth += 1
        elif ch == ">":
            depth = max(0, depth - 1)
        elif depth == 0:
            out.append(ch)
    return "".join(out).strip()


if __name__ == "__main__":
    sys.exit(main())
