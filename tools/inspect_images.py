import os
from PIL import Image

BASE_DIR = "/Users/seangly/.gemini/antigravity-ide/coffee-shop-pos"
MENU_DIR = os.path.join(BASE_DIR, "assets/menu")
OUT_DIR = os.path.join(BASE_DIR, "assets/drinks")
os.makedirs(OUT_DIR, exist_ok=True)

# Define crops: (image_filename, output_filename, (left, top, right, bottom))
# All coordinates tuned for visual focus on the individual cup/drink

CROPS = [
    # --- COFFEE SERIES (series_coffee.png: 724 x 1024) ---
    # Top-Left: Gallery Cafe
    ("series_coffee.png", "gallery_cafe.png", (180, 200, 400, 420)),
    # Top-Right: Coconut Latte Cream
    ("series_coffee.png", "coconut_latte_cream.png", (640, 170, 860, 390)), # wait, width is 724! Let's check coordinates below
]

# Let's inspect image dimensions and layout first
for img_name in os.listdir(MENU_DIR):
    if img_name.endswith(('.png', '.jpg')):
        p = os.path.join(MENU_DIR, img_name)
        with Image.open(p) as im:
            print(f"{img_name}: {im.size}")
