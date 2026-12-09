#!/usr/bin/env python3
"""Build docs/prints-tour.gif — a slow crossfade through all ten prints.

Used by the README as an animated tour of the gallery. GIF for maximum
compatibility; sized and palette-tuned to stay a few megabytes at most.
"""
import os
import sys

from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IMG = os.path.join(ROOT, "assets", "img")
OUT = os.path.join(ROOT, "docs", "prints-tour.gif")

W, H = 600, 400
BAND = 44                    # caption band height
PAD = 14
BG = (18, 15, 12)
GOLD = (214, 178, 96)
CREAM = (235, 227, 213)
DIM = (150, 140, 124)

# (file, title, artist)
PRINTS = [
    ("great-wave", "The Great Wave off Kanagawa", "Katsushika Hokusai"),
    ("red-fuji", "Fine Wind, Clear Morning", "Katsushika Hokusai"),
    ("fuji-hakone", "The Lake at Hakone", "Katsushika Hokusai"),
    ("shower-ohashi", "Sudden Shower over Shin-Ōhashi Bridge", "Utagawa Hiroshige"),
    ("kameido-plum", "Plum Park in Kameido", "Utagawa Hiroshige"),
    ("nihonbashi", "The Street near Nihonbashi", "Utagawa Hiroshige"),
    ("sharaku-actor", "Ōtani Oniji III as Yakko Edobei", "Tōshūsai Sharaku"),
    ("kabuki-baiko", "Actor Album Sheet", "Utagawa Kunisada"),
    ("yoshiwara", "The Courtesan Hanaōgi of the Ōgiya", "Kitagawa Utamaro"),
    ("utamaro-beauty", "A Tea-house Waitress", "Kitagawa Utamaro"),
]

HOLD = 9      # frames per print
FADE = 5      # frames of crossfade
MS = 140      # ms per frame (~7 fps)


def font(size: int, bold: bool = False) -> ImageFont.FreeTypeFont:
    candidates = [
        "/System/Library/Fonts/Supplemental/Georgia%s.ttf" % (" Bold" if bold else ""),
        "/System/Library/Fonts/Supplemental/Times New Roman Bold.ttf" if bold
        else "/System/Library/Fonts/Supplemental/Times New Roman.ttf",
        "/System/Library/Fonts/Helvetica.ttc",
    ]
    for path in candidates:
        try:
            return ImageFont.truetype(path, size)
        except OSError:
            continue
    return ImageFont.load_default()


def cjk_font(size: int) -> ImageFont.FreeTypeFont:
    """Fonts that actually contain kana/kanji for the seal glyph."""
    candidates = [
        "/System/Library/Fonts/Supplemental/Arial Unicode.ttf",
        "/System/Library/Fonts/Hiragino Sans GB.ttc",
        "/System/Library/Fonts/AppleGothic.ttc",
        "/Library/Fonts/Arial Unicode.ttf",
    ]
    for path in candidates:
        try:
            return ImageFont.truetype(path, size)
        except OSError:
            continue
    return font(size)


def composite(key: str, title: str, artist: str) -> Image.Image:
    canvas = Image.new("RGB", (W, H), BG)
    art = Image.open(os.path.join(IMG, key + ".jpg")).convert("RGB")

    box_w, box_h = W - 2 * PAD, H - 2 * PAD - BAND
    art.thumbnail((box_w, box_h), Image.LANCZOS)
    x = (W - art.width) // 2
    y = PAD + (box_h - art.height) // 2
    canvas.paste(art, (x, y))

    d = ImageDraw.Draw(canvas)
    # hairline frame around the print
    d.rectangle([x - 1, y - 1, x + art.width, y + art.height],
                outline=(90, 74, 56), width=1)

    ty = H - BAND + 8
    d.text((PAD, ty), title, font=font(17, bold=True), fill=GOLD)
    d.text((PAD, ty + 22), artist, font=font(13), fill=DIM)
    # small seal square, echoing the site brand
    sx = W - PAD - 24
    d.rectangle([sx, ty - 2, sx + 24, ty + 22], fill=(200, 64, 47))
    d.text((sx + 12, ty + 2), "浮", font=cjk_font(15), fill=CREAM,
           anchor="mm")
    return canvas


def main() -> None:
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    bases = [composite(*p) for p in PRINTS]

    frames = []
    for i, base in enumerate(bases):
        nxt = bases[(i + 1) % len(bases)]
        for _ in range(HOLD):
            frames.append(base.copy())
        for step in range(1, FADE):
            frames.append(Image.blend(base, nxt, step / FADE))

    frames = [f.quantize(colors=128, method=Image.MEDIANCUT,
                         dither=Image.FLOYDSTEINBERG) for f in frames]

    frames[0].save(
        OUT, save_all=True, append_images=frames[1:], duration=MS,
        loop=0, optimize=True, disposal=1,
    )
    kb = os.path.getsize(OUT) / 1024
    print(f"wrote {OUT} — {len(frames)} frames, {kb:.0f} KB")
    if kb > 4096:
        print("warning: larger than 4 MB", file=sys.stderr)


if __name__ == "__main__":
    main()
