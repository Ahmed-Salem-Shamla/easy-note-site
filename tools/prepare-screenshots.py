"""Turns the raw PNG screenshots into the site's WebP images, large and small.

Put the raw files here, named like the ids in assets/js/data/screenshots.js:
    shots/app/notes.png            phone screenshots

Then run from the project folder:
    pip install pillow
    python tools/prepare-screenshots.py
"""
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SIZES = {"app": (720, 360)}  # large width, small width
QUALITY = 82


def save_width(image, width, target):
    height = round(image.height * width / image.width)
    target.parent.mkdir(parents=True, exist_ok=True)
    image.resize((width, height), Image.LANCZOS).save(target, "WEBP", quality=QUALITY, method=6)


for group, (large, small) in SIZES.items():
    for source in sorted((ROOT / "shots" / group).glob("*.png")):
        image = Image.open(source).convert("RGB")
        out = ROOT / "assets" / "images" / group
        save_width(image, large, out / f"{source.stem}.webp")
        save_width(image, small, out / "small" / f"{source.stem}.webp")
        print(f"{group}/{source.stem}: {image.width}x{image.height} -> {large} and {small} px wide")
