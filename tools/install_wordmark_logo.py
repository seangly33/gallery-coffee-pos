"""
Convert the uploaded official Gallery Coffee & Bakery wordmark image
into clean transparent black/white wordmarks and padded square PWA/favicon icons.
"""

import os
from PIL import Image, ImageDraw

BASE_DIR = "/Users/seangly/.gemini/antigravity-ide/coffee-shop-pos"
SRC_LOGO = "/Users/seangly/.gemini/antigravity/brain/a7611378-fa39-4a05-a04a-7daa8b3a605e/.user_uploaded/media_1796058182516_3aeb570d.jpg"
SCRATCH_SHEET = "/Users/seangly/.gemini/antigravity/brain/a7611378-fa39-4a05-a04a-7daa8b3a605e/scratch/audit_new_logos.jpg"


def main():
    os.makedirs(os.path.join(BASE_DIR, "assets"), exist_ok=True)
    os.makedirs(os.path.dirname(SCRATCH_SHEET), exist_ok=True)

    src = Image.open(SRC_LOGO).convert("L")
    w, h = src.size
    px = src.load()

    black_rgba = Image.new("RGBA", (w, h), (15, 23, 20, 0))
    white_rgba = Image.new("RGBA", (w, h), (255, 255, 255, 0))
    bpx = black_rgba.load()
    wpx = white_rgba.load()

    for y in range(h):
        for x in range(w):
            lum = px[x, y]
            if lum >= 248:
                alpha = 0
            else:
                val = int(round((248 - lum) * 255.0 / 215.0))
                alpha = max(0, min(255, val))
            bpx[x, y] = (14, 24, 20, alpha)
            wpx[x, y] = (255, 255, 255, alpha)

    bbox = black_rgba.getbbox()
    if not bbox:
        raise RuntimeError("No ink pixels detected in uploaded logo!")

    pad = 16
    black_crop = black_rgba.crop(bbox)
    white_crop = white_rgba.crop(bbox)
    cw, ch = black_crop.size

    wordmark_black = Image.new("RGBA", (cw + pad * 2, ch + pad * 2), (0, 0, 0, 0))
    wordmark_black.paste(black_crop, (pad, pad), black_crop)

    wordmark_white = Image.new("RGBA", (cw + pad * 2, ch + pad * 2), (0, 0, 0, 0))
    wordmark_white.paste(white_crop, (pad, pad), white_crop)

    for fname in ("logo_wordmark.png", "logo_transparent.png", "logo_sticker.png"):
        out_p = os.path.join(BASE_DIR, "assets", fname)
        wordmark_black.save(out_p, "PNG")
        print(f"Saved {out_p} ({wordmark_black.size})")

    white_out = os.path.join(BASE_DIR, "assets", "logo_wordmark_white.png")
    wordmark_white.save(white_out, "PNG")
    print(f"Saved {white_out} ({wordmark_white.size})")

    # Solid white fallback / thermal print logo
    solid_pad = 36
    solid_logo = Image.new("RGB", (cw + solid_pad * 2, ch + solid_pad * 2), (255, 255, 255))
    solid_logo.paste(black_crop, (solid_pad, solid_pad), black_crop)
    solid_out = os.path.join(BASE_DIR, "assets", "logo.png")
    solid_logo.save(solid_out, "PNG")
    print(f"Saved {solid_out} ({solid_logo.size})")

    # Square padded icons (512, 192, 64 favicon)
    for size, fname in ((512, "icon-512.png"), (192, "icon-192.png"), (64, "favicon.png")):
        canvas = Image.new("RGBA", (size, size), (255, 255, 255, 255))
        draw = ImageDraw.Draw(canvas)
        border_w = max(2, size // 64)
        radius = max(12, int(size * 0.18))
        # Crisp white card with subtle emerald hairline
        draw.rounded_rectangle(
            [border_w, border_w, size - border_w - 1, size - border_w - 1],
            radius=radius,
            fill=(255, 255, 255, 255),
            outline=(16, 185, 104, 70),
            width=border_w,
        )
        target_w = int(size * 0.82)
        scale = target_w / wordmark_black.width
        target_h = max(1, int(round(wordmark_black.height * scale)))
        resized = wordmark_black.resize((target_w, target_h), Image.Resampling.LANCZOS)
        px_x = (size - target_w) // 2
        px_y = (size - target_h) // 2
        canvas.paste(resized, (px_x, px_y), resized)
        out_icon = os.path.join(BASE_DIR, "assets", fname)
        canvas.save(out_icon, "PNG")
        print(f"Saved {out_icon} ({canvas.size})")

    # Build verification contact sheet on light + dark surfaces
    sheet = Image.new("RGB", (960, 420), (242, 248, 245))
    draw = ImageDraw.Draw(sheet)

    # Panel 1: Light glass surface + black wordmark
    draw.rectangle([20, 20, 460, 210], fill=(255, 255, 255), outline=(200, 220, 210))
    wm1 = wordmark_black.copy()
    wm1.thumbnail((380, 140), Image.Resampling.LANCZOS)
    sheet.paste(wm1, (20 + (440 - wm1.width) // 2, 20 + (170 - wm1.height) // 2), wm1)
    draw.text((32, 184), "logo_wordmark.png (Light UI)", fill=(16, 80, 50))

    # Panel 2: Dark glass surface + white wordmark
    draw.rectangle([480, 20, 940, 210], fill=(12, 28, 21), outline=(36, 76, 56))
    wm2 = wordmark_white.copy()
    wm2.thumbnail((380, 140), Image.Resampling.LANCZOS)
    sheet.paste(wm2, (480 + (460 - wm2.width) // 2, 20 + (170 - wm2.height) // 2), wm2)
    draw.text((492, 184), "logo_wordmark_white.png (Dark UI)", fill=(160, 235, 195))

    # Panel 3: Square icons
    draw.rectangle([20, 230, 940, 400], fill=(248, 251, 249), outline=(210, 226, 218))
    x_cur = 50
    for sz_disp, fn in ((130, "icon-512.png"), (100, "icon-192.png"), (64, "favicon.png")):
        im = Image.open(os.path.join(BASE_DIR, "assets", fn)).convert("RGBA")
        im = im.resize((sz_disp, sz_disp), Image.Resampling.LANCZOS)
        sheet.paste(im, (x_cur, 245), im)
        draw.text((x_cur, 380), fn, fill=(30, 50, 40))
        x_cur += sz_disp + 60

    sheet.save(SCRATCH_SHEET, quality=92)
    print(f"Saved contact sheet: {SCRATCH_SHEET}")


if __name__ == "__main__":
    main()
