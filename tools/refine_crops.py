import os
from PIL import Image

BASE_DIR = "/Users/seangly/.gemini/antigravity-ide/coffee-shop-pos"
MENU_DIR = os.path.join(BASE_DIR, "assets/menu")
OUT_DIR = os.path.join(BASE_DIR, "assets/drinks")

# Specific refined crops for the 724-768 width images:
REFINED = {
    # series_matcha.png: (724, 1024)
    # Right cup: Matcha Cheese Cream is on the right side
    "matcha_cheese_cream.png": ("series_matcha.png", (460, 420, 710, 725)),

    # series_christmas.jpg: (768, 1024)
    # Bottom right cup: Matcha Strawberry
    "matcha_strawberry.jpg": ("series_christmas.jpg", (510, 565, 755, 880)),

    # series_top10.png: (724, 1024)
    # Berry tea is on the bottom right
    "berry_tea.png": ("series_top10.png", (520, 650, 715, 845)),

    # special_event_menu.png: (724, 1024)
    # Green tea milk is bottom right
    "green_tea_milk.png": ("special_event_menu.png", (470, 675, 680, 880)),
    
    # Also verify all crops in series_coffee.png (724, 1024):
    "gallery_cafe.png": ("series_coffee.png", (165, 195, 385, 420)),
    "coconut_latte_cream.png": ("series_coffee.png", (480, 175, 675, 390)),
    "iced_cappuccino.png": ("series_coffee.png", (85, 465, 295, 680)),
    "iced_latte.png": ("series_coffee.png", (465, 400, 675, 620)),
    "cafe_cheese_cream.png": ("series_coffee.png", (360, 670, 560, 890)),
    "iced_americano.png": ("series_coffee.png", (495, 575, 715, 800)),

    # Also verify series_egg_cream.png (758, 1024):
    "cafe_egg_cream.png": ("series_egg_cream.png", (270, 280, 485, 540)),
    "passion_egg_cream.png": ("series_egg_cream.png", (95, 440, 310, 690)),
    "matcha_egg_cream.png": ("series_egg_cream.png", (445, 410, 665, 670)),
    "milktea_egg_cream.png": ("series_egg_cream.png", (275, 570, 485, 835)),

    # Bakery items - let's also provide delicious pastry illustrations/crops!
}

for out_name, (src_name, bbox) in REFINED.items():
    src_path = os.path.join(MENU_DIR, src_name)
    out_path = os.path.join(OUT_DIR, out_name)
    with Image.open(src_path) as im:
        crop_im = im.crop(bbox)
        crop_im.save(out_path)
        print(f"Refined {out_name}: {crop_im.size}")
