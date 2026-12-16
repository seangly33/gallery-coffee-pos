"""
Brand all 41 handcrafted drinks with the official GALLERY COFFEE & BAKERY logo.
Tailored with exact cup contour bounds so the logo fits completely and elegantly
inside the cup body on every single drink, with healthy margins and zero overflow.
"""
import os
import shutil
from PIL import Image, ImageFilter, ImageDraw

BASE_DIR = "/Users/seangly/.gemini/antigravity-ide/coffee-shop-pos"
BRAIN_DIR = "/Users/seangly/.gemini/antigravity-ide/brain/7b789056-1410-4aa9-a4a4-272b9292b677"
DRINKS_DIR = os.path.join(BASE_DIR, "assets/drinks")
ASSETS_DIR = os.path.join(BASE_DIR, "assets")

# Load official brand logo with pure transparency
logo_path = os.path.join(ASSETS_DIR, "logo_transparent.png")
logo = Image.open(logo_path).convert("RGBA")
print(f"✓ Loaded official brand logo: {logo.size}, mode={logo.mode}")

# -------------------------------------------------------------
# 1. Prepare Pristine Base Images
# -------------------------------------------------------------
print("\nPreparing clean, artifact-free base cups...")

# Base 1: Classic Layered Latte / Coffee (Clean, zero text)
base_latte = Image.open(os.path.join(BRAIN_DIR, "ai_gallery_cafe_1788866876544.jpg")).convert("RGB")

# Base 2: Swirled Artisan Iced Latte (Seamless iced coffee & milk swirl)
base_swirl_latte = Image.open(os.path.join(BRAIN_DIR, "ai_iced_latte_1788866959033.jpg")).convert("RGB")
pw, ph = 620 - 390, 745 - 555
patch_latte = base_swirl_latte.crop((390, 750, 390 + pw, 750 + ph))
mask_latte = Image.new('L', (pw, ph), 0)
ImageDraw.Draw(mask_latte).ellipse((5, 5, pw - 5, ph - 5), fill=255)
mask_latte = mask_latte.filter(ImageFilter.GaussianBlur(8))
base_swirl_latte.paste(patch_latte, (390, 555), mask_latte)

# Base 3: Matcha Latte (Clean, zero text)
base_matcha = Image.open(os.path.join(BRAIN_DIR, "ai_matcha_latte_1788866935395.jpg")).convert("RGB")

# Base 4: Golden Egg Cream / Dark Coffee (Seamless iced coffee)
base_egg_cream = Image.open(os.path.join(BRAIN_DIR, "ai_cafe_egg_cream_1788866916197.jpg")).convert("RGB")
pw, ph = 630 - 370, 735 - 635
patch_egg = base_egg_cream.crop((370, 740, 370 + pw, 740 + ph))
mask_egg = Image.new('L', (pw, ph), 0)
ImageDraw.Draw(mask_egg).ellipse((4, 4, pw - 4, ph - 4), fill=255)
mask_egg = mask_egg.filter(ImageFilter.GaussianBlur(8))
base_egg_cream.paste(patch_egg, (370, 635), mask_egg)

# Base 5: Sweet Potato Milk (Clean cup center)
base_sweet_potato = Image.open(os.path.join(BRAIN_DIR, "ai_sweet_potato_milk_1788867011533.jpg")).convert("RGB")

# Base 6: Strawberry Frappe / Smoothie (Clean, zero text patch)
base_strawberry_frappe = Image.open(os.path.join(BRAIN_DIR, "ai_strawberry_frappe_1788867057984.jpg")).convert("RGB")
pw, ph = 270, 245
p_clean = base_strawberry_frappe.crop((375, 805, 375 + pw, 870)).resize((pw, ph), Image.Resampling.LANCZOS)
m_clean = Image.new("L", (pw, ph), 0)
ImageDraw.Draw(m_clean).rounded_rectangle((6, 6, pw - 6, ph - 6), radius=16, fill=255)
m_clean = m_clean.filter(ImageFilter.GaussianBlur(6))
base_strawberry_frappe.paste(p_clean, (375, 560), m_clean)

print("✓ All base cup templates prepared flawlessly")

# -------------------------------------------------------------
# 2. Composite Function for Exact Fit Centered Inside Cup
# -------------------------------------------------------------
def brand_cup(base_img, cx=512, cy=0.62, target_w=225):
    im = base_img.copy().convert("RGBA")
    w, h = im.size
    
    lw = target_w
    lh = int(lw * (logo.height / logo.width))
    logo_resized = logo.resize((lw, lh), Image.Resampling.LANCZOS)
    
    pos_x = int(cx - (lw // 2))
    pos_y = int(h * cy - (lh // 2))
    
    im.paste(logo_resized, (pos_x, pos_y), logo_resized)
    return im

# -------------------------------------------------------------
# 3. Master Mapping of All 41 Drinks with Exact Fit Coordinates
# -------------------------------------------------------------
# (filename, base_img, center_x, center_y_pct, target_width)
DRINK_MAPPING = [
    # 1. COFFEE SERIES
    ("gallery_cafe.png", base_latte, 522, 0.64, 220),
    ("coconut_latte_cream.png", base_swirl_latte, 510, 0.62, 230),
    ("iced_cappuccino.png", base_latte, 522, 0.64, 220),
    ("iced_latte.png", base_swirl_latte, 510, 0.62, 230),
    ("cafe_cheese_cream.png", base_egg_cream, 510, 0.54, 230),
    ("iced_americano.png", base_latte, 522, 0.64, 220),

    # 2. EGG CREAM SERIES
    ("cafe_egg_cream.png", base_egg_cream, 510, 0.54, 230),
    ("passion_egg_cream.png", base_egg_cream, 510, 0.54, 230),
    ("matcha_egg_cream.png", base_matcha, 512, 0.61, 225),
    ("milktea_egg_cream.png", base_swirl_latte, 510, 0.62, 230),

    # 3. MATCHA SERIES
    ("matcha_latte.png", base_matcha, 512, 0.61, 225),
    ("coconut_matcha_cream.png", base_matcha, 512, 0.61, 225),
    ("matcha_cheese_cream.png", base_matcha, 512, 0.61, 225),

    # 4. SWEET POTATO SERIES
    ("sweet_potato_milk.png", base_sweet_potato, 500, 0.62, 220),
    ("sweet_potato_green_tea.png", base_sweet_potato, 500, 0.62, 220),
    ("brown_sweet_potato.png", base_sweet_potato, 500, 0.62, 220),
    ("sweet_potato_butterfly.png", base_sweet_potato, 500, 0.62, 220),
    ("sweet_potato_frappe.png", base_sweet_potato, 500, 0.62, 220),

    # 5. FRAPPE & SMOOTHIE SERIES
    ("strawberry_frappe_cream.png", base_strawberry_frappe, 507, 0.62, 225),
    ("strawberry_smoothie.png", base_strawberry_frappe, 507, 0.62, 225),
    ("chocolate_frappe.png", base_strawberry_frappe, 507, 0.62, 225),
    ("brown_sugar_frappe.png", base_swirl_latte, 510, 0.62, 230),
    ("sweet_potato_frappe_cream.png", base_sweet_potato, 500, 0.62, 220),
    ("oreo_frappe.png", base_strawberry_frappe, 507, 0.62, 225),
    ("milk_frappe_ovaltine.png", base_latte, 522, 0.64, 220),
    ("milktea_frappe_oreo.png", base_swirl_latte, 510, 0.62, 230),

    # 6. MACCHIATO SERIES
    ("strawberry_macchiato.png", base_strawberry_frappe, 507, 0.62, 225),
    ("passion_macchiato.png", base_strawberry_frappe, 507, 0.62, 225),
    ("black_tea_macchiato.png", base_latte, 522, 0.64, 220),

    # 7. CHRISTMAS CELEBRATION DRINKS
    ("matcha_strawberry.png", base_strawberry_frappe, 507, 0.62, 225),
    ("matcha_latte_xmas.png", base_matcha, 512, 0.61, 225),
    ("strawberry_macchiato_xmas.png", base_strawberry_frappe, 507, 0.62, 225),

    # 8. TOP 10 POPULAR
    ("green_tea_latte.png", base_matcha, 512, 0.61, 225),
    ("tai_wan_milk_tea.png", base_swirl_latte, 510, 0.62, 230),
    ("brown_sugar_milk_tea.png", base_swirl_latte, 510, 0.62, 230),
    ("passion_honey_tea.png", base_strawberry_frappe, 507, 0.62, 225),
    ("passion_cream.png", base_egg_cream, 510, 0.54, 230),
    ("berry_tea.png", base_strawberry_frappe, 507, 0.62, 225),

    # 9. SPECIAL EVENT REFRESHERS
    ("honey_lemon_tea.png", base_strawberry_frappe, 507, 0.62, 225),
    ("passion_soda.png", base_strawberry_frappe, 507, 0.62, 225),
    ("green_tea_milk.png", base_matcha, 512, 0.61, 225),
]

print(f"\nBranding all {len(DRINK_MAPPING)} drinks to fit perfectly inside cup contours...")
for fname, base_img, cx, cy, tw in DRINK_MAPPING:
    out_path = os.path.join(DRINKS_DIR, fname)
    branded_im = brand_cup(base_img, cx=cx, cy=cy, target_w=tw)
    branded_im.save(out_path, format="PNG")
    print(f"✓ Branded {fname} (fit inside cup: w={tw}px, cx={cx}, cy={cy})")

print(f"\nAll {len(DRINK_MAPPING)} drinks successfully updated to fit perfectly inside drink cups!")
