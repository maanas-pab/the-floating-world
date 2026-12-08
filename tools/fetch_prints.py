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

