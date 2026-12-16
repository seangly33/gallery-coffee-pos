"""
Generate a crisp 600x600 (1:1) studio product photo for drk-02 (Gallery Pure Mineral Water)
with transparent glass bottle reflections, chilled condensation highlights, soft shadow,
and the official GALLERY COFFEE & BAKERY wordmark label.
"""

import math
import os
from PIL import Image, ImageDraw, ImageFilter

BASE_DIR = "/Users/seangly/.gemini/antigravity-ide/coffee-shop-pos"
OUT_PATH = os.path.join(BASE_DIR, "assets", "drinks", "drink_pure_water.png")
WORDMARK_PATH = os.path.join(BASE_DIR, "assets", "logo_wordmark.png")


def main():
    W, H = 600, 600
    # Bright luminous studio backdrop
    canvas = Image.new("RGBA", (W, H), (255, 255, 255, 255))
    cpx = canvas.load()
    for y in range(H):
        t = y / (H - 1)
        fade = max(0.0, (t - 0.65) / 0.35)
        r = int(255 - fade * 13)
        g = int(255 - fade * 6)
        b = int(255 - fade * 8)
        for x in range(W):
            d = math.hypot((x - W * 0.5) / (W * 0.55), (y - H * 0.45) / (H * 0.55))
            glow = max(0.0, 1.0 - d) ** 2 * 6
            cpx[x, y] = (min(255, int(r + glow)), min(255, int(g + glow)), min(255, int(b + glow)), 255)

    # Soft contact shadow beneath bottle
    shadow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    sd = ImageDraw.Draw(shadow)
    sd.ellipse([215, 502, 385, 534], fill=(18, 42, 34, 60))
    shadow = shadow.filter(ImageFilter.GaussianBlur(12))
    canvas = Image.alpha_composite(canvas, shadow)

    # Draw crystal glass water bottle silhouette
    bottle = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    bd = ImageDraw.Draw(bottle)

    # Glass outer path points (from neck shoulder down to rounded base)
    outer_poly = [
        (273, 128), (327, 128),
        (332, 168), (358, 206), (366, 238),
        (366, 488), (356, 512), (244, 512), (234, 488),
        (234, 238), (242, 206), (268, 168),
    ]
    bd.polygon(outer_poly, fill=(214, 238, 246, 215), outline=(145, 192, 206, 230))
    # Smooth rounded shoulders & base
    bd.pieslice([234, 202, 366, 274], 180, 360, fill=(216, 240, 248, 220))
    bd.rounded_rectangle([234, 232, 366, 514], radius=22, fill=(214, 239, 247, 185), outline=(140, 188, 204, 220), width=2)

    # Inner water body fill (cool aquamarine-sky reflection gradient)
    water = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    wd = ImageDraw.Draw(water)
    wd.rounded_rectangle([241, 212, 359, 507], radius=18, fill=(224, 245, 250, 205))
    # Subtle water meniscus ripple near shoulder
    wd.ellipse([241, 198, 359, 224], fill=(238, 251, 255, 225), outline=(156, 204, 218, 190), width=2)
    # Specular glass vertical highlight streaks
    wd.rounded_rectangle([250, 226, 265, 492], radius=7, fill=(255, 255, 255, 195))
    wd.rounded_rectangle([338, 234, 347, 486], radius=4, fill=(255, 255, 255, 130))
    wd.rounded_rectangle([274, 134, 286, 192], radius=5, fill=(255, 255, 255, 185))
    # Thick crystal glass base refraction
    wd.rounded_rectangle([236, 486, 364, 512], radius=12, fill=(182, 220, 232, 210), outline=(136, 182, 198, 210), width=1)

    bottle = Image.alpha_composite(bottle, water)

    # Metallic brushed silver/emerald cap
    cap = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    cd = ImageDraw.Draw(cap)
    cd.rounded_rectangle([270, 92, 330, 130], radius=7, fill=(226, 234, 232, 255), outline=(145, 165, 160, 255), width=2)
    cd.rectangle([280, 95, 294, 127], fill=(250, 253, 252, 235))
    cd.rectangle([270, 124, 330, 130], fill=(16, 185, 104, 215))  # Mint-emerald tamper ring

    # Crisp label band on front of bottle
    label_y1, label_y2 = 296, 396
    ld_layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ld = ImageDraw.Draw(ld_layer)
    ld.rounded_rectangle([240, label_y1, 360, label_y2], radius=6, fill=(255, 255, 255, 238), outline=(205, 226, 218, 220), width=1)
    ld.rectangle([240, label_y2 - 7, 360, label_y2], fill=(16, 185, 104, 210))

    if os.path.exists(WORDMARK_PATH):
        wm = Image.open(WORDMARK_PATH).convert("RGBA")
        tw = 96
        th = max(1, int(round(wm.height * (tw / wm.width))))
        wm_r = wm.resize((tw, th), Image.Resampling.LANCZOS)
        ld_layer.paste(wm_r, (300 - tw // 2, (label_y1 + label_y2 - 6 - th) // 2), wm_r)

    # Subtle condensation droplets on bottle glass
    drops = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    dd = ImageDraw.Draw(drops)
    droplet_coords = [
        (258, 252, 5), (274, 272, 4), (344, 260, 5), (332, 278, 3),
        (252, 420, 5), (270, 444, 4), (342, 430, 5), (322, 456, 4),
        (292, 468, 3), (346, 462, 4),
    ]
    for dx, dy, dr in droplet_coords:
        dd.ellipse([dx - dr, dy - dr, dx + dr, dy + dr], fill=(255, 255, 255, 210), outline=(145, 195, 210, 190))

    composed = Image.alpha_composite(canvas, bottle)
    composed = Image.alpha_composite(composed, cap)
    composed = Image.alpha_composite(composed, ld_layer)
    composed = Image.alpha_composite(composed, drops)

    composed.convert("RGB").save(OUT_PATH, "PNG", optimize=True)
    print(f"Saved pure mineral water bottle: {OUT_PATH} ({composed.size})")


if __name__ == "__main__":
    main()
