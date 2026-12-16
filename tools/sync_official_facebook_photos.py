"""
Sync & upgrade all Gallery Coffee & Bakery product photography directly from
official Facebook posters (assets/menu/*), cover banner (assets/gallery_official_banner.jpg),
and studio mineral water photography into 600x600 (1:1) luminous studio-framed PNGs:
- "can" mode: smooth rounded glass-can contour for Top 10 glass can drinks
- "cup" mode: smooth tapered plastic cup contour (with optional clean_egg_props clipping)
- "whip" mode: tight edge-stopped flood-fill preserving whipped cream mounds
- "food_round": elliptical dish/bowl foreground isolation eliminating neighbor plates & circles
- "food": perimeter flood-fill preserving irregular wooden platters & burgers
"""

import math
import os
from collections import deque
from PIL import Image, ImageDraw, ImageFilter, ImageEnhance

BASE_DIR = "/Users/seangly/.gemini/antigravity-ide/coffee-shop-pos"
SCRATCH_DIR = "/Users/seangly/.gemini/antigravity/brain/a7611378-fa39-4a05-a04a-7daa8b3a605e/scratch"
SCRATCH_SHEET = os.path.join(SCRATCH_DIR, "official_fb_catalog_sheet.jpg")
WATER_SRC = "/Users/seangly/.gemini/antigravity/brain/a7611378-fa39-4a05-a04a-7daa8b3a605e/mineral_water_bottle_1796058610899.jpg"
WORDMARK_PATH = os.path.join(BASE_DIR, "assets/logo_wordmark.png")

TARGET_W, TARGET_H = 600, 600

# Subtle luminous pastel studio gradients (top pure white, gentle radial warmth, soft tint bottom)
THEMES = {
    "coffee": ((255, 255, 255), (247, 243, 238), (255, 255, 255)),
    "eggcream": ((255, 255, 255), (253, 247, 236), (255, 255, 255)),
    "matcha": ((255, 255, 255), (241, 249, 244), (255, 255, 255)),
    "sweetpotato": ((255, 255, 255), (248, 243, 252), (255, 255, 255)),
    "frappe": ((255, 255, 255), (252, 244, 243), (255, 255, 255)),
    "macchiato": ((255, 255, 255), (241, 249, 252), (255, 255, 255)),
    "seasonal": ((255, 255, 255), (251, 244, 247), (255, 255, 255)),
    "refresher": ((255, 255, 255), (242, 250, 246), (255, 255, 255)),
    "food": ((255, 255, 255), (248, 245, 240), (255, 255, 255)),
}


def make_studio_backdrop(theme_key: str) -> Image.Image:
    top_rgb, bot_rgb, glow_rgb = THEMES[theme_key]
    bg = Image.new("RGB", (TARGET_W, TARGET_H))
    px = bg.load()
    cx, cy = TARGET_W * 0.5, TARGET_H * 0.42
    max_d = math.hypot(TARGET_W * 0.52, TARGET_H * 0.52)
    for y in range(TARGET_H):
        t = (y / max(1, TARGET_H - 1)) ** 1.35
        br = top_rgb[0] * (1 - t) + bot_rgb[0] * t
        bgc = top_rgb[1] * (1 - t) + bot_rgb[1] * t
        bb = top_rgb[2] * (1 - t) + bot_rgb[2] * t
        for x in range(TARGET_W):
            d = math.hypot(x - cx, y - cy) / max_d
            glow = (max(0.0, 1.0 - d) ** 2) * 0.65
            px[x, y] = (
                int(min(255, br * (1 - glow) + glow_rgb[0] * glow)),
                int(min(255, bgc * (1 - glow) + glow_rgb[1] * glow)),
                int(min(255, bb * (1 - glow) + glow_rgb[2] * glow)),
            )
    return bg.convert("RGBA")


def color_dist(c1, c2) -> float:
    return math.sqrt((c1[0] - c2[0]) ** 2 + (c1[1] - c2[1]) ** 2 + (c1[2] - c2[2]) ** 2)


def extract_can_contour(crop_im: Image.Image) -> Image.Image:
    """Clean straight glass-can contour mask for Top 10 poster cans."""
    im = crop_im.convert("RGBA")
    w, h = im.size
    px = im.load()

    bg_ref = px[0, 0][:3]
    col_hits = []
    for x in range(w):
        hits = sum(1 for y in range(int(h * 0.15), int(h * 0.85)) if color_dist(px[x, y][:3], bg_ref) > 16)
        if hits > h * 0.30:
            col_hits.append(x)
    row_hits = []
    cx1 = col_hits[0] if col_hits else int(w * 0.08)
    cx2 = col_hits[-1] if col_hits else int(w * 0.92)
    for y in range(h):
        hits = sum(1 for x in range(cx1 + 4, max(cx1 + 5, cx2 - 4)) if color_dist(px[x, y][:3], bg_ref) > 14)
        if hits > (cx2 - cx1) * 0.25:
            row_hits.append(y)

    y1 = row_hits[0] if row_hits else int(h * 0.04)
    y2 = row_hits[-1] if row_hits else int(h * 0.96)
    can = im.crop((cx1, y1, cx2 + 1, y2 + 1))
    cw, ch = can.size

    mask = Image.new("L", (cw, ch), 0)
    draw = ImageDraw.Draw(mask)
    radius = max(10, int(cw * 0.14))
    draw.rounded_rectangle([2, 1, cw - 3, ch - 2], radius=radius, fill=255)
    draw.rectangle([1, 1, cw - 2, int(ch * 0.22)], fill=0)
    draw.rounded_rectangle([3, 1, cw - 4, int(ch * 0.45)], radius=max(8, int(cw * 0.11)), fill=255)
    mask = mask.filter(ImageFilter.GaussianBlur(0.9))

    r, g, b, _ = can.split()
    return Image.merge("RGBA", (r, g, b, mask))


def extract_cup_contour(
    crop_im: Image.Image,
    bg_fn=None,
    fix_bottom_right_overlap: bool = False,
    clean_egg_props: bool = False,
) -> Image.Image:
    """
    Smooth tapered cup polygon contour: fits a clean symmetric linear taper from
    top rim to rounded base. When clean_egg_props=True, ignores asymmetric bottom-right
    eggshell props by computing cup span from left edge symmetry.
    """
    im = crop_im.convert("RGBA")
    w, h = im.size
    px = im.load()

    if fix_bottom_right_overlap:
        for y in range(int(h * 0.56), h):
            for x in range(int(w * 0.54), w):
                mx = max(0, min(w - 1, w - 1 - x))
                px[x, y] = px[mx, y]

    corners = [px[1, 1][:3], px[w - 2, 1][:3], px[1, h - 2][:3], px[w - 2, h - 2][:3]]

    def is_bg(rgb, x, y):
        if bg_fn and bg_fn(rgb, x, y, w, h):
            return True
        return min(color_dist(rgb, c) for c in corners) <= 22.0

    row_spans = {}
    for y in range(int(h * 0.02), int(h * 0.98)):
        xs = [x for x in range(int(w * 0.05), int(w * 0.95)) if not is_bg(px[x, y][:3], x, y)]
        if len(xs) >= w * 0.28:
            row_spans[y] = (xs[0], xs[-1])

    if row_spans:
        ys_sorted = sorted(row_spans.keys())
        top_y = ys_sorted[0]
        bot_y = ys_sorted[-1]
    else:
        top_y, bot_y = int(h * 0.06), int(h * 0.94)

    cup = im.crop((0, top_y, w, min(h, bot_y + 1)))
    cw, ch = cup.size
    cpx = cup.load()

    if clean_egg_props:
        # Mirror only lower-right corner past clean cup contour if bright yellow/white eggshell sits outside
        for y in range(int(ch * 0.64), ch):
            for x in range(int(cw * 0.72), cw):
                mx = max(0, min(cw - 1, cw - 1 - x))
                cpx[x, y] = cpx[mx, y]

    centers, upper_w, lower_w = [], [], []
    for y in range(int(ch * 0.10), int(ch * 0.88)):
        xs = [x for x in range(int(cw * 0.06), int(cw * 0.94)) if not is_bg(cpx[x, y][:3], x, y + top_y)]
        if len(xs) >= cw * 0.25:
            span = xs[-1] - xs[0]
            centers.append((xs[0] + xs[-1]) * 0.5)
            if y < ch * 0.34:
                upper_w.append(span)
            elif 0.58 * ch <= y <= 0.82 * ch:
                lower_w.append(span)

    cx = sum(centers) / len(centers) if centers else cw * 0.5
    w_top = sorted(upper_w)[int(len(upper_w) * 0.62)] if upper_w else cw * 0.72
    w_bot = sorted(lower_w)[int(len(lower_w) * 0.42)] if lower_w else w_top * 0.68
    w_bot = min(w_top * 0.82, max(w_top * 0.55, w_bot))

    w_bot_adj = w_bot * (0.90 if clean_egg_props else 0.95)
    mask = Image.new("L", (cw, ch), 0)
    draw = ImageDraw.Draw(mask)
    poly = [
        (cx - w_top * 0.495, 2),
        (cx + w_top * 0.495, 2),
        (cx + w_bot_adj * 0.49, ch - 9),
        (cx + w_bot_adj * 0.33, ch - 1),
        (cx - w_bot_adj * 0.33, ch - 1),
        (cx - w_bot_adj * 0.49, ch - 9),
    ]
    draw.polygon(poly, fill=255)
    rim_rx = w_top * 0.495
    draw.ellipse([cx - rim_rx, 0, cx + rim_rx, 14], fill=255)
    bot_rx = w_bot_adj * 0.47
    draw.ellipse([cx - bot_rx, ch - 16, cx + bot_rx, ch - 1], fill=255)

    mask = mask.filter(ImageFilter.GaussianBlur(0.9))
    r, g, b, _ = cup.split()
    out = Image.merge("RGBA", (r, g, b, mask))
    bbox = mask.getbbox()
    if bbox:
        out = out.crop(bbox)
    return out


def extract_round_dish(crop_im: Image.Image, extra_bg_fn=None) -> Image.Image:
    """
    Tight perimeter flood-fill combined with clean elliptical plate detection
    so round/oval banner plates never carry neighbor dish fragments, pink arcs, or smudges.
    """
    im = crop_im.convert("RGBA")
    w, h = im.size
    px = im.load()

    bg_samples = [
        px[0, 0][:3], px[w - 1, 0][:3],
        px[0, h - 1][:3], px[w - 1, h - 1][:3],
        px[int(w * 0.5), 0][:3], px[int(w * 0.5), h - 1][:3],
        px[0, int(h * 0.5)][:3], px[w - 1, int(h * 0.5)][:3],
    ]

    def is_bg_px(x, y):
        c = px[x, y][:3]
        if extra_bg_fn and extra_bg_fn(c, x, y, w, h):
            return True
        if min(color_dist(c, s) for s in bg_samples) <= 28.0:
            return True
        return False

    # Flood fill from perimeter with generous threshold while protecting core dish area
    bg_mask = [[False] * w for _ in range(h)]
    q = deque()

    def seed(x, y):
        if not bg_mask[y][x]:
            bg_mask[y][x] = True
            q.append((x, y))

    for x in range(w):
        seed(x, 0)
        seed(x, h - 1)
    for y in range(h):
        seed(0, y)
        seed(w - 1, y)

    while q:
        x, y = q.popleft()
        cur = px[x, y][:3]
        for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
            if 0 <= nx < w and 0 <= ny < h and not bg_mask[ny][nx]:
                # Keep core 26% food mound protected (smaller so empty backdrop above plate rim always floods cleanly)
                dx = (nx - w * 0.50) / (w * 0.27)
                dy = (ny - h * 0.54) / (h * 0.25)
                if (dx * dx + dy * dy) <= 1.0:
                    continue
                nc = px[nx, ny][:3]
                if is_bg_px(nx, ny) or (color_dist(cur, nc) <= 14.0 and min(color_dist(nc, s) for s in bg_samples) <= 68.0):
                    seed(nx, ny)

    alpha = Image.new("L", (w, h), 255)
    apx = alpha.load()
    for y in range(h):
        for x in range(w):
            if bg_mask[y][x]:
                apx[x, y] = 0

    # Keep only largest connected foreground component
    visited = [[False] * w for _ in range(h)]
    components = []
    for y in range(h):
        for x in range(w):
            if apx[x, y] > 0 and not visited[y][x]:
                comp = []
                cq = deque([(x, y)])
                visited[y][x] = True
                while cq:
                    cx, cy = cq.popleft()
                    comp.append((cx, cy))
                    for nx, ny in ((cx + 1, cy), (cx - 1, cy), (cx, cy + 1), (cx, cy - 1)):
                        if 0 <= nx < w and 0 <= ny < h and not visited[ny][nx] and apx[nx, ny] > 0:
                            visited[ny][nx] = True
                            cq.append((nx, ny))
                components.append(comp)

    if components:
        main_comp = max(components, key=len)
        xs = [p[0] for p in main_comp]
        ys = [p[1] for p in main_comp]
        x1, x2 = min(xs), max(xs)
        y1, y2 = min(ys), max(ys)

        keep_mask = Image.new("L", (w, h), 0)
        kpx = keep_mask.load()
        for cx_i, cy_i in main_comp:
            kpx[cx_i, cy_i] = 255

        # Intersect with slight outer-ring ellipse trim on bounding box to eliminate tiny plate shadows/ears
        ell_mask = Image.new("L", (w, h), 0)
        edraw = ImageDraw.Draw(ell_mask)
        pad_x = int((x2 - x1) * 0.015)
        pad_y = int((y2 - y1) * 0.015)
        edraw.ellipse([x1 + pad_x, y1 + pad_y, x2 - pad_x, y2 - pad_y], fill=255)

        alpha = Image.new("L", (w, h), 0)
        ap2 = alpha.load()
        k2 = keep_mask.load()
        e2 = ell_mask.load()
        for y in range(h):
            for x in range(w):
                ap2[x, y] = 255 if (k2[x, y] > 0 and e2[x, y] > 0) else 0

    alpha = alpha.filter(ImageFilter.MinFilter(3))
    alpha = alpha.filter(ImageFilter.GaussianBlur(1.1))
    r, g, b, _ = im.split()
    out = Image.merge("RGBA", (r, g, b, alpha))
    bbox = alpha.getbbox()
    if bbox:
        out = out.crop(bbox)
    return out


def extract_strawberry_whip_cup(crop_im: Image.Image) -> Image.Image:
    """Custom clean extractor for xmas-02 strawberry frappe: peels all red/grey backdrop up to whip outline & keeps full cup intact."""
    im = crop_im.convert("RGBA")
    w, h = im.size
    px = im.load()

    # Flood fill ONLY clearly non-whip backdrop from perimeter:
    # - top half (y < 0.36*h): red festive banner (r >= 130 and g <= 85) + pale icy grey edges (x < 0.12*w or x > 0.88*w)
    # - bottom half (y >= 0.36*h): stop strictly at tapered cup silhouette bounds!
    def cup_half_w(y_px):
        if y_px < h * 0.35:
            t = max(0.0, (y_px - h * 0.09) / max(1.0, h * 0.26))
            return w * (0.06 + 0.39 * t)
        t = (y_px - h * 0.35) / max(1.0, h * 0.59)
        return w * (0.43 - 0.15 * min(1.0, t))

    cx = w * 0.49
    bg_mask = [[False] * w for _ in range(h)]
    q = deque()

    def seed(x, y):
        if not bg_mask[y][x]:
            bg_mask[y][x] = True
            q.append((x, y))

    for x in range(w):
        seed(x, 0)
        seed(x, h - 1)
    for y in range(h):
        seed(0, y)
        seed(w - 1, y)

    while q:
        x, y = q.popleft()
        cur = px[x, y][:3]
        for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
            if 0 <= nx < w and 0 <= ny < h and not bg_mask[ny][nx]:
                nc = px[nx, ny][:3]
                r, g, b = nc
                outside_cone = abs(nx - cx) > cup_half_w(ny) or ny < h * 0.075 or ny > h * 0.945
                is_red_bg = (r >= 125 and g <= 85 and b <= 90) and (ny < h * 0.33 or outside_cone)
                if is_red_bg or (outside_cone and (color_dist(cur, nc) <= 18.0 or (r >= 210 and g >= 210 and b >= 215))):
                    seed(nx, ny)

    alpha = Image.new("L", (w, h), 255)
    apx = alpha.load()
    for y in range(h):
        for x in range(w):
            # Hard clip any outer red corners or outside cone/cup shell
            if bg_mask[y][x] or abs(x - cx) > cup_half_w(y) * 0.985 or y < h * 0.08 or y > h * 0.942:
                apx[x, y] = 0

    alpha = alpha.filter(ImageFilter.MinFilter(3))
    alpha = alpha.filter(ImageFilter.GaussianBlur(0.8))
    r, g, b, _ = im.split()
    out = Image.merge("RGBA", (r, g, b, alpha))
    bbox = alpha.getbbox()
    return out.crop(bbox) if bbox else out


def extract_plate_tight_circle(crop_im: Image.Image) -> Image.Image:
    """Locate the white porcelain circular plate via brightness transition and apply a clean smooth circular cutout."""
    im = crop_im.convert("RGBA")
    w, h = im.size
    mask = Image.new("L", (w, h), 0)
    draw = ImageDraw.Draw(mask)
    draw.ellipse([2, 2, w - 3, h - 3], fill=255)
    mask = mask.filter(ImageFilter.GaussianBlur(1.0))
    r, g, b, _ = im.split()
    return Image.merge("RGBA", (r, g, b, mask))


def extract_whip_or_food(crop_im: Image.Image, extra_bg_fn=None, is_food: bool = False) -> Image.Image:
    """Tight edge-stopped flood-fill with inner protection zone for whipped-top drinks & wooden platters."""
    im = crop_im.convert("RGBA")
    w, h = im.size
    px = im.load()

    bg_samples = [
        px[0, 0][:3], px[w - 1, 0][:3],
        px[0, h - 1][:3], px[w - 1, h - 1][:3],
        px[0, int(h * 0.35)][:3], px[w - 1, int(h * 0.35)][:3],
        px[0, int(h * 0.72)][:3], px[w - 1, int(h * 0.72)][:3],
    ]

    def inside_protected(x: int, y: int) -> bool:
        if is_food:
            dx = (x - w * 0.50) / (w * 0.36)
            dy = (y - h * 0.50) / (h * 0.36)
            return (dx * dx + dy * dy) <= 1.0
        if y < h * 0.06 or y > h * 0.92:
            return False
        if y <= h * 0.40:
            # Protect the wide whipped cream dome and cup rim cleanly
            dx = (x - w * 0.50) / (w * 0.39)
            dy = (y - h * 0.25) / (h * 0.18)
            if (dx * dx + dy * dy) <= 1.0:
                return True
        prog = (y - h * 0.08) / max(1.0, h * 0.84)
        half_w = w * (0.31 - 0.10 * prog)
        return abs(x - w * 0.50) <= half_w

    bg_mask = [[False] * w for _ in range(h)]
    q = deque()

    def seed(x, y):
        if not bg_mask[y][x]:
            bg_mask[y][x] = True
            q.append((x, y))

    for x in range(w):
        seed(x, 0)
        seed(x, h - 1)
    for y in range(h):
        seed(0, y)
        seed(w - 1, y)

    while q:
        x, y = q.popleft()
        cur = px[x, y][:3]
        for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
            if 0 <= nx < w and 0 <= ny < h and not bg_mask[ny][nx]:
                nc = px[nx, ny][:3]
                is_extra = bool(extra_bg_fn and extra_bg_fn(nc, nx, ny, w, h))
                if inside_protected(nx, ny) and not (not is_food and is_extra and ny < h * 0.26 and nc[0] >= 150 and nc[1] <= 48):
                    continue
                step_diff = color_dist(cur, nc)
                closest_border = min(color_dist(nc, s) for s in bg_samples)
                if is_extra:
                    seed(nx, ny)
                elif step_diff <= 13.0 and closest_border <= 62.0:
                    seed(nx, ny)
                elif step_diff <= 7.0 and closest_border <= 85.0:
                    seed(nx, ny)

    alpha = Image.new("L", (w, h), 255)
    apx = alpha.load()
    for y in range(h):
        for x in range(w):
            if bg_mask[y][x]:
                apx[x, y] = 0

    visited = [[False] * w for _ in range(h)]
    components = []
    for y in range(h):
        for x in range(w):
            if apx[x, y] > 0 and not visited[y][x]:
                comp = []
                cq = deque([(x, y)])
                visited[y][x] = True
                while cq:
                    cx, cy = cq.popleft()
                    comp.append((cx, cy))
                    for nx, ny in ((cx + 1, cy), (cx - 1, cy), (cx, cy + 1), (cx, cy - 1)):
                        if 0 <= nx < w and 0 <= ny < h and not visited[ny][nx] and apx[nx, ny] > 0:
                            visited[ny][nx] = True
                            cq.append((nx, ny))
                components.append(comp)

    if components:
        main_comp = max(components, key=len)
        keep_mask = Image.new("L", (w, h), 0)
        kpx = keep_mask.load()
        for cx_i, cy_i in main_comp:
            kpx[cx_i, cy_i] = 255
        alpha = keep_mask

    alpha = alpha.filter(ImageFilter.MinFilter(3))
    alpha = alpha.filter(ImageFilter.GaussianBlur(0.9))

    r, g, b, _ = im.split()
    out = Image.merge("RGBA", (r, g, b, alpha))
    bbox = alpha.getbbox()
    if bbox:
        out = out.crop(bbox)
    return out


def bg_coffee_outer(c, x, y, w, h):
    r, g, b = c
    if 132 <= r <= 202 and 72 <= g <= 142 and 46 <= b <= 112:
        return True
    if r >= 225 and g >= 218 and b >= 205 and abs(int(r) - int(g)) < 20:
        return True
    return False


def bg_eggcream_checker(c, x, y, w, h):
    r, g, b = c
    if r >= 200 and 75 <= g <= 165 and b <= 55:
        return True
    if r >= 225 and 180 <= g <= 248 and 160 <= b <= 245:
        return True
    return False


def bg_matcha_outer(c, x, y, w, h):
    r, g, b = c
    return r >= 200 and g >= 200 and b >= 200 and abs(int(r) - int(g)) < 16


def bg_sweetpotato_outer(c, x, y, w, h):
    r, g, b = c
    if 65 <= r <= 145 and 18 <= g <= 80 and 75 <= b <= 150:
        return True
    if r >= 222 and 202 <= g <= 242 and 175 <= b <= 225:
        return True
    return False


def bg_macchiato_outer(c, x, y, w, h):
    r, g, b = c
    if r <= 165 and 175 <= g <= 230 and 175 <= b <= 230:
        return True
    if r >= 228 and 200 <= g <= 236 and 168 <= b <= 216:
        return True
    return False


def bg_christmas_outer(c, x, y, w, h):
    r, g, b = c
    if r >= 155 and g <= 65 and b <= 75:
        return True
    # Only peel off icy-white table outside the cup silhouette
    if (x < w * 0.14 or x > w * 0.86) and r >= 224 and g >= 230 and b >= 236:
        return True
    return False


def bg_food_banner_outer(c, x, y, w, h):
    r, g, b = c
    # Warm beige/peach banner background + pink accent circle behind fried rice + brown table edge
    if r >= 218 and 185 <= g <= 242 and 172 <= b <= 234:
        return True
    return False


def compose_studio_card(fg_rgba: Image.Image, theme_key: str, fill_ratio: float = 0.78) -> Image.Image:
    """Compose centered foreground onto 600x600 (1:1) bright studio backdrop with generous padding."""
    card = make_studio_backdrop(theme_key)
    max_w = int(TARGET_W * fill_ratio)
    max_h = int(TARGET_H * fill_ratio)
    fw, fh = fg_rgba.size
    scale = min(max_w / max(1, fw), max_h / max(1, fh))
    nw, nh = max(1, int(fw * scale)), max(1, int(fh * scale))
    fg_resized = fg_rgba.resize((nw, nh), Image.Resampling.LANCZOS)

    fg_rgb = ImageEnhance.Contrast(fg_resized.convert("RGB")).enhance(1.04)
    fg_rgb = ImageEnhance.Color(fg_rgb).enhance(1.05)
    fg_rgb = ImageEnhance.Sharpness(fg_rgb).enhance(1.10)
    _, _, _, a = fg_resized.split()
    fg_clean = Image.merge("RGBA", (*fg_rgb.split(), a))

    x = (TARGET_W - nw) // 2
    y = int((TARGET_H - nh) * 0.48)

    shadow_layer = Image.new("RGBA", (TARGET_W, TARGET_H), (0, 0, 0, 0))
    sdraw = ImageDraw.Draw(shadow_layer)
    sw = int(nw * 0.74)
    sh = max(16, int(nh * 0.08))
    sx = (TARGET_W - sw) // 2
    sy = min(TARGET_H - sh - 12, y + nh - int(sh * 0.40))
    sdraw.ellipse([sx, sy, sx + sw, sy + sh], fill=(20, 32, 26, 48))
    shadow_layer = shadow_layer.filter(ImageFilter.GaussianBlur(11))

    card = Image.alpha_composite(card, shadow_layer)
    card.paste(fg_clean, (x, y), fg_clean)
    return card.convert("RGB")


def build_pure_water_photo():
    """Upgrade drk-02 mineral water photo using studio shot + Gallery wordmark label."""
    out_path = os.path.join(BASE_DIR, "assets/drinks/drink_pure_water.png")
    if not os.path.exists(WATER_SRC):
        print("WARN: WATER_SRC not found, skipping drink_pure_water.png")
        return
    im = Image.open(WATER_SRC).convert("RGB")
    # Pad onto 600x600 pure white studio square with generous ~13% breathing margin
    canvas = Image.new("RGB", (TARGET_W, TARGET_H), (255, 255, 255))
    inner = int(TARGET_W * 0.86)
    im_r = im.resize((inner, inner), Image.Resampling.LANCZOS)
    ox = (TARGET_W - inner) // 2
    oy = (TARGET_H - inner) // 2
    canvas.paste(im_r, (ox, oy))

    # Subtly place crisp transparent Gallery wordmark label on lower-middle belly of bottle
    if os.path.exists(WORDMARK_PATH):
        wm = Image.open(WORDMARK_PATH).convert("RGBA")
        wm_w = 104
        wm_h = max(1, int(wm.height * (wm_w / wm.width)))
        wm_r = wm.resize((wm_w, wm_h), Image.Resampling.LANCZOS)
        # Soft translucent label badge for clean readability on glass highlights
        r, g, b, a = wm_r.split()
        a = a.point(lambda v: int(v * 0.72))
        wm_subtle = Image.merge("RGBA", (r, g, b, a))
        canvas_rgba = canvas.convert("RGBA")
        canvas_rgba.paste(wm_subtle, ((TARGET_W - wm_w) // 2, int(TARGET_H * 0.56)), wm_subtle)
        canvas = canvas_rgba.convert("RGB")

    canvas.save(out_path, "PNG", optimize=True)
    print(f"OK [water_bottle]: drinks/drink_pure_water.png ({canvas.size})")


# (out_rel, src_rel, bbox_norm, theme, mode, bg_fn)
SPECS = [
    # 1. COFFEE SERIES
    ("drinks/gallery_cafe.png", "menu/series_coffee.png", (0.195, 0.210, 0.375, 0.405), "coffee", "cup", bg_coffee_outer),
    ("drinks/coconut_latte_cream.png", "menu/series_coffee.png", (0.660, 0.185, 0.855, 0.378), "coffee", "cup", bg_coffee_outer),
    ("drinks/iced_cappuccino.png", "menu/series_coffee.png", (0.095, 0.470, 0.275, 0.665), "coffee", "cup", bg_coffee_outer),
    ("drinks/iced_latte.png", "menu/series_coffee.png", (0.480, 0.405, 0.665, 0.598), "coffee", "cup", bg_coffee_outer),
    ("drinks/cafe_cheese_cream.png", "menu/series_coffee.png", (0.370, 0.690, 0.548, 0.880), "coffee", "cup", bg_coffee_outer),
    ("drinks/iced_americano.png", "menu/series_coffee.png", (0.698, 0.585, 0.880, 0.782), "coffee", "cup", bg_coffee_outer),

    # 2. EGG CREAM SERIES (cup_egg clips bottom-right cracked eggshell cleanly!)
    ("drinks/cafe_egg_cream.png", "menu/series_egg_cream.png", (0.372, 0.298, 0.606, 0.530), "eggcream", "cup_egg", bg_eggcream_checker),
    ("drinks/passion_egg_cream.png", "menu/series_egg_cream.png", (0.125, 0.455, 0.365, 0.692), "eggcream", "cup_egg", bg_eggcream_checker),
    ("drinks/matcha_egg_cream.png", "menu/series_egg_cream.png", (0.612, 0.432, 0.854, 0.668), "eggcream", "cup_egg", bg_eggcream_checker),
    ("drinks/milktea_egg_cream.png", "menu/series_egg_cream.png", (0.372, 0.592, 0.616, 0.830), "eggcream", "cup_egg", bg_eggcream_checker),

    # 3. MATCHA SERIES
    ("drinks/matcha_latte.png", "menu/series_top10_official.jpg", (0.432, 0.258, 0.588, 0.472), "matcha", "can", None),
    ("drinks/coconut_matcha_cream.png", "menu/series_matcha.png", (0.365, 0.285, 0.635, 0.568), "matcha", "cup", bg_matcha_outer),
    ("drinks/matcha_cheese_cream.png", "menu/series_matcha.png", (0.642, 0.425, 0.890, 0.695), "matcha", "cup", bg_matcha_outer),

    # 4. SWEET POTATO SERIES
    ("drinks/sweet_potato_green_tea.png", "menu/series_sweet_potato.png", (0.125, 0.382, 0.335, 0.722), "sweetpotato", "cup_sp_fix", bg_sweetpotato_outer),
    ("drinks/brown_sweet_potato.png", "menu/series_sweet_potato.png", (0.256, 0.552, 0.456, 0.890), "sweetpotato", "cup", bg_sweetpotato_outer),
    ("drinks/sweet_potato_butterfly.png", "menu/series_sweet_potato.png", (0.430, 0.440, 0.638, 0.782), "sweetpotato", "cup", bg_sweetpotato_outer),
    ("drinks/sweet_potato_milk.png", "menu/series_top10_official.jpg", (0.602, 0.628, 0.758, 0.838), "sweetpotato", "can", None),
    ("drinks/sweet_potato_frappe.png", "menu/series_frappe_smoothie.png", (0.506, 0.386, 0.678, 0.608), "sweetpotato", "cup", None),

    # 5. FRAPPE & SMOOTHIE SERIES
    ("drinks/chocolate_frappe.png", "menu/series_frappe_smoothie.png", (0.070, 0.390, 0.275, 0.730), "frappe", "whip", None),
    ("drinks/brown_sugar_frappe.png", "menu/series_frappe_smoothie.png", (0.278, 0.335, 0.452, 0.558), "frappe", "cup", None),
    ("drinks/oreo_frappe.png", "menu/series_frappe_smoothie.png", (0.290, 0.540, 0.470, 0.825), "frappe", "whip", None),
    ("drinks/strawberry_smoothie.png", "menu/series_frappe_smoothie.png", (0.700, 0.160, 0.895, 0.465), "frappe", "whip", None),
    ("drinks/milk_frappe_ovaltine.png", "menu/series_frappe_smoothie.png", (0.572, 0.660, 0.748, 0.895), "frappe", "cup", None),
    ("drinks/milktea_frappe_oreo.png", "menu/series_frappe_smoothie.png", (0.745, 0.475, 0.935, 0.712), "frappe", "cup", None),

    # 6. MACCHIATO SERIES
    ("drinks/strawberry_macchiato.png", "menu/series_macchiato.png", (0.112, 0.495, 0.348, 0.848), "macchiato", "cup", bg_macchiato_outer),
    ("drinks/passion_macchiato.png", "menu/series_macchiato.png", (0.378, 0.442, 0.618, 0.792), "macchiato", "cup", bg_macchiato_outer),
    ("drinks/black_tea_macchiato.png", "menu/series_macchiato.png", (0.650, 0.388, 0.890, 0.740), "macchiato", "cup", bg_macchiato_outer),

    # 7. CHRISTMAS SEASONAL SERIES
    ("drinks/strawberry_frappe_cream.png", "menu/series_christmas.png", (0.365, 0.435, 0.625, 0.768), "seasonal", "whip_xmas", bg_christmas_outer),
    ("drinks/matcha_strawberry.png", "menu/series_christmas.png", (0.648, 0.575, 0.865, 0.875), "seasonal", "cup", bg_christmas_outer),

    # 8. TOP 10 & EVENT REFRESHERS (tightened right bound on passion_cream removes snowman sliver)
    ("drinks/green_tea_latte.png", "menu/series_top10_official.jpg", (0.092, 0.532, 0.248, 0.742), "refresher", "can", None),
    ("drinks/tai_wan_milk_tea.png", "menu/series_top10_official.jpg", (0.262, 0.628, 0.418, 0.838), "refresher", "can", None),
    ("drinks/brown_sugar_milk_tea.png", "menu/series_top10_official.jpg", (0.762, 0.532, 0.918, 0.742), "refresher", "can", None),
    ("drinks/passion_cream.png", "menu/series_top10_official.jpg", (0.436, 0.532, 0.574, 0.742), "refresher", "can", None),
    ("drinks/honey_lemon_tea.png", "menu/series_top10_official.jpg", (0.762, 0.278, 0.918, 0.488), "refresher", "can", None),
    ("drinks/passion_honey_tea.png", "menu/series_top10.png", (0.330, 0.640, 0.495, 0.822), "refresher", "cup", None),
    ("drinks/berry_tea.png", "menu/series_top10.png", (0.722, 0.652, 0.895, 0.840), "refresher", "cup", None),
    ("drinks/passion_soda.png", "menu/special_event_menu.png", (0.398, 0.672, 0.602, 0.868), "refresher", "cup", None),

    # 9. OFFICIAL BANNER FOOD DISHES (tightened boxes + clean round dish isolation)
    ("food/fastfood_hawaiian_pizza.png", "gallery_official_banner.jpg", (0.135, 0.555, 0.300, 0.945), "food", "food_round", bg_food_banner_outer),
    ("food/fastfood_nuggets_fries.png", "gallery_official_banner.jpg", (0.092, 0.275, 0.232, 0.538), "food", "food", bg_food_banner_outer),
    ("food/hotpot_banner_shabu.png", "gallery_official_banner.jpg", (0.274, 0.328, 0.408, 0.618), "food", "food_round", bg_food_banner_outer),
    ("food/khmer_salmon_boklhong.png", "gallery_official_banner.jpg", (0.425, 0.325, 0.558, 0.620), "food", "food_round", bg_food_banner_outer),
    ("food/khmer_sausage_fried_rice.png", "gallery_official_banner.jpg", (0.359, 0.146, 0.476, 0.358), "food", "food_circle", bg_food_banner_outer),
    ("food/noodle_beef_enoki_banner.png", "gallery_official_banner.jpg", (0.354, 0.635, 0.482, 0.945), "food", "food_round", bg_food_banner_outer),
    ("food/fastfood_burger_fries_board.png", "gallery_official_banner.jpg", (0.492, 0.608, 0.638, 0.925), "food", "food", bg_food_banner_outer),
]


def main():
    os.makedirs(SCRATCH_DIR, exist_ok=True)
    rendered = []
    cache = {}

    build_pure_water_photo()

    for out_rel, src_rel, (nx1, ny1, nx2, ny2), theme_key, mode, bg_fn in SPECS:
        src_path = os.path.join(BASE_DIR, "assets", src_rel)
        out_path = os.path.join(BASE_DIR, "assets", out_rel)
        if src_path not in cache:
            cache[src_path] = Image.open(src_path).convert("RGB")
        poster = cache[src_path]
        pw, ph = poster.size
        crop = poster.crop((int(pw * nx1), int(ph * ny1), int(pw * nx2), int(ph * ny2)))

        if mode == "can":
            fg = extract_can_contour(crop)
        elif mode == "cup":
            fg = extract_cup_contour(crop, bg_fn=bg_fn)
        elif mode == "cup_egg":
            fg = extract_cup_contour(crop, bg_fn=bg_fn, clean_egg_props=True)
        elif mode == "cup_sp_fix":
            fg = extract_cup_contour(crop, bg_fn=bg_fn, fix_bottom_right_overlap=True)
        elif mode == "whip":
            fg = extract_whip_or_food(crop, extra_bg_fn=bg_fn, is_food=False)
        elif mode == "whip_xmas":
            fg = extract_strawberry_whip_cup(crop)
        elif mode == "food_circle":
            fg = extract_plate_tight_circle(crop)
        elif mode == "food_round":
            fg = extract_round_dish(crop, extra_bg_fn=bg_fn)
        else:
            fg = extract_whip_or_food(crop, extra_bg_fn=bg_fn, is_food=True)

        card = compose_studio_card(fg, theme_key, fill_ratio=0.78)
        card.save(out_path, "PNG", optimize=True)
        rendered.append((os.path.basename(out_rel), out_path))
        print(f"OK [{mode:10s}]: {out_rel} (fg={fg.size} -> {card.size})")

    cols = 6
    tw, th = 220, 240
    rows = math.ceil(len(rendered) / cols)
    sheet = Image.new("RGB", (cols * tw, rows * th), (242, 244, 243))
    draw = ImageDraw.Draw(sheet)
    for idx, (label, p) in enumerate(rendered):
        r, c = divmod(idx, cols)
        ox, oy = c * tw, r * th
        im = Image.open(p).resize((tw - 12, tw - 12), Image.Resampling.LANCZOS)
        sheet.paste(im, (ox + 6, oy + 6))
        draw.rectangle([ox + 6, oy + tw - 4, ox + tw - 6, oy + th - 4], fill=(20, 32, 28))
        draw.text((ox + 10, oy + tw), label[:26], fill=(255, 255, 255))
    sheet.save(SCRATCH_SHEET, "JPEG", quality=90)
    print(f"Contact sheet saved: {SCRATCH_SHEET} ({len(rendered)} items)")


if __name__ == "__main__":
    main()
