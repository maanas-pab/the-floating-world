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


# petal spawn: (x, duration, delay, scale)
PETALS = [
    (140, 9.5, 0.0, 0.9), (320, 12.0, 2.4, 0.7), (520, 10.5, 5.1, 1.0),
    (700, 13.0, 1.2, 0.75), (880, 9.0, 6.8, 0.85), (1050, 11.5, 3.6, 0.95),
    (240, 12.5, 7.9, 0.6), (960, 10.0, 4.4, 0.65),
]


def petals_svg() -> str:
    out = []
    for i, (x, dur, delay, sc) in enumerate(PETALS):
        out.append(
            f'<use href="#petal" class="petal" x="{x}" y="0" '
            f'style="--dur:{dur}s;--delay:-{delay}s;--sc:{sc}" />'
        )
    return "\n    ".join(out)


SVG = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" role="img" aria-label="The Floating World — the economics of Edo Japan">
  <title>The Floating World — Economics of Edo Japan</title>
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#16120e"/>
      <stop offset="0.55" stop-color="#1d1713"/>
      <stop offset="1" stop-color="#141009"/>
    </linearGradient>
    <linearGradient id="fade" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#000"/>
      <stop offset="0.42" stop-color="#666"/>
      <stop offset="1" stop-color="#fff"/>
    </linearGradient>
    <linearGradient id="veil" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#16120e" stop-opacity="0.55"/>
      <stop offset="0.45" stop-color="#16120e" stop-opacity="0"/>
      <stop offset="1" stop-color="#16120e" stop-opacity="0.72"/>
    </linearGradient>
    <linearGradient id="gold" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#8f6f2e"/>
      <stop offset="0.5" stop-color="#e3c46a"/>
      <stop offset="1" stop-color="#8f6f2e"/>
    </linearGradient>
    <mask id="imgMask">
      <rect x="540" y="0" width="660" height="{H}" fill="url(#fade)"/>
    </mask>
    <clipPath id="frame"><rect width="{W}" height="{H}"/></clipPath>
    <clipPath id="ruleClip"><rect x="152" y="196" width="444" height="4"/></clipPath>
    <pattern id="seigaiha" width="60" height="30" patternUnits="userSpaceOnUse">
      <g fill="none" stroke="#c8402f" stroke-opacity="0.34" stroke-width="1.4">
        <circle cx="30" cy="30" r="27"/>
        <circle cx="30" cy="30" r="19"/>
        <circle cx="30" cy="30" r="11"/>
        <circle cx="0" cy="30" r="27"/>
        <circle cx="0" cy="30" r="19"/>
        <circle cx="60" cy="30" r="27"/>
        <circle cx="60" cy="30" r="19"/>
      </g>
    </pattern>
    <path id="petal" d="M0 -9 C6 -5 7 3 0 10 C-7 3 -6 -5 0 -9 Z"/>
  </defs>

  <style>
    .serif {{ font-family: Georgia, 'Hiragino Mincho ProN', 'Yu Mincho', 'Times New Roman', serif; }}
    .kb {{ animation: kb 26s ease-in-out infinite alternate; transform-origin: 78% 50%; }}
    @keyframes kb {{ from {{ transform: scale(1); }} to {{ transform: scale(1.09) translateX(-14px); }} }}
    .petal {{
      fill: #f3cdd6; opacity: 0;
      animation: fall var(--dur, 10s) linear var(--delay, 0s) infinite;
      transform-box: fill-box; transform-origin: center;
    }}
    @keyframes fall {{
      0%   {{ transform: translateY(-30px) translateX(0) rotate(0deg) scale(var(--sc,1)); opacity: 0; }}
      8%   {{ opacity: 0.9; }}
      50%  {{ transform: translateY(190px) translateX(46px) rotate(170deg) scale(var(--sc,1)); opacity: 0.75; }}
      92%  {{ opacity: 0.55; }}
      100% {{ transform: translateY(450px) translateX(-24px) rotate(340deg) scale(var(--sc,1)); opacity: 0; }}
    }}
    .scroll {{ animation: scroll 9s linear infinite; }}
    @keyframes scroll {{ from {{ transform: translateX(0); }} to {{ transform: translateX(-60px); }} }}
    .shine {{ animation: shine 4.2s ease-in-out infinite; }}
    @keyframes shine {{
      0% {{ transform: translateX(-70px); opacity: 0; }}
      15% {{ opacity: 1; }}
      70% {{ opacity: 1; }}
      100% {{ transform: translateX(460px); opacity: 0; }}
    }}
    .twinkle {{ animation: tw 3.4s ease-in-out infinite; }}
    @keyframes tw {{ 0%, 100% {{ opacity: 0.15; }} 50% {{ opacity: 0.9; }} }}
    .seal {{ animation: stamp 0.9s cubic-bezier(.2,1.4,.4,1) 0.2s backwards; transform-origin: 97px 107px; }}
    @keyframes stamp {{ from {{ transform: scale(0.4); opacity: 0; }} to {{ transform: scale(1); opacity: 1; }} }}
    .rise {{ animation: rise 1s cubic-bezier(.2,.8,.3,1) backwards; }}
    @keyframes rise {{ from {{ transform: translateY(14px); opacity: 0; }} to {{ transform: translateY(0); opacity: 1; }} }}
  </style>

  <g clip-path="url(#frame)">
    <rect width="{W}" height="{H}" fill="url(#bg)"/>

    <!-- the Great Wave, drifting slowly -->
    <g mask="url(#imgMask)">
      <g class="kb">
        <image href="{wave_data_uri()}" x="540" y="-16" width="700" height="470" preserveAspectRatio="xMidYMid slice"/>
      </g>
      <rect x="540" y="0" width="660" height="{H}" fill="url(#veil)"/>
    </g>

    <!-- gold motes -->
    <circle class="twinkle" cx="620" cy="72" r="3" fill="#e3c46a" style="animation-delay:-0.6s"/>
    <circle class="twinkle" cx="1130" cy="58" r="2.5" fill="#e3c46a" style="animation-delay:-1.9s"/>
    <circle class="twinkle" cx="560" cy="330" r="2.5" fill="#e3c46a" style="animation-delay:-2.7s"/>

    <!-- brand block -->
    <g class="seal">
      <rect x="64" y="74" width="66" height="66" rx="7" fill="#c8402f" transform="rotate(-4 97 107)"/>
      <rect x="69" y="79" width="56" height="56" rx="4" fill="none" stroke="#f2ecdf" stroke-opacity="0.5" stroke-width="2" transform="rotate(-4 97 107)"/>
      <text class="serif" x="97" y="122" font-size="38" font-weight="700" fill="#f7f1e6" text-anchor="middle" transform="rotate(-4 97 107)">浮</text>
    </g>

    <g class="rise" style="animation-delay:.15s">
      <text class="serif" x="152" y="118" font-size="43" letter-spacing="7" fill="#f4eee2" font-weight="600">THE FLOATING WORLD</text>
      <text class="serif" x="154" y="152" font-size="17" letter-spacing="4.5" fill="#c8402f">江戸 の 経 済 · ECONOMICS OF EDO JAPAN</text>
    </g>

    <g class="rise" style="animation-delay:.35s">
      <rect x="152" y="196" width="444" height="4" fill="url(#gold)"/>
      <g clip-path="url(#ruleClip)">
        <rect class="shine" x="152" y="196" width="70" height="4" fill="#fdf6e3"/>
      </g>
      <text class="serif" x="152" y="246" font-size="21" fill="#ddd4c4">Five rooms of interactive history — charts, a currency</text>
      <text class="serif" x="152" y="276" font-size="21" fill="#ddd4c4">converter, an Edo map, and ten public-domain prints.</text>
      <text class="serif" x="152" y="322" font-size="15" letter-spacing="2.5" fill="#9a8f7d">NO FRAMEWORKS · NO BUILD STEP · OPEN SOURCE</text>
    </g>

    <!-- falling sakura -->
    <g>
    {petals_svg()}
    </g>

    <!-- scrolling seigaiha band -->
    <g class="scroll">
      <rect x="-120" y="390" width="1560" height="30" fill="url(#seigaiha)"/>
    </g>
    <rect x="0" y="388" width="{W}" height="1.5" fill="#c8402f" fill-opacity="0.5"/>
  </g>
</svg>
"""


def main() -> None:
    with open(OUT, "w", encoding="utf-8") as fh:
        fh.write(SVG)
    kb = os.path.getsize(OUT) / 1024
    print(f"wrote {OUT} ({kb:.0f} KB)")


if __name__ == "__main__":
    main()
