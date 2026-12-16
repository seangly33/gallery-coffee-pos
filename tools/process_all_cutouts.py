import os
import math
from PIL import Image, ImageFilter

BASE_DIR = "/Users/seangly/.gemini/antigravity-ide/coffee-shop-pos"
DRINKS_DIR = os.path.join(BASE_DIR, "assets/drinks")

def is_bg_pixel(c, bg_type, border_samples, x, y, w, h):
    r, g, b = c[:3]
    
    # 1. Check distance to border samples
    for s in border_samples:
        d = math.sqrt((r - s[0])**2 + (g - s[1])**2 + (b - s[2])**2)
        if d < 36:
            return True
            
    # 2. Specific poster background color signatures
    if bg_type == "coffee":
        # Warm coffee poster brown: (160..185, 95..120, 65..90)
        if 140 <= r <= 190 and 85 <= g <= 125 and 60 <= b <= 95:
            return True
        # Light cream background at top: (225..245, 215..235, 195..220)
        if r >= 215 and g >= 205 and b >= 185 and abs(r - g) < 25:
            return True

    elif bg_type == "eggcream":
        # Vibrant orange checker:
        if r >= 200 and 90 <= g <= 175 and b <= 65:
            return True
        # Light peach checker:
        if r >= 235 and 200 <= g <= 248 and 185 <= b <= 245:
            return True

    elif bg_type == "sweetpotato":
        # Deep purple table:
        if 50 <= r <= 120 and 15 <= g <= 60 and 55 <= b <= 120:
            return True
        # Warm beige / peach background:
        if r >= 220 and 195 <= g <= 235 and 170 <= b <= 215:
            return True

    elif bg_type == "frappe":
        # Coral orange background:
        if r >= 215 and 60 <= g <= 140 and 40 <= b <= 100:
            return True
        # Pure white/cream background:
        if r >= 240 and g >= 240 and b >= 240:
            return True

    elif bg_type == "macchiato":
        # Cyan / turquoise table:
        if r <= 120 and 160 <= g <= 235 and 180 <= b <= 245:
            return True
        # Cream / white background:
        if r >= 235 and g >= 230 and b >= 220:
            return True

    elif bg_type == "christmas":
        # Holiday bright crimson red:
        if r >= 165 and g <= 65 and b <= 75:
            return True
        # Soft snow blue-white:
        if r >= 220 and g >= 230 and b >= 240:
            return True

    elif bg_type == "top10":
        # Terracotta orange gradient:
        if 180 <= r <= 240 and 110 <= g <= 175 and 70 <= b <= 130:
            return True
        # Light peach upper background:
        if r >= 235 and 210 <= g <= 245 and 195 <= b <= 235:
            return True

    elif bg_type == "event":
        # Pink wedding background:
        if r >= 220 and 120 <= g <= 190 and 140 <= b <= 210:
            return True
        # White background:
        if r >= 240 and g >= 240 and b >= 240:
            return True

    # 3. Clear bottom table cast shadows (dark blurry oval beneath base)
    if y > h * 0.88 and (x < w * 0.22 or x > w * 0.78):
        if r < 100 and g < 90 and b < 80:
            return True

    return False

def remove_background(img_path, bg_type, out_path):
    im = Image.open(img_path).convert('RGBA')
    w, h = im.size
    pixels = im.load()
    
    # Collect border samples
    border_samples = []
    for x in range(w):
        border_samples.append(pixels[x, 0][:3])
        border_samples.append(pixels[x, 1][:3])
        border_samples.append(pixels[x, h-1][:3])
    for y in range(h):
        border_samples.append(pixels[0, y][:3])
        border_samples.append(pixels[1, y][:3])
        border_samples.append(pixels[w-1, y][:3])
        border_samples.append(pixels[w-2, y][:3])
        
    mask = Image.new('L', (w, h), 255)
    mask_px = mask.load()
    
    # Horizontal left-to-right scan
    for y in range(h):
        for x in range(w):
            c = pixels[x, y][:3]
            if is_bg_pixel(c, bg_type, border_samples, x, y, w, h):
                mask_px[x, y] = 0
            else:
                break
                
    # Horizontal right-to-left scan
    for y in range(h):
        for x in range(w-1, -1, -1):
            c = pixels[x, y][:3]
            if is_bg_pixel(c, bg_type, border_samples, x, y, w, h):
                mask_px[x, y] = 0
            else:
                break
                
    # Vertical top-to-bottom scan
    for x in range(w):
        for y in range(h):
            c = pixels[x, y][:3]
            if is_bg_pixel(c, bg_type, border_samples, x, y, w, h):
                mask_px[x, y] = 0
            else:
                break
                
    # Vertical bottom-to-top scan (removes table shadow underneath)
    for x in range(w):
        for y in range(h-1, -1, -1):
            c = pixels[x, y][:3]
            if is_bg_pixel(c, bg_type, border_samples, x, y, w, h) or (y > h * 0.94):
                mask_px[x, y] = 0
            else:
                break
                
    # Erode mask slightly (MinFilter 3x3) to remove anti-aliased background fringe
    mask = mask.filter(ImageFilter.MinFilter(3))
    # Soft feathering (GaussianBlur 1.0)
    mask = mask.filter(ImageFilter.GaussianBlur(1.0))
    
    r, g, b, _ = im.split()
    clean_im = Image.merge('RGBA', (r, g, b, mask))
    clean_im.save(out_path, 'PNG')
    print(f"Successfully processed: {os.path.basename(out_path)}")

# Drink configurations with background types
DRINK_CONFIGS = {
    # Coffee Series
    "gallery_cafe.png": "coffee",
    "coconut_latte_cream.png": "coffee",
    "iced_cappuccino.png": "coffee",
    "iced_latte.png": "coffee",
    "cafe_cheese_cream.png": "coffee",
    "iced_americano.png": "coffee",
    
    # Egg Cream Series
    "cafe_egg_cream.png": "eggcream",
    "passion_egg_cream.png": "eggcream",
    "matcha_egg_cream.png": "eggcream",
    "milktea_egg_cream.png": "eggcream",
    
    # Matcha Series
    "matcha_latte.png": "macchiato", # clean white/gray
    "coconut_matcha_cream.png": "macchiato",
    "matcha_cheese_cream.png": "macchiato",
    
    # Sweet Potato Series
    "sweet_potato_green_tea.png": "sweetpotato",
    "sweet_potato_butterfly.png": "sweetpotato",
    "sweet_potato_milk.png": "top10",
    "brown_sweet_potato.png": "sweetpotato",
    "sweet_potato_frappe.png": "frappe",
    
    # Frappe & Smoothie Series
    "chocolate_frappe.png": "frappe",
    "brown_sugar_frappe.png": "frappe",
    "strawberry_smoothie.png": "frappe",
    "oreo_frappe.png": "frappe",
    "milk_frappe_ovaltine.png": "frappe",
    "milktea_frappe_oreo.png": "frappe",
    "sweet_potato_frappe_cream.png": "frappe",
    
    # Macchiato Series
    "strawberry_macchiato.png": "macchiato",
    "passion_macchiato.png": "macchiato",
    "black_tea_macchiato.png": "macchiato",
    
    # Christmas Special
    "matcha_strawberry.png": "christmas",
    "strawberry_frappe_cream.png": "christmas",
    
    # Top 10 & Event Refreshers
    "green_tea_latte.png": "top10",
    "tai_wan_milk_tea.png": "top10",
    "brown_sugar_milk_tea.png": "top10",
    "passion_honey_tea.png": "top10",
    "passion_cream.png": "top10",
    "berry_tea.png": "top10",
    "honey_lemon_tea.png": "event",
    "passion_soda.png": "event",
    "green_tea_milk.png": "event"
}

# 1. Convert any remaining jpg drinks to png source if needed
for filename, bg_type in DRINK_CONFIGS.items():
    png_path = os.path.join(DRINKS_DIR, filename)
    jpg_path = os.path.join(DRINKS_DIR, filename.replace('.png', '.jpg'))
    
    src_file = png_path if os.path.exists(png_path) else jpg_path
    if os.path.exists(src_file):
        remove_background(src_file, bg_type, png_path)
        # remove old jpg if exists
        if os.path.exists(jpg_path) and jpg_path != png_path:
            os.remove(jpg_path)

print("All drinks processed with transparent backgrounds!")
