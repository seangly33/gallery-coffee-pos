import os
import math
# pyrefly: ignore [missing-import]
from PIL import Image, ImageFilter

BASE_DIR = "/Users/seangly/.gemini/antigravity-ide/coffee-shop-pos"
MENU_DIR = os.path.join(BASE_DIR, "assets/menu")
DRINKS_DIR = os.path.join(BASE_DIR, "assets/drinks")
os.makedirs(DRINKS_DIR, exist_ok=True)

def bg_coffee(c, x, y, w, h):
    r, g, b = c[:3]
    # Brown background
    if 130 <= r <= 205 and 70 <= g <= 145 and 45 <= b <= 115:
        return True
    # Cream / light beige upper background
    if r >= 200 and g >= 190 and b >= 165 and abs(int(r) - int(g)) < 30:
        return True
    # Pure white / light gray
    if r >= 235 and g >= 235 and b >= 235:
        return True
    # Shadow under base or table
    if r < 90 and g < 60 and b < 50:
        return True
    return False

def bg_eggcream(c, x, y, w, h):
    r, g, b = c[:3]
    # Orange checkerboard: strictly reddish-orange, not yellow
    if r >= 200 and 80 <= g <= 160 and b <= 50:
        return True
    # Peach checkerboard: strictly light peach
    if r >= 230 and 175 <= g <= 248 and 160 <= b <= 245:
        return True
    # Cream / white background at top
    if r >= 245 and g >= 235 and b >= 230:
        return True
    # Egg shell or prop near bottom edge
    if y > h * 0.70 and (x < w * 0.18 or x > w * 0.72) and (r >= 200 or r <= 110):
        return True
    # Table dark shadow
    if r < 75 and g < 65 and b < 55:
        return True
    return False

def bg_matcha(c, x, y, w, h):
    r, g, b = c[:3]
    if r >= 190 and g >= 190 and b >= 185 and abs(int(r) - int(g)) < 18 and abs(int(r) - int(b)) < 18:
        return True
    if r >= 235 and g >= 235 and b >= 235:
        return True
    if r < 80 and g < 80 and b < 80:
        return True
    return False

def bg_sweetpotato(c, x, y, w, h):
    r, g, b = c[:3]
    # Purple table at bottom
    if 45 <= r <= 145 and 15 <= g <= 90 and 45 <= b <= 150 and b >= (g - 10):
        return True
    # Peach / cream background
    if r >= 210 and 175 <= g <= 240 and 155 <= b <= 225:
        return True
    if r >= 235 and g >= 235 and b >= 235:
        return True
    if r < 80 and g < 60 and b < 80:
        return True
    return False

def bg_frappe(c, x, y, w, h):
    r, g, b = c[:3]
    # Coral orange table
    if r >= 210 and 70 <= g <= 170 and 65 <= b <= 155:
        return True
    # White background
    if r >= 235 and g >= 235 and b >= 235:
        return True
    # Red divider line in poster
    if r >= 170 and g <= 75 and b <= 75:
        return True
    if r < 100 and g < 75 and b < 75:
        return True
    return False

def bg_macchiato(c, x, y, w, h):
    r, g, b = c[:3]
    # Green / turquoise table
    if r <= 170 and 145 <= g <= 235 and 55 <= b <= 225:
        return True
    # Peach lower table
    if r >= 230 and g >= 205 and b >= 175:
        return True
    # White background
    if r >= 235 and g >= 235 and b >= 230:
        return True
    if r < 80 and g < 80 and b < 80:
        return True
    return False

def bg_christmas(c, x, y, w, h):
    r, g, b = c[:3]
    # Holiday crimson red
    if r >= 150 and g <= 70 and b <= 80:
        return True
    # Light snow blue / white
    if r >= 185 and g >= 200 and b >= 215:
        return True
    # White snow
    if r >= 235 and g >= 235 and b >= 235:
        return True
    # Santa / decoration prop near corners
    if y > h * 0.76 and (x < w * 0.20 or x > w * 0.80) and (r >= 205 or r <= 80):
        return True
    if r < 80 and g < 80 and b < 80:
        return True
    return False

def bg_top10(c, x, y, w, h):
    r, g, b = c[:3]
    # Terracotta orange gradient
    if 160 <= r <= 245 and 90 <= g <= 180 and 45 <= b <= 135:
        return True
    # Cream / light peach upper
    if r >= 205 and g >= 185 and b >= 170:
        return True
    if r >= 235 and g >= 235 and b >= 235:
        return True
    if r < 90 and g < 80 and b < 70:
        return True
    return False

def bg_event(c, x, y, w, h):
    r, g, b = c[:3]
    # Pink / rose wedding background
    if r >= 205 and 100 <= g <= 195 and 115 <= b <= 215:
        return True
    if r >= 235 and g >= 235 and b >= 235:
        return True
    if r < 90 and g < 80 and b < 80:
        return True
    return False

def make_clean_cutout(im, is_bg_func, trim_bottom_pct=0.03):
    im = im.convert('RGBA')
    w, h = im.size
    pixels = im.load()
    mask = Image.new('L', (w, h), 0)
    mask_px = mask.load()
    
    # 1. Row-by-row horizontal scan
    for y in range(h):
        if y > h * (1.0 - trim_bottom_pct):
            continue
            
        left_x = None
        for x in range(w):
            if not is_bg_func(pixels[x, y], x, y, w, h):
                left_x = x
                break
                
        right_x = None
        for x in range(w - 1, -1, -1):
            if not is_bg_func(pixels[x, y], x, y, w, h):
                right_x = x
                break
                
        if left_x is not None and right_x is not None and (right_x - left_x) > 15:
            # Enforce cup taper at base so table shadow and adjacent props don't spread
            if y > h * 0.70:
                center_x = int(w * 0.48)
                max_half_w = int(w * 0.30 + (h - y) / h * w * 0.12)
                left_x = max(left_x, center_x - max_half_w)
                right_x = min(right_x, center_x + max_half_w)
                
            for x in range(left_x, right_x + 1):
                mask_px[x, y] = 255

    # 2. Erode 3x3 to eliminate background color bleed on outer edge
    mask = mask.filter(ImageFilter.MinFilter(3))
    
    # 3. Apply soft 1px Gaussian blur for smooth anti-aliased edge
    mask = mask.filter(ImageFilter.GaussianBlur(1.0))
    
    r, g, b, _ = im.split()
    return Image.merge('RGBA', (r, g, b, mask))

# Exact bounding boxes measured directly against poster coordinates
CUTOUT_SPECS = [
    # 1. COFFEE SERIES (series_coffee.png: 724 x 1024)
    ("gallery_cafe.png", "series_coffee.png", (195, 205, 375, 410), bg_coffee),
    ("coconut_latte_cream.png", "series_coffee.png", (490, 185, 650, 385), bg_coffee),
    ("iced_cappuccino.png", "series_coffee.png", (95, 470, 275, 670), bg_coffee),
    ("iced_latte.png", "series_coffee.png", (475, 410, 655, 605), bg_coffee),
    ("cafe_cheese_cream.png", "series_coffee.png", (370, 685, 550, 875), bg_coffee),
    ("iced_americano.png", "series_coffee.png", (510, 580, 715, 785), bg_coffee),

    # 2. EGG CREAM SERIES (series_egg_cream.png: 758 x 1024)
    ("cafe_egg_cream.png", "series_egg_cream.png", (270, 280, 455, 535), bg_eggcream),
    ("passion_egg_cream.png", "series_egg_cream.png", (125, 440, 370, 675), bg_eggcream),
    ("matcha_egg_cream.png", "series_egg_cream.png", (510, 425, 735, 665), bg_eggcream),
    ("milktea_egg_cream.png", "series_egg_cream.png", (370, 570, 615, 825), bg_eggcream),

    # 3. MATCHA SERIES (series_matcha.png: 724 x 1024)
    ("matcha_latte.png", "series_matcha.png", (115, 380, 365, 665), bg_matcha),
    ("coconut_matcha_cream.png", "series_matcha.png", (365, 290, 640, 595), bg_matcha),
    ("matcha_cheese_cream.png", "series_matcha.png", (530, 420, 720, 700), bg_matcha),

    # 4. SWEET POTATO SERIES (series_sweet_potato.png: 1024 x 1024)
    ("sweet_potato_green_tea.png", "series_sweet_potato.png", (125, 390, 340, 735), bg_sweetpotato),
    ("brown_sweet_potato.png", "series_sweet_potato.png", (255, 560, 470, 905), bg_sweetpotato),
    ("sweet_potato_butterfly.png", "series_sweet_potato.png", (425, 445, 640, 790), bg_sweetpotato),
    ("sweet_potato_milk.png", "series_sweet_potato.png", (635, 560, 830, 835), bg_sweetpotato),
    ("sweet_potato_frappe.png", "series_sweet_potato.png", (710, 390, 900, 660), bg_sweetpotato),

    # 5. FRAPPE & SMOOTHIE SERIES (series_frappe_smoothie.jpg: 1024 x 1024)
    ("chocolate_frappe.png", "series_frappe_smoothie.jpg", (85, 405, 265, 725), bg_frappe),
    ("brown_sugar_frappe.png", "series_frappe_smoothie.jpg", (280, 340, 450, 560), bg_frappe),
    ("strawberry_smoothie.png", "series_frappe_smoothie.jpg", (710, 165, 890, 465), bg_frappe),
    ("sweet_potato_frappe_cream.png", "series_frappe_smoothie.jpg", (505, 395, 675, 615), bg_frappe),
    ("oreo_frappe.png", "series_frappe_smoothie.jpg", (300, 560, 465, 825), bg_frappe),
    ("milk_frappe_ovaltine.png", "series_frappe_smoothie.jpg", (575, 670, 755, 905), bg_frappe),
    ("milktea_frappe_oreo.png", "series_frappe_smoothie.jpg", (745, 480, 930, 715), bg_frappe),

    # 6. MACCHIATO SERIES (series_macchiato.png: 1024 x 1024)
    ("strawberry_macchiato.png", "series_macchiato.png", (110, 490, 355, 850), bg_macchiato),
    ("passion_macchiato.png", "series_macchiato.png", (380, 440, 620, 795), bg_macchiato),
    ("black_tea_macchiato.png", "series_macchiato.png", (645, 385, 895, 740), bg_macchiato),

    # 7. CHRISTMAS CELEBRATION DRINKS (series_christmas.jpg: 768 x 1024)
    ("strawberry_macchiato_xmas.png", "series_christmas.jpg", (150, 320, 370, 600), bg_christmas),
    ("strawberry_frappe_cream.png", "series_christmas.jpg", (295, 430, 485, 765), bg_christmas),
    ("matcha_latte_xmas.png", "series_christmas.jpg", (110, 555, 330, 835), bg_christmas),
    ("matcha_strawberry.png", "series_christmas.jpg", (500, 570, 660, 870), bg_christmas),

    # 8. TOP 10 POPULAR (series_top10.png: 724 x 1024)
    ("green_tea_latte.png", "series_top10.png", (520, 335, 705, 520), bg_top10),
    ("tai_wan_milk_tea.png", "series_top10.png", (110, 490, 290, 675), bg_top10),
    ("brown_sugar_milk_tea.png", "series_top10.png", (535, 495, 715, 690), bg_top10),
    ("passion_honey_tea.png", "series_top10.png", (320, 635, 500, 825), bg_top10),
    ("passion_cream.png", "series_top10.png", (515, 760, 690, 950), bg_top10),
    ("berry_tea.png", "series_top10.png", (520, 650, 715, 845), bg_top10),

    # 9. SPECIAL EVENT REFRESHERS (special_event_menu.png: 724 x 1024)
    ("honey_lemon_tea.png", "special_event_menu.png", (145, 680, 350, 875), bg_event),
    ("passion_soda.png", "special_event_menu.png", (395, 680, 600, 875), bg_event),
    ("green_tea_milk.png", "special_event_menu.png", (470, 680, 680, 875), bg_event),
]

print(f"Processing all {len(CUTOUT_SPECS)} drink cutouts...")

for out_name, src_name, bbox, bg_func in CUTOUT_SPECS:
    src_path = os.path.join(MENU_DIR, src_name)
    out_path = os.path.join(DRINKS_DIR, out_name)
    
    with Image.open(src_path) as poster_im:
        pw, ph = poster_im.size
        x1 = max(0, min(bbox[0], pw - 1))
        y1 = max(0, min(bbox[1], ph - 1))
        x2 = max(x1 + 10, min(bbox[2], pw))
        y2 = max(y1 + 10, min(bbox[3], ph))
        
        crop_im = poster_im.crop((x1, y1, x2, y2))
        clean_im = make_clean_cutout(crop_im, bg_func)
        clean_im.save(out_path, "PNG")
        
        # Remove legacy .jpg file if present
        legacy_jpg = out_path.replace(".png", ".jpg")
        if os.path.exists(legacy_jpg) and legacy_jpg != out_path:
            os.remove(legacy_jpg)
            
        print(f"✓ Created {out_name} ({clean_im.size[0]}x{clean_im.size[1]})")

print("\nDone! All drink cutouts generated with transparent backgrounds.")
