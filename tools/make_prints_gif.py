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

