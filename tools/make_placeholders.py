"""
Generates the demo's placeholder photography.

These are NOT stock photos — they're generated atmospheric plates in the site's
own palette (charcoal-plum, oxblood, brass) so the demo reads as finished instead
of showing empty frames. Every one gets overwritten by the client's real WebP of
the same filename.

Re-run:  python tools/make_placeholders.py
"""

import math
import random
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

OUT = Path(__file__).resolve().parent.parent / "frontend" / "public"
OUT.mkdir(parents=True, exist_ok=True)

PLUM = (28, 20, 32)
PLUM_DEEP = (18, 13, 22)
OXBLOOD = (107, 31, 42)
BRASS = (198, 166, 103)
STONE = (138, 128, 120)

# name -> (filename, width, height, warmth 0-1, light x, light y)
PLATES = [
    ("gilafi-seekh", 900, 1200, 0.75, 0.38, 0.42),
    ("kathal-ke-gilawat", 900, 1200, 0.45, 0.62, 0.38),
    ("bharwan-aloo", 900, 1200, 0.55, 0.30, 0.55),
    ("kaleji-do-pyaza", 900, 1200, 0.85, 0.58, 0.48),
    ("kakori-kebab", 900, 1200, 0.80, 0.45, 0.35),
    ("murgh-malai-tikka", 900, 1200, 0.35, 0.55, 0.45),
    ("tandoori-bharwan-khumb", 900, 1200, 0.40, 0.35, 0.40),
    ("tandoori-jhinga", 900, 1200, 0.90, 0.62, 0.52),
    ("nihari-gosht", 900, 1200, 0.88, 0.42, 0.46),
    ("dal-mehfil", 900, 1200, 0.60, 0.50, 0.40),
    ("subz-miloni", 900, 1200, 0.30, 0.40, 0.50),
    ("murgh-korma", 900, 1200, 0.50, 0.65, 0.42),
    ("paneer-pasanda", 900, 1200, 0.65, 0.35, 0.45),
    ("sheermal", 900, 1200, 0.70, 0.55, 0.38),
    ("warqi-paratha", 900, 1200, 0.62, 0.45, 0.52),
    ("taftan", 900, 1200, 0.68, 0.60, 0.44),
    ("shahi-tukda", 900, 1200, 0.78, 0.38, 0.40),
    ("makhan-malai", 900, 1200, 0.25, 0.50, 0.36),
    ("kulfi-falooda", 900, 1200, 0.42, 0.58, 0.50),
    ("chef-kanwar", 900, 1125, 0.55, 0.42, 0.34),
    ("baithak-room", 1440, 900, 0.72, 0.30, 0.45),
    ("durbar-room", 1440, 900, 0.66, 0.68, 0.42),
    ("hero-poster", 1920, 1080, 0.70, 0.26, 0.40),
]


def lerp(a, b, t):
    return tuple(int(round(x + (y - x) * t)) for x, y in zip(a, b))


def plate(w, h, warmth, lx, ly, seed):
    """A dark room with one warm light source, then grain and a vignette."""
    rnd = random.Random(seed)

    # low-res radial field, upscaled — cheap and smooth
    sw, sh = 90, int(90 * h / w)
    base = Image.new("RGB", (sw, sh))
    px = base.load()

    glow = lerp(OXBLOOD, BRASS, warmth)
    cx, cy = lx * sw, ly * sh
    far = math.hypot(sw, sh)

    for y in range(sh):
        for x in range(sw):
            d = math.hypot(x - cx, y - cy) / far
            t = max(0.0, 1.0 - d * 2.1) ** 1.8          # light falloff
            v = max(0.0, 1.0 - (y / sh) * 0.35)          # top slightly brighter
            col = lerp(PLUM_DEEP, glow, min(1.0, t * 0.85 * v))
            col = lerp(col, PLUM, 0.18)
            px[x, y] = col

    img = base.resize((w, h), Image.LANCZOS).filter(ImageFilter.GaussianBlur(w / 260))

    # a couple of soft out-of-focus highlights — reads as candles / glassware
    hi = Image.new("RGB", (w, h), (0, 0, 0))
    hd = ImageDraw.Draw(hi)
    for _ in range(rnd.randint(2, 4)):
        r = rnd.randint(int(w * 0.05), int(w * 0.16))
        x = rnd.randint(0, w)
        y = rnd.randint(int(h * 0.1), int(h * 0.9))
        hd.ellipse([x - r, y - r, x + r, y + r], fill=lerp((0, 0, 0), BRASS, 0.5))
    hi = hi.filter(ImageFilter.GaussianBlur(w / 22))
    img = Image.blend(img, Image.blend(img, hi, 0.5), 0.35)

    # vignette
    vig = Image.new("L", (w, h), 0)
    vd = ImageDraw.Draw(vig)
    vd.ellipse([-w * 0.28, -h * 0.28, w * 1.28, h * 1.28], fill=255)
    vig = vig.filter(ImageFilter.GaussianBlur(w / 12))
    img = Image.composite(img, Image.new("RGB", (w, h), PLUM_DEEP), vig)

    # film grain
    noise = Image.effect_noise((w, h), 22).convert("L").point(lambda v: 128 + (v - 128) // 3)
    img = Image.blend(img, Image.merge("RGB", (noise, noise, noise)), 0.055)

    return img


def label(img, text):
    """Small brass caption, bottom-left. Makes the swap-in obvious to the client."""
    w, h = img.size
    d = ImageDraw.Draw(img, "RGBA")
    size = max(15, int(w / 46))
    for path in (
        "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
    ):
        try:
            font = ImageFont.truetype(path, size)
            break
        except OSError:
            font = None
    if font is None:
        font = ImageFont.load_default()

    pad = int(w * 0.045)
    d.text((pad, h - pad - size * 1.4), text.upper(), font=font, fill=BRASS + (190,))
    d.text(
        (pad, h - pad + size * 0.15),
        "PLACEHOLDER — SWAP IN THE REAL PHOTO",
        font=font,
        fill=STONE + (130,),
    )
    d.line([(pad, h - pad - size * 2.0), (pad + size * 2.2, h - pad - size * 2.0)],
           fill=BRASS + (200,), width=2)
    return img


def main():
    for i, (name, w, h, warmth, lx, ly) in enumerate(PLATES):
        img = plate(w, h, warmth, lx, ly, seed=i * 977 + 13)
        img = label(img, name.replace("-", " "))
        path = OUT / f"{name}.webp"
        img.save(path, "WEBP", quality=82, method=5)
        print(f"{path.name:32} {path.stat().st_size // 1024:>5} KB")


if __name__ == "__main__":
    main()
