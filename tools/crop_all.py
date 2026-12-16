import os
from PIL import Image

BASE_DIR = "/Users/seangly/.gemini/antigravity-ide/coffee-shop-pos"
MENU_DIR = os.path.join(BASE_DIR, "assets/menu")
OUT_DIR = os.path.join(BASE_DIR, "assets/drinks")
os.makedirs(OUT_DIR, exist_ok=True)

# List of all crops needed with approximate (left, top, right, bottom)
CROPS = {
    # ========================================================
    # 1. COFFEE SERIES (series_coffee.png: 724 x 1024)
    # ========================================================
    "gallery_cafe.png": ("series_coffee.png", (180, 200, 395, 420)),
    "coconut_latte_cream.png": ("series_coffee.png", (470, 175, 650, 390)),
    "iced_cappuccino.png": ("series_coffee.png", (85, 465, 295, 680)),
    "iced_latte.png": ("series_coffee.png", (465, 400, 675, 620)),
    "cafe_cheese_cream.png": ("series_coffee.png", (360, 670, 560, 890)),
    "iced_americano.png": ("series_coffee.png", (495, 575, 715, 800)),

    # ========================================================
    # 2. EGG CREAM SERIES (series_egg_cream.png: 758 x 1024)
    # ========================================================
    "cafe_egg_cream.png": ("series_egg_cream.png", (270, 280, 480, 540)),
    "passion_egg_cream.png": ("series_egg_cream.png", (85, 440, 310, 700)),
    "matcha_egg_cream.png": ("series_egg_cream.png", (450, 410, 670, 670)),
    "milktea_egg_cream.png": ("series_egg_cream.png", (275, 570, 485, 845)),

    # ========================================================
    # 3. MATCHA SERIES (series_matcha.png: 724 x 1024)
    # ========================================================
    "matcha_latte.png": ("series_matcha.png", (105, 360, 385, 685)),
    "coconut_matcha_cream.png": ("series_matcha.png", (355, 275, 625, 580)),
    "matcha_cheese_cream.png": ("series_matcha.png", (615, 415, 890, 725)),

    # ========================================================
    # 4. CHRISTMAS DRINKS (series_christmas.jpg: 768 x 1024)
    # ========================================================
    "strawberry_macchiato_xmas.jpg": ("series_christmas.jpg", (140, 315, 445, 600)),
    "strawberry_frappe_cream.jpg": ("series_christmas.jpg", (360, 420, 650, 770)),
    "matcha_strawberry.jpg": ("series_christmas.jpg", (635, 565, 915, 880)),
    "matcha_latte_xmas.jpg": ("series_christmas.jpg", (95, 555, 385, 875)),

    # ========================================================
    # 5. SWEET POTATO SERIES (series_sweet_potato.png: 1024 x 1024)
    # ========================================================
    "sweet_potato_green_tea.png": ("series_sweet_potato.png", (115, 370, 355, 735)),
    "brown_sweet_potato.png": ("series_sweet_potato.png", (245, 535, 480, 900)),
    "sweet_potato_butterfly.png": ("series_sweet_potato.png", (415, 425, 655, 790)),
    "sweet_potato_milk.png": ("series_sweet_potato.png", (625, 535, 835, 830)),
    "sweet_potato_frappe.png": ("series_sweet_potato.png", (700, 370, 915, 665)),

    # ========================================================
    # 6. FRAPPE & SMOOTHIE (series_frappe_smoothie.jpg: 1024 x 1024)
    # ========================================================
    "chocolate_frappe.jpg": ("series_frappe_smoothie.jpg", (75, 400, 275, 720)),
    "brown_sugar_frappe.jpg": ("series_frappe_smoothie.jpg", (270, 330, 460, 560)),
    "strawberry_smoothie.jpg": ("series_frappe_smoothie.jpg", (700, 160, 900, 465)),
    "sweet_potato_frappe_cream.jpg": ("series_frappe_smoothie.jpg", (495, 380, 690, 620)),
    "oreo_frappe.jpg": ("series_frappe_smoothie.jpg", (295, 550, 480, 815)),
    "milk_frappe_ovaltine.jpg": ("series_frappe_smoothie.jpg", (565, 660, 765, 900)),
    "milktea_frappe_oreo.jpg": ("series_frappe_smoothie.jpg", (735, 470, 940, 705)),

    # ========================================================
    # 7. MACCHIATO SERIES (series_macchiato.png: 1024 x 1024)
    # ========================================================
    "strawberry_macchiato.png": ("series_macchiato.png", (105, 480, 360, 860)),
    "passion_macchiato.png": ("series_macchiato.png", (365, 425, 630, 795)),
    "black_tea_macchiato.png": ("series_macchiato.png", (635, 375, 895, 740)),

    # ========================================================
    # 8. TOP 10 & REFRESHERS (series_top10.png: 724 x 1024 & special_event_menu.png: 724 x 1024)
    # ========================================================
    "green_tea_latte.png": ("series_top10.png", (510, 330, 695, 520)),
    "tai_wan_milk_tea.png": ("series_top10.png", (110, 490, 295, 680)),
    "brown_sugar_milk_tea.png": ("series_top10.png", (535, 495, 715, 695)),
    "passion_honey_tea.png": ("series_top10.png", (325, 630, 505, 825)),
    "passion_cream.png": ("series_top10.png", (515, 755, 690, 950)),
    "berry_tea.png": ("series_top10.png", (710, 645, 895, 840)), # wait, let's verify width
    "honey_lemon_tea.png": ("special_event_menu.png", (145, 675, 360, 880)),
    "passion_soda.png": ("special_event_menu.png", (390, 675, 605, 880)),
    "green_tea_milk.png": ("special_event_menu.png", (635, 675, 850, 880))
}

for out_name, (src_name, bbox) in CROPS.items():
    src_path = os.path.join(MENU_DIR, src_name)
    out_path = os.path.join(OUT_DIR, out_name)
    with Image.open(src_path) as im:
        w, h = im.size
        # Clamping bbox
        x1 = max(0, min(bbox[0], w - 1))
        y1 = max(0, min(bbox[1], h - 1))
        x2 = max(x1 + 10, min(bbox[2], w))
        y2 = max(y1 + 10, min(bbox[3], h))
        crop_im = im.crop((x1, y1, x2, y2))
        crop_im.save(out_path)
        print(f"Saved {out_name} ({crop_im.size}) from {src_name}")
