import os
import math
from PIL import Image, ImageFilter

BASE_DIR = "/Users/seangly/.gemini/antigravity-ide/coffee-shop-pos"
MENU_DIR = os.path.join(BASE_DIR, "assets/menu")
DRINKS_DIR = os.path.join(BASE_DIR, "assets/drinks")
os.makedirs(DRINKS_DIR, exist_ok=True)

# -------------------------------------------------------------
# Background Discriminators for Each Poster Series
# -------------------------------------------------------------
def bg_coffee(c, x, y, w, h):
    r, g, b = c[:3]
    # Warm coffee poster brown
    if 135 <= r <= 205 and 75 <= g <= 140 and 50 <= b <= 110:
        return True
    # Cream / light beige background at top
    if r >= 200 and g >= 190 and b >= 165 and abs(int(r) - int(g)) < 30:
        return True
    # Pure white / light gray
    if r >= 235 and g >= 235 and b >= 235:
        return True
    # Dark shadow beneath cup or table
    if r < 90 and g < 60 and b < 50:
        return True
    return False

def bg_eggcream(c, x, y, w, h):
    r, g, b = c[:3]
    # Orange checkerboard
    if r >= 190 and 85 <= g <= 180 and b <= 65:
        return True
    # Light peach checkerboard
    if r >= 220 and 175 <= g <= 248 and 160 <= b <= 245:
        return True
    # Cream / white background
    if r >= 235 and g >= 230 and b >= 225:
        return True
    # Egg shell or prop near bottom corner
    if y > h * 0.78 and (x < w * 0.18 or x > w * 0.80) and (r >= 220 or r <= 100):
        return True
    # Table dark shadow
    if r < 80 and g < 70 and b < 60:
        return True
    return False

def bg_matcha(c, x, y, w, h):
    r, g, b = c[:3]
    # Soft light gray/white background
    if r >= 195 and g >= 195 and b >= 190 and abs(int(r) - int(g)) < 15 and abs(int(r) - int(b)) < 15:
        return True
    if r >= 235 and g >= 235 and b >= 235:
        return True
    if r < 80 and g < 80 and b < 80:
        return True
    return False

def bg_sweetpotato(c, x, y, w, h):
    r, g, b = c[:3]
    # Deep purple table
    if 50 <= r <= 140 and 20 <= g <= 85 and 50 <= b <= 145 and b >= g:
        return True
    # Peach / cream background
    if r >= 215 and 180 <= g <= 240 and 160 <= b <= 225:
        return True
    if r >= 235 and g >= 235 and b >= 235:
        return True
    if r < 80 and g < 60 and b < 80:
        return True
    return False

def bg_frappe(c, x, y, w, h):
    r, g, b = c[:3]
    # Coral orange table
    if r >= 215 and 80 <= g <= 165 and 75 <= b <= 150:
        return True
    # Pure white / light background
    if r >= 235 and g >= 235 and b >= 235:
        return True
    # Red divider line in poster
    if r >= 180 and g <= 70 and b <= 70:
        return True
    if r < 100 and g < 75 and b < 75:
        return True
    return False

def bg_macchiato(c, x, y, w, h):
    r, g, b = c[:3]
    # Green / cyan / turquoise table
    if r <= 165 and 150 <= g <= 235 and 60 <= b <= 220:
        return True
    # Peach lower table
    if r >= 235 and g >= 210 and b >= 180:
        return True
    # White upper background
    if r >= 235 and g >= 235 and b >= 230:
        return True
    if r < 80 and g < 80 and b < 80:
        return True
    return False

def bg_christmas(c, x, y, w, h):
    r, g, b = c[:3]
    # Crimson holiday red
    if r >= 155 and g <= 65 and b <= 75:
        return True
    # Light snow blue / white
    if r >= 190 and g >= 205 and b >= 220:
        return True
    # Pure white snow
    if r >= 235 and g >= 235 and b >= 235:
        return True
    # Santa / decoration prop near corners
    if y > h * 0.75 and (x < w * 0.22 or x > w * 0.78) and (r >= 210 or r <= 80):
        return True
    if r < 80 and g < 80 and b < 80:
        return True
    return False

def bg_top10(c, x, y, w, h):
    r, g, b = c[:3]
    # Terracotta orange gradient
    if 165 <= r <= 245 and 95 <= g <= 180 and 50 <= b <= 135:
        return True
    # Cream / light peach upper
    if r >= 210 and g >= 190 and b >= 175:
        return True
    if r >= 235 and g >= 235 and b >= 235:
        return True
    if r < 90 and g < 80 and b < 70:
        return True
    return False

def bg_event(c, x, y, w, h):
    r, g, b = c[:3]
    # Pink / rose wedding background
    if r >= 210 and 105 <= g <= 195 and 120 <= b <= 215:
        return True
    if r >= 235 and g >= 235 and b >= 235:
        return True
    if r < 90 and g < 80 and b < 80:
        return True
    return False

# -------------------------------------------------------------
# Precision Cutout Generator
# -------------------------------------------------------------
def make_cutout(im, is_bg_func, trim_bottom_pct=0.03):
    im = im.convert('RGBA')
    w, h = im.size
    pixels = im.load()
    mask = Image.new('L', (w, h), 0)
    mask_px = mask.load()
    
    # 1. Row-by-row horizontal scan from outer edges inward
    for y in range(h):
        # Discard extreme bottom table shadow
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
            # Enforce cup taper geometry at bottom 18% so table shadows don't flare out
            if y > h * 0.82:
                center_x = w // 2
                max_half_w = int(w * 0.38)
                left_x = max(left_x, center_x - max_half_w)
                right_x = min(right_x, center_x + max_half_w)
                
            for x in range(left_x, right_x + 1):
                mask_px[x, y] = 255

    # 2. Strip background color fringe using 3x3 MinFilter erosion
    mask = mask.filter(ImageFilter.MinFilter(3))
    
    # 3. Apply soft 1px Gaussian blur for smooth anti-aliased alpha boundary
    mask = mask.filter(ImageFilter.GaussianBlur(1.0))
    
    r, g, b, _ = im.split()
    return Image.merge('RGBA', (r, g, b, mask))

# -------------------------------------------------------------
# Complete Menu Definitions & Bounding Boxes
# -------------------------------------------------------------
MENU_ITEMS = [
    # 1. COFFEE SERIES
    ("gallery_cafe.png", "series_coffee.png", (165, 195, 385, 420), bg_coffee),
    ("coconut_latte_cream.png", "series_coffee.png", (480, 175, 645, 390), bg_coffee),
    ("iced_cappuccino.png", "series_coffee.png", (85, 465, 295, 680), bg_coffee),
    ("iced_latte.png", "series_coffee.png", (465, 400, 675, 620), bg_coffee),
    ("cafe_cheese_cream.png", "series_coffee.png", (360, 670, 560, 890), bg_coffee),
    ("iced_americano.png", "series_coffee.png", (495, 575, 715, 800), bg_coffee),

    # 2. EGG CREAM SERIES
    ("cafe_egg_cream.png", "series_egg_cream.png", (270, 280, 480, 535), bg_eggcream),
    ("passion_egg_cream.png", "series_egg_cream.png", (95, 440, 310, 690), bg_eggcream),
    ("matcha_egg_cream.png", "series_egg_cream.png", (445, 410, 665, 670), bg_eggcream),
    ("milktea_egg_cream.png", "series_egg_cream.png", (275, 570, 485, 835), bg_eggcream),

    # 3. MATCHA SERIES
    ("matcha_latte.png", "series_matcha.png", (105, 360, 385, 685), bg_matcha),
    ("coconut_matcha_cream.png", "series_matcha.png", (355, 275, 625, 580), bg_matcha),
    ("matcha_cheese_cream.png", "series_matcha.png", (460, 420, 710, 725), bg_matcha),

    # 4. SWEET POTATO SERIES
    ("sweet_potato_green_tea.png", "series_sweet_potato.png", (115, 370, 355, 735), bg_sweetpotato),
    ("brown_sweet_potato.png", "series_sweet_potato.png", (245, 535, 480, 900), bg_sweetpotato),
    ("sweet_potato_butterfly.png", "series_sweet_potato.png", (415, 425, 655, 790), bg_sweetpotato),
    ("sweet_potato_milk.png", "series_sweet_potato.png", (625, 535, 835, 830), bg_sweetpotato),
    ("sweet_potato_frappe.png", "series_sweet_potato.png", (700, 370, 915, 665), bg_sweetpotato),

    # 5. FRAPPE & SMOOTHIE SERIES
    ("chocolate_frappe.png", "series_frappe_smoothie.jpg", (75, 400, 275, 720), bg_frappe),
    ("brown_sugar_frappe.png", "series_frappe_smoothie.jpg", (270, 330, 460, 560), bg_frappe),
    ("strawberry_smoothie.png", "series_frappe_smoothie.jpg", (700, 160, 900, 465), bg_frappe),
    ("sweet_potato_frappe_cream.png", "series_frappe_smoothie.jpg", (495, 380, 690, 620), bg_frappe),
    ("oreo_frappe.png", "series_frappe_smoothie.jpg", (295, 550, 480, 815), bg_frappe),
    ("milk_frappe_ovaltine.png", "series_frappe_smoothie.jpg", (565, 660, 765, 900), bg_frappe),
    ("milktea_frappe_oreo.png", "series_frappe_smoothie.jpg", (735, 470, 940, 705), bg_frappe),

    # 6. MACCHIATO SERIES
    ("strawberry_macchiato.png", "series_macchiato.png", (105, 480, 360, 860), bg_macchiato),
    ("passion_macchiato.png", "series_macchiato.png", (365, 425, 630, 795), bg_macchiato),
    ("black_tea_macchiato.png", "series_macchiato.png", (635, 375, 895, 740), bg_macchiato),

    # 7. CHRISTMAS CELEBRATION DRINKS
    ("matcha_strawberry.png", "series_christmas.jpg", (640, 570, 910, 875), bg_christmas),
    ("strawberry_frappe_cream.png", "series_christmas.jpg", (385, 425, 640, 765), bg_christmas),
    ("matcha_latte_xmas.png", "series_christmas.jpg", (110, 555, 375, 840), bg_christmas),
    ("strawberry_macchiato_xmas.png", "series_christmas.jpg", (150, 320, 430, 600), bg_christmas),

    # 8. TOP 10 POPULAR
    ("green_tea_latte.png", "series_top10.png", (510, 330, 695, 520), bg_top10),
    ("tai_wan_milk_tea.png", "series_top10.png", (110, 490, 295, 680), bg_top10),
    ("brown_sugar_milk_tea.png", "series_top10.png", (535, 495, 715, 695), bg_top10),
    ("passion_honey_tea.png", "series_top10.png", (325, 630, 505, 825), bg_top10),
    ("passion_cream.png", "series_top10.png", (515, 755, 690, 950), bg_top10),
    ("berry_tea.png", "series_top10.png", (520, 650, 715, 845), bg_top10),

    # 9. SPECIAL EVENT REFRESHERS
    ("honey_lemon_tea.png", "special_event_menu.png", (145, 675, 360, 880), bg_event),
    ("passion_soda.png", "special_event_menu.png", (390, 675, 605, 880), bg_event),
    ("green_tea_milk.png", "special_event_menu.png", (470, 675, 680, 880), bg_event),
]

print(f"Starting master cutout extraction for {len(MENU_ITEMS)} drinks...")

for out_name, src_name, bbox, bg_func in MENU_ITEMS:
    src_path = os.path.join(MENU_DIR, src_name)
    out_path = os.path.join(DRINKS_DIR, out_name)
    
    with Image.open(src_path) as poster_im:
        pw, ph = poster_im.size
        # Clamp bbox
        x1 = max(0, min(bbox[0], pw - 1))
        y1 = max(0, min(bbox[1], ph - 1))
        x2 = max(x1 + 10, min(bbox[2], pw))
        y2 = max(y1 + 10, min(bbox[3], ph))
        
        crop_im = poster_im.crop((x1, y1, x2, y2))
        clean_cutout = make_cutout(crop_im, bg_func)
        clean_cutout.save(out_path, "PNG")
        
        # Clean up any legacy .jpg file with the same base name
        legacy_jpg = out_path.replace(".png", ".jpg")
        if os.path.exists(legacy_jpg) and legacy_jpg != out_path:
            os.remove(legacy_jpg)
            
        print(f"✓ Created {out_name} ({clean_cutout.size[0]}x{clean_cutout.size[1]})")

print("\nAll drinks extracted with pristine transparent backgrounds!")
