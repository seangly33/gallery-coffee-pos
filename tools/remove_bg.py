import os
import glob
from PIL import Image
from rembg import remove, new_session

BASE_DIR = "/Users/seangly/.gemini/antigravity-ide/coffee-shop-pos"
DRINKS_DIR = os.path.join(BASE_DIR, "assets/drinks")

# Initialize rembg session
print("Initializing rembg session (u2net)...")
session = new_session("u2net")

# List all drink files (skip bakery files)
all_files = sorted(os.listdir(DRINKS_DIR))
drink_files = [f for f in all_files if not f.startswith("bakery_") and f.endswith((".png", ".jpg", ".jpeg"))]

print(f"Found {len(drink_files)} drink images to process for background removal.")

for idx, filename in enumerate(drink_files, 1):
    src_path = os.path.join(DRINKS_DIR, filename)
    base_name = os.path.splitext(filename)[0]
    out_path = os.path.join(DRINKS_DIR, f"{base_name}.png")
    
    print(f"[{idx}/{len(drink_files)}] Removing background: {filename} -> {base_name}.png")
    try:
        with Image.open(src_path) as input_img:
            # Ensure RGB or RGBA
            input_img = input_img.convert("RGBA")
            # Remove background
            output_img = remove(input_img, session=session, alpha_matting=True, alpha_matting_foreground_threshold=240, alpha_matting_background_threshold=10)
            output_img.save(out_path, "PNG")
            
            # If original was .jpg, remove old .jpg file
            if filename.endswith(".jpg"):
                try:
                    os.remove(src_path)
                except Exception:
                    pass
    except Exception as e:
        print(f"Error processing {filename}: {e}")

print("Background removal complete!")
