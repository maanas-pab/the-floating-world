#!/usr/bin/env python3
"""Build the animated README banner (assets/banner.svg).

Self-contained: the Great Wave is embedded as base64 so the SVG renders
(and animates) anywhere, including through GitHub's camo proxy.

Animations: slow ken-burns on the print, drifting sakura petals, a
scrolling seigaiha (青海波) wave band, and a shimmer on the gold rule.
"""
import base64
import io
import os

from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "assets", "img", "great-wave.jpg")
OUT = os.path.join(ROOT, "assets", "banner.svg")

W, H = 1200, 420


def wave_data_uri() -> str:
    im = Image.open(SRC).convert("RGB")
    # crop to a tall-ish slice that covers the right panel, then scale
    target_w = 760
    ratio = target_w / im.width
    im = im.resize((target_w, int(im.height * ratio)), Image.LANCZOS)
    buf = io.BytesIO()
    im.save(buf, "JPEG", quality=74, optimize=True, progressive=True)
    b64 = base64.b64encode(buf.getvalue()).decode("ascii")
    return f"data:image/jpeg;base64,{b64}"

