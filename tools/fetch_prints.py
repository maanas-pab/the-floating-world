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
