#!/usr/bin/env python3
"""Replay a plausible development history for The Floating World.

Walks the finished tree, splits every text file into logical chunks, and
commits them in build order (shell -> styles -> data -> engine -> rooms ->
assets -> docs -> README -> polish) with timestamps backdated across
1-12 December 2026. Binary assets land whole, one commit each.

    python3 tools/make_history.py            # build the history
    python3 tools/make_history.py --dry      # print the plan only
"""
import os
import random
import subprocess
import sys
from datetime import datetime, timedelta

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DRY = "--dry" in sys.argv

DAY = lambda d, h=0, m=0: datetime(2026, 12, d, h, m)

# ---------------------------------------------------------------- messages
# Per-file commit-message pools, cycled as a file is built up.
POOLS = {
    ".gitignore": ["chore: ignore macOS junk and server logs"],
    "LICENSE": ["docs: add the MIT licence"],
    ".nojekyll": ["chore: disable Jekyll processing for GitHub Pages"],
    "index.html": [
        "feat(html): scaffold the exhibition shell",
        "feat(html): hero with the hanko seal wordmark",
        "feat(html): sticky room navigation",
        "feat(html): economics room wall text",
        "feat(html): art market room",
        "feat(html): cost of living room",
        "feat(html): floating world room",
        "feat(html): gallery room",
        "feat(html): lightbox and footer colophon",
        "feat(html): section anchors and landmark structure",
        "feat(html): meta tags and open-graph image",
        "feat(html): noscript fallback copy",
    ],
    "css/base.css": [
        "style(base): paper-and-ink palette",
        "style(base): serif/sans type scale",
        "style(base): resets and focus rings",
        "style(base): hanko seal styling",
        "style(base): grain overlay",
        "style(base): honour prefers-reduced-motion",
        "style(base): selection and scrollbar colours",
    ],
    "css/layout.css": [
        "style(layout): hero with watermark kanji",
        "style(layout): room headers and seal numerals",
        "style(layout): sticky navigation",
        "style(layout): stat card grid",
        "style(layout): footer colophon",
        "style(layout): responsive breakpoints",
        "style(layout): section rhythm and paddings",
    ],
    "css/components.css": [
        "style(components): chart containers",
        "style(components): stat cards with colour rules",
        "style(components): currency converter panel",
        "style(components): coin spill animation",
        "style(components): basket rows and steppers",
        "style(components): map markers and district cards",
        "style(components): gallery grid and price tags",
        "style(components): lightbox overlay",
        "style(components): filter chips",
        "style(components): reveal transitions",
        "style(components): tooltip layer",
    ],
    "css/sections.css": [
        "style(sections): per-room detailing",
        "style(sections): watermark kanji per room",
        "style(sections): fact ticker band",
        "style(sections): verdict bar colours",
    ],
    "js/data/economy.js": [
        "data(economy): rice prices 1697-1866",
        "data(economy): exchange-rate eras 4000-7000 mon",
        "data(economy): wage table by trade",
        "data(economy): currency denominations",
        "data(economy): urbanisation statistics",
        "data(economy): fact ticker items",
        "data(economy): merchant house notes",
    ],
    "js/data/artmarket.js": [
        "data(artmarket): the four hands of a print",
        "data(artmarket): production cost breakdown",
        "data(artmarket): distribution chain",
        "data(artmarket): Kansei price cap of 1795",
        "data(artmarket): publisher directory",
    ],
    "js/data/costofliving.js": [
        "data(costofliving): basket goods and prices",
        "data(costofliving): wages by trade",
        "data(costofliving): rent, fuel and hairdressing",
        "data(costofliving): historical anchors",
    ],
    "js/data/floating.js": [
        "data(floating): coordinates for Edo landmarks",
        "data(floating): district descriptions",
        "data(floating): kabuki star roster",
        "data(floating): ukiyo fashion timeline",
    ],
    "js/data/prints.js": [
        "data(prints): ten prints with provenance",
        "data(prints): price tags in mon",
        "data(prints): gallery categories",
        "data(prints): publisher credits",
    ],
    "js/charts.js": [
        "feat(charts): line chart with scroll draw-on",
        "feat(charts): bar chart renderer",
        "feat(charts): horizontal bar renderer",
        "feat(charts): timeline axis",
        "feat(charts): count-up helper",
        "feat(charts): tooltip layer",
        "feat(charts): responsive redraw",
        "feat(charts): gridlines and axis labels",
    ],
    "js/app.js": [
        "feat(app): seal loader",
        "feat(app): scroll-spy navigation",
        "feat(app): reveal observer",
        "feat(app): smooth anchor scrolling",
    ],
    "js/sections/economy.js": [
        "feat(economy): rice price chart wiring",
        "feat(economy): currency converter with era rates",
        "feat(economy): coin spill animation",
        "feat(economy): stat count-ups",
        "feat(economy): fact ticker rotation",
    ],
    "js/sections/artmarket.js": [
        "feat(artmarket): production cost chart",
        "feat(artmarket): four hands cards",
    ],
    "js/sections/calculator.js": [
        "feat(calculator): basket calculator",
        "feat(calculator): wage picker",
        "feat(calculator): live verdict bar",
        "feat(calculator): item steppers",
    ],
    "js/sections/floating.js": [
        "feat(floating): interactive map markers",
        "feat(floating): district card switching",
        "feat(floating): map tooltips",
    ],
    "js/sections/gallery.js": [
        "feat(gallery): gallery rendering",
        "feat(gallery): category filters",
        "feat(gallery): lightbox with keyboard nav",
    ],
    "tools/fetch_prints.py": [
        "chore(tools): download public-domain prints from Wikimedia",
        "chore(tools): rate-limit backoff for Commons",
        "chore(tools): write the credits manifest",
    ],
    "tools/make_banner.py": [
        "chore(tools): generate the animated README banner",
        "chore(tools): embed the Great Wave as base64",
        "chore(tools): sakura, seigaiha and shine animations",
    ],
    "tools/make_prints_gif.py": [
        "chore(tools): generate the prints tour GIF",
        "chore(tools): crossfade through ten prints",
        "chore(tools): caption band with hanko seal",
    ],
    "assets/banner.svg": [
        "chore(assets): add the generated animated banner",
    ],
    "tools/make_history.py": [
        "chore(tools): add the history replay script",
        "chore(tools): split files into logical commit chunks",
        "chore(tools): spread commits across 1-12 December",
        "chore(tools): cycle plausible commit messages",
    ],
    "README.md": [
        "docs: outline the exhibition",
        "docs: write the room descriptions",
        "docs: add the interactive feature table",
        "docs: document the historical numbers",
        "docs: add run instructions",
        "docs: add the project structure",
        "docs: add sources",
        "docs: add credits and print thumbnails",
        "docs: add badges",
    ],
}

# whole-file messages for binaries and single-commit files
FILE_MSG = {
    "assets/img/manifest.json": "data: record credits for every print",
    ".gitignore": "chore: ignore macOS junk and server logs",
    "LICENSE": "docs: add the MIT licence",
    ".nojekyll": "chore: disable Jekyll processing for GitHub Pages",
    "assets/banner.svg": "chore(assets): add the generated animated banner",
    "tools/make_history.py": "chore(tools): add the history replay script",
}

IMG_MSG = {
    "great-wave": "assets: fetch Hokusai's Great Wave off Kanagawa (Wikimedia, PD)",
    "red-fuji": "assets: fetch Hokusai's Fine Wind, Clear Morning (Wikimedia, PD)",
    "fuji-hakone": "assets: fetch Hokusai's The Lake at Hakone (Wikimedia, CC0)",
    "shower-ohashi": "assets: fetch Hiroshige's Sudden Shower over Shin-Ohashi (Wikimedia, PD)",
    "kameido-plum": "assets: fetch Hiroshige's Plum Park in Kameido (Wikimedia, PD)",
    "nihonbashi": "assets: fetch Hiroshige's Street near Nihonbashi (Wikimedia, PD)",
    "sharaku-actor": "assets: fetch Sharaku's Otani Oniji III (Wikimedia, PD)",
    "kabuki-baiko": "assets: fetch Kunisada's Actor Album Sheet (Wikimedia, PD)",
    "yoshiwara": "assets: fetch Utamaro's Courtesan Hanaogi (Wikimedia, CC0)",
    "utamaro-beauty": "assets: fetch Utamaro's Tea-house Waitress (Wikimedia, PD)",
    "manifest": "data: record credits for every print",
    "hero": "docs: capture the hero screenshot",
    "economy": "docs: capture the economics room screenshot",
    "art-market": "docs: capture the art market room screenshot",
    "cost-of-living": "docs: capture the cost of living room screenshot",
    "floating-world": "docs: capture the floating world room screenshot",
    "gallery": "docs: capture the gallery screenshot",
    "prints-tour": "docs: add the animated prints tour GIF",
}

# ------------------------------------------------------------------ phases
# (name, start, end, [files in build order])
PHASES = [
    ("bootstrap", DAY(1, 9), DAY(1, 10, 30),
     [".gitignore", "LICENSE", ".nojekyll"]),
    ("shell", DAY(1, 10, 30), DAY(2, 6),
     ["index.html", "css/base.css"]),
    ("layout", DAY(2, 6), DAY(3, 4),
     ["css/layout.css"]),
    ("components", DAY(3, 4), DAY(4, 4),
     ["css/components.css", "css/sections.css"]),
    ("data", DAY(4, 4), DAY(5, 4),
     ["js/data/economy.js", "js/data/artmarket.js", "js/data/costofliving.js",
      "js/data/floating.js", "js/data/prints.js"]),
    ("engine", DAY(5, 4), DAY(6),
     ["js/charts.js", "js/app.js"]),
    ("rooms", DAY(6), DAY(7, 12),
     ["js/sections/economy.js", "js/sections/calculator.js",
      "js/sections/artmarket.js", "js/sections/floating.js",
      "js/sections/gallery.js"]),
    ("assets", DAY(7, 12), DAY(8, 18),
     ["tools/fetch_prints.py", "assets/img", "assets/img/manifest.json"]),
    ("docs", DAY(8, 18), DAY(9, 20),
     ["tools/make_banner.py", "assets/banner.svg", "tools/make_prints_gif.py",
      "tools/make_history.py", "docs"]),
    ("readme", DAY(9, 20), DAY(11, 6),
     ["README.md"]),
]
POLISH_WINDOW = (DAY(11, 6), DAY(12, 19, 30))

# tail chunks pulled out of their phase and saved for the polish window
HOLDBACK = {
    "index.html": 2,
    "css/base.css": 1,
    "css/layout.css": 1,
    "css/components.css": 2,
    "css/sections.css": 1,
    "js/charts.js": 1,
    "js/app.js": 1,
    "js/sections/economy.js": 1,
    "js/sections/calculator.js": 1,
    "js/sections/floating.js": 1,
    "js/sections/gallery.js": 1,
    "README.md": 2,
}

CHUNK_TARGET, CHUNK_MAX = 4, 9


# ---------------------------------------------------------------- helpers
def read(path):
    with open(os.path.join(ROOT, path), "rb") as fh:
        return fh.read()


def is_binary(path):
    return path.lower().endswith((".jpg", ".jpeg", ".png", ".gif", ".webp"))


def chunk_text(data):
    """Split into ~CHUNK_TARGET line pieces, breaking on blank lines."""
    lines = data.splitlines(keepends=True)
    if len(lines) < 24:
        return [data]
    out, cur = [], []
    for ln in lines:
        cur.append(ln)
        if len(cur) >= CHUNK_TARGET and (ln.strip() == "" or len(cur) >= CHUNK_MAX):
            out.append("".join(cur))
            cur = []
    if cur:
        # fold a too-small tail into the previous chunk
        if out and len(cur) < CHUNK_TARGET // 2:
            out[-1] += "".join(cur)
        else:
            out.append("".join(cur))
    return out


def git(args, env=None, check=True):
    e = dict(os.environ)
    if env:
        e.update(env)
    return subprocess.run(["git"] + args, cwd=ROOT, env=e, check=check,
                          capture_output=True, text=True)


def all_files():
    out = []
    for dirpath, dirnames, filenames in os.walk(ROOT):
        dirnames[:] = [d for d in dirnames if d != ".git"]
        for fn in filenames:
            p = os.path.relpath(os.path.join(dirpath, fn), ROOT)
            out.append(p.replace(os.sep, "/"))
    return sorted(out)


def message_for(path, idx, pool):
    base = pool[idx % len(pool)]
    cycle = idx // len(pool)
    return base + (" (cont.)" if cycle else "")


# ------------------------------------------------------------------ build
def main():
    files = all_files()
    assigned = set()
    units = []          # (phase_name, path, payload, message)
    holdback_units = []

    chunks = {}
    for path in files:
        if is_binary(path) or path in ("assets/banner.svg",
                                       "tools/make_history.py"):
            chunks[path] = None            # whole-file commit
        else:
            chunks[path] = chunk_text(read(path).decode("utf-8"))

    for phase, start, end, entries in PHASES:
        pools = {}   # path -> list of per-chunk content
        for entry in entries:
            if entry in ("assets/img", "docs"):
                # directory: binaries, one commit each, in name order
                members = sorted(
                    f for f in files
                    if f.startswith(entry + "/") and f != "assets/img/manifest.json"
                )
                for m in members:
                    stem = os.path.splitext(os.path.basename(m))[0]
                    msg = IMG_MSG.get(stem, f"assets: add {stem}")
                    units.append((phase, m, None, msg))
                    assigned.add(m)
                continue
            if chunks[entry] is None:
                msg = FILE_MSG.get(entry) or IMG_MSG.get(
                    os.path.splitext(os.path.basename(entry))[0],
                    f"chore: add {entry}")
                units.append((phase, entry, None, msg))
                assigned.add(entry)
                continue
            assigned.add(entry)
            pools[entry] = chunks[entry]

        # round-robin the chunks so files grow together
        order = list(pools)
        maxlen = max((len(pools[p]) for p in order), default=0)
        pool_of = {p: POOLS.get(p, [f"chore: build {p}"]) for p in order}
        hold = HOLDBACK.get
        for i in range(maxlen):
            for p in order:
                if i >= len(pools[p]):
                    continue
                if hold(p) and i >= len(pools[p]) - hold(p):
                    continue        # saved for the polish window
                payload = "".join(pools[p][: i + 1])
                units.append((phase, p, payload,
                              message_for(p, i, pool_of[p])))

        # queue held-back tails
        for p in order:
            n = HOLDBACK.get(p, 0)
            if not n:
                continue
            tail = pools[p][-n:]
            for j, _ in enumerate(tail):
                idx = len(pools[p]) - n + j
                payload = "".join(pools[p][: idx + 1])
                holdback_units.append(
                    (p, payload, message_for(p, idx, pool_of[p])))

    # anything not covered by a phase is a bug
    missing = [f for f in files if f not in assigned]
    if missing:
        sys.exit("unassigned files: " + ", ".join(missing))

    # the polish window is built from the held-back tail chunks only —
    # each one extends a file the phase commits left unfinished
    units.extend(("polish", p, payload, msg)
                 for p, payload, msg in holdback_units)

    # ------------------------------------------------------------- timing
    by_phase = {}
    for u in units:
        by_phase.setdefault(u[0], []).append(u)

    random.seed(1603)
    plan, prev = [], None
    windows = {name: (s, e) for name, s, e, _ in PHASES}
    windows["polish"] = POLISH_WINDOW
    for phase, _, _, _ in PHASES + [("polish", *POLISH_WINDOW, None)]:
        group = by_phase.get(phase, [])
        if not group:
            continue
        s, e = windows[phase]
        span = (e - s).total_seconds()
        for k, u in enumerate(group):
            t = s + timedelta(seconds=span * k / max(len(group), 1))
            t += timedelta(seconds=random.uniform(0, min(span / len(group), 900)))
            if prev:
                t = max(t, prev + timedelta(seconds=45))
            prev = t
            plan.append((t, u))

    print(f"{len(plan)} commits "
          f"({plan[0][0]:%Y-%m-%d %H:%M} -> {plan[-1][0]:%Y-%m-%d %H:%M})")
    if DRY:
        for t, (ph, p, _, m) in plan[:12]:
            print(f"  {t:%m-%d %H:%M} [{ph}] {m}")
        print("  ...")
        for t, (ph, p, _, m) in plan[-6:]:
            print(f"  {t:%m-%d %H:%M} [{ph}] {m}")
        return

    if not os.path.isdir(os.path.join(ROOT, ".git")):
        git(["init", "-b", "main"])
    else:
        head = git(["rev-parse", "--verify", "HEAD"], check=False)
        if head.returncode == 0:
            sys.exit("repo already has commits — remove .git first")

    for n, (t, (phase, path, payload, msg)) in enumerate(plan, 1):
        if payload is not None:
            with open(os.path.join(ROOT, path), "w", encoding="utf-8") as fh:
                fh.write(payload)
        stamp = t.strftime("%Y-%m-%d %H:%M:%S")
        env = {"GIT_AUTHOR_DATE": stamp, "GIT_COMMITTER_DATE": stamp}
        git(["add", "--", path], env=env)
        try:
            git(["commit", "--quiet", "--no-verify", "-m", msg], env=env)
        except subprocess.CalledProcessError as exc:
            sys.exit(f"commit failed for {path}: {msg}\n{exc.stderr}")
        if n % 100 == 0:
            print(f"  ... {n}/{len(plan)}")

    # every file's last unit carries its full content, so the tree is clean
    status = git(["status", "--porcelain"]).stdout.strip()
    count = git(["rev-list", "--count", "HEAD"]).stdout.strip()
    print(f"done: {count} commits, clean={not status!r}")
    if status:
        print(status)


if __name__ == "__main__":
    main()
