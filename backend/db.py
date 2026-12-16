import os
import sqlite3
import json
import time
import hashlib
import hmac
import secrets

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DB_DIR = os.path.join(BASE_DIR, "database")
os.makedirs(DB_DIR, exist_ok=True)
DB_PATH = os.path.join(DB_DIR, "gallery_pos.db")

PBKDF2_ITERATIONS = 120000

def hash_pin(pin: str, salt: str = None):
    if not salt:
        salt = secrets.token_hex(16)
    dk = hashlib.pbkdf2_hmac("sha256", str(pin).encode("utf-8"), salt.encode("utf-8"), PBKDF2_ITERATIONS)
    return salt, dk.hex()

def verify_pin(pin: str, salt: str, expected_hash: str) -> bool:
    if not pin or not salt or not expected_hash:
        return False
    _, computed = hash_pin(pin, salt)
    return hmac.compare_digest(computed, expected_hash)

def hash_token(token: str) -> str:
    return hashlib.sha256(token.encode("utf-8")).hexdigest()

def get_db():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_db()
    cursor = conn.cursor()
    
    # 1. Categories
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS categories (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        display_order INTEGER DEFAULT 0
    )
    """)
    
    # 2. Products
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS products (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        khmer_name TEXT,
        category_id TEXT NOT NULL,
        price REAL NOT NULL,
        description TEXT,
        image TEXT NOT NULL,
        badge TEXT,
        customizable INTEGER DEFAULT 1,
        has_milk INTEGER DEFAULT 1,
        has_ice INTEGER DEFAULT 1,
        color TEXT DEFAULT '#BA181B',
        stock_qty INTEGER DEFAULT 100,
        is_active INTEGER DEFAULT 1,
        FOREIGN KEY (category_id) REFERENCES categories(id)
    )
    """)
    
    # 3. Orders
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS orders (
        id TEXT PRIMARY KEY,
        order_number TEXT NOT NULL,
        timestamp INTEGER NOT NULL,
        customer_name TEXT,
        customer_phone TEXT,
        table_number TEXT,
        order_type TEXT DEFAULT 'Dine-in',
        subtotal REAL NOT NULL,
        tax REAL NOT NULL,
        discount REAL DEFAULT 0.0,
        discount_code TEXT,
        total REAL NOT NULL,
        payment_method TEXT NOT NULL,
        status TEXT DEFAULT 'Completed',
        cashier_name TEXT DEFAULT 'Barista Da',
        notes TEXT
    )
    """)
    
    # 4. Order Items
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS order_items (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        order_id TEXT NOT NULL,
        product_id TEXT NOT NULL,
        product_name TEXT NOT NULL,
        price REAL NOT NULL,
        qty INTEGER NOT NULL,
        subtotal REAL NOT NULL,
        modifiers_json TEXT,
        FOREIGN KEY (order_id) REFERENCES orders(id)
    )
    """)
    
    # 5. Customers & Loyalty
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS customers (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        phone TEXT UNIQUE,
        points INTEGER DEFAULT 0,
        total_spent REAL DEFAULT 0.0,
        visit_count INTEGER DEFAULT 0,
        created_at INTEGER,
        last_visit INTEGER
    )
    """)
    
    # 6. Store Settings
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS store_settings (
        key TEXT PRIMARY KEY,
        value TEXT NOT NULL
    )
    """)

    # 7. Purchases (Buy Log)
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS purchases (
        id TEXT PRIMARY KEY,
        item_name TEXT NOT NULL,
        category TEXT NOT NULL,
        supplier TEXT,
        qty REAL NOT NULL,
        unit TEXT NOT NULL,
        unit_cost REAL NOT NULL,
        total_cost REAL NOT NULL,
        purchase_date TEXT NOT NULL,
        payment_method TEXT DEFAULT 'Cash',
        notes TEXT
    )
    """)

    # 8. Raw Material Inventory Items
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS inventory_items (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        category TEXT NOT NULL,
        stock_qty REAL NOT NULL,
        unit TEXT NOT NULL,
        min_threshold REAL NOT NULL,
        last_unit_cost REAL NOT NULL
    )
    """)

    # 9. Staff Users (PBKDF2-SHA256 Hashed PINs & RBAC Roles)
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS staff_users (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        khmer_name TEXT,
        role TEXT NOT NULL,
        initials TEXT NOT NULL,
        pin_salt TEXT NOT NULL,
        pin_hash TEXT NOT NULL,
        is_active INTEGER DEFAULT 1,
        created_at INTEGER NOT NULL
    )
    """)

    # 10. Active Staff Sessions (Hashed Opaque Tokens)
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS staff_sessions (
        token_hash TEXT PRIMARY KEY,
        staff_id TEXT NOT NULL,
        role TEXT NOT NULL,
        created_at INTEGER NOT NULL,
        expires_at INTEGER NOT NULL,
        last_seen INTEGER NOT NULL,
        FOREIGN KEY (staff_id) REFERENCES staff_users(id)
    )
    """)

    # 11. Security & Operations Audit Log
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS audit_logs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        timestamp INTEGER NOT NULL,
        staff_id TEXT,
        staff_name TEXT,
        role TEXT,
        action TEXT NOT NULL,
        target TEXT,
        details TEXT,
        ip_address TEXT
    )
    """)

    # Seed default staff accounts ONLY if staff_users table is empty
    cursor.execute("SELECT COUNT(*) FROM staff_users")
    if cursor.fetchone()[0] == 0:
        now_ts = int(time.time())
        default_staff = [
            ("staff-admin", "Owner Gallery", "ម្ចាស់ហាង", "admin", "OW", "1234"),
            ("staff-manager", "Manager Sokha", "អ្នកគ្រប់គ្រង សុខា", "manager", "MS", "2580"),
            ("staff-cashier", "Barista Da", "បារីស្តា ដា", "cashier", "BD", "0000"),
        ]
        for sid, sname, skh, srole, sinit, spin in default_staff:
            salt, phash = hash_pin(spin)
            cursor.execute("""
                INSERT INTO staff_users (id, name, khmer_name, role, initials, pin_salt, pin_hash, is_active, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, 1, ?)
            """, (sid, sname, skh, srole, sinit, salt, phash, now_ts))

    conn.commit()
    conn.close()
    print("Database schema initialized at:", DB_PATH)

def log_audit(action: str, staff_id=None, staff_name=None, role=None, target="", details="", ip_address=""):
    try:
        conn = get_db()
        c = conn.cursor()
        c.execute("""
            INSERT INTO audit_logs (timestamp, staff_id, staff_name, role, action, target, details, ip_address)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        """, (int(time.time() * 1000), staff_id, staff_name, role, action, str(target)[:120], str(details)[:400], str(ip_address)[:64]))
        conn.commit()
        conn.close()
    except Exception as exc:
        print("Audit log write skipped:", exc)

def seed_db():
    init_db()
    conn = get_db()
    cursor = conn.cursor()
    
    # Check if products already exist
    cursor.execute("SELECT COUNT(*) as cnt FROM products")
    if cursor.fetchone()['cnt'] > 0:
        print("Database already has products. Skipping seed.")
        conn.close()
        return

    print("Seeding database with Gallery Coffee & Bakery menu items...")

    # Seed Categories
    categories = [
        ("coffee", "Coffee Series", 1),
        ("eggcream", "Egg Cream", 2),
        ("matcha", "Matcha Series", 3),
        ("top10", "Top 10 Popular", 4),
        ("sweetpotato", "Sweet Potato", 5),
        ("frappe", "Frappe & Smoothie", 6),
        ("macchiato", "Macchiato", 7),
        ("christmas", "Christmas Special", 8),
        ("spicynoodle", "Spicy Noodles (Level 0-7)", 9),
        ("fastfood", "Fast Food & Snacks", 10),
        ("comboset", "Combo Sets (ឈុតកំបូពិសេស)", 11),
        ("khmerfood", "Khmer Kitchen & Food (ម្ហូបខ្មែរ)", 12),
        ("softdrinks", "Soft Drinks & Water", 13),
        ("bakery", "Gallery Bakery & Cakes", 14)
    ]
    cursor.executemany("INSERT OR REPLACE INTO categories (id, name, display_order) VALUES (?, ?, ?)", categories)

    # Seed Products
    products = [
        # Coffee Series
        ("cof-03", "Cappuccino", "កាពូឈីណូ", "coffee", 1.50, "Enticing coffee with small and homemade cappuccino foam.", "assets/drinks/iced_cappuccino.png", "Classic", 1, 1, 1, "#7F4F24", 90),
        ("cof-04", "Coffee Latte", "កាហ្វេឡាតេ", "coffee", 1.60, "Smooth layered double espresso with fresh cold milk over cubed ice.", "assets/drinks/iced_latte.png", "Popular", 1, 1, 1, "#BA181B", 150),
        ("cof-06", "Americano", "កាហ្វេទឹកកក", "coffee", 1.55, "Double shot of rich espresso topped with artisan chilled water.", "assets/drinks/iced_americano.png", "Black Roast", 1, 0, 1, "#3D261A", 140),
        ("cof-07", "V60 Pourover Drip", "កាហ្វេ V60 ដំណក់", "coffee", 2.50, "High-condition single-origin specialty coffee with artisan convection pour.", "assets/drinks/v60_pourover.png", "Specialty Pour", 1, 0, 1, "#0B4F3A", 80),
        ("cof-01", "Gallery Cafe", "កាហ្វេទឹកដោះគោ", "coffee", 2.50, "Gallery signature bold espresso brewed with creamy condensed milk.", "assets/drinks/gallery_cafe.png", "Signature", 1, 1, 1, "#8D0801", 120),
        ("cof-02", "Coconut Latte Cream", "កាហ្វេដូងក្រែម", "coffee", 2.75, "Fragrant coconut milk base layered with espresso and sweet cream.", "assets/drinks/coconut_latte_cream.png", "Cream Special", 1, 1, 1, "#6F4E37", 85),
        ("cof-05", "Cafe Cheese Cream", "កាហ្វេឈីសក្រែម", "coffee", 2.75, "Deep roasted espresso crowned with Gallery's signature salted cheese cream.", "assets/drinks/cafe_cheese_cream.png", "Cheese Cloud", 1, 1, 1, "#D90429", 75),

        # Egg Cream Series
        ("egg-01", "Cafe Egg Cream", "កាហ្វេក្រែមពងមាន់", "eggcream", 2.25, "Rich dark roasted coffee crowned with whipped golden egg yolk cream.", "assets/drinks/cafe_egg_cream.png", "Golden Egg", 1, 1, 1, "#E09F3E", 110),
        ("egg-02", "Matcha Egg Cream", "ម៉ាតឆា ក្រែមពងមាន់", "eggcream", 2.50, "Vibrant Uji matcha green tea paired with velvety sweet golden egg custard.", "assets/drinks/matcha_egg_cream.png", "Matcha Fusion", 1, 1, 1, "#588157", 95),
        ("egg-03", "Passion Egg Cream", "ផាសិនក្រែមពងមាន់", "eggcream", 2.00, "Tropical tart passion fruit juice balanced by thick silky egg cream.", "assets/drinks/passion_egg_cream.png", "Tropical", 1, 0, 1, "#F48C06", 80),
        ("egg-04", "Milk Tea Egg Cream", "តែទឹកដោះគោក្រែមពងមាន់", "eggcream", 2.25, "Signature brown sugar boba milk tea layered with creamy egg custard foam.", "assets/drinks/milktea_egg_cream.png", "Boba Cream", 1, 1, 1, "#B07D62", 105),

        # Matcha Series
        ("mat-01", "Matcha Latte", "ម៉ាតឆាឡាតេ", "matcha", 2.75, "Authentic ceremonial grade Uji Japanese matcha whisked with fresh chilled milk.", "assets/drinks/matcha_latte.png", "Pure Matcha", 1, 1, 1, "#40916C", 130),
        ("mat-02", "Coconut Matcha Cream", "ម៉ាតឆាដូងក្រែម", "matcha", 3.00, "Layered coconut milk base with rich ceremonial matcha and velvety sweet cream.", "assets/drinks/coconut_matcha_cream.png", "Creamy", 1, 1, 1, "#2D6A4F", 90),
        ("mat-03", "Matcha Cheese Cream", "ម៉ាតឆាឈីសក្រែម", "matcha", 3.00, "Japanese green tea latte topped with savory whipped salted cream cheese foam.", "assets/drinks/matcha_cheese_cream.png", "Savory Sweet", 1, 1, 1, "#52B788", 85),
        ("mat-04", "Matcha Strawberry", "ម៉ាតឆាស្ត្របឺរី", "matcha", 3.00, "House-made strawberry compote topped with creamy milk and rich matcha green tea.", "assets/drinks/matcha_strawberry.png", "Fruity", 1, 1, 1, "#D90429", 95),

        # Top 10 Popular Series
        ("top-01", "Green Tea Latte", "តែបៃតងទឹកដោះគោ", "top10", 2.50, "Traditional roasted green tea brewed with creamy fresh whole milk.", "assets/drinks/green_tea_latte.png", "Top #1", 1, 1, 1, "#52B788", 160),
        ("top-02", "Iced Latte (Top #2)", "កាហ្វេឡាតេពេញនិយម", "top10", 2.75, "Gallery signature iced espresso with velvet milk layer.", "assets/drinks/iced_latte.png", "Top #2", 1, 1, 1, "#BA181B", 175),
        ("top-03", "Tai Wan Milk Tea", "តែទឹកដោះគោតៃវ៉ាន់", "top10", 2.25, "Traditional Taiwanese roasted black tea with smooth rich milk.", "assets/drinks/tai_wan_milk_tea.png", "Top #3", 1, 1, 1, "#DDA15E", 140),
        ("top-04", "Passion Cream", "ផាសិនក្រែម", "top10", 2.25, "Tangy wild passion fruit nectar topped with sweet velvet cream cloud.", "assets/drinks/passion_cream.png", "Top #4", 1, 0, 1, "#F48C06", 115),
        ("top-05", "Brown Sugar Milk Tea", "តែទឹកដោះគោស្ករត្នោត", "top10", 2.50, "Tiger brown sugar stripes with slow-cooked boba and fresh milk.", "assets/drinks/brown_sugar_milk_tea.png", "Top #5", 1, 1, 1, "#7F4F24", 150),
        ("top-06", "Passion Honey Tea", "តែផាសិនទឹកឃ្មុំ", "top10", 2.00, "Refreshing golden black tea infused with natural honey and passion fruit pulp.", "assets/drinks/passion_honey_tea.png", "Top #6", 1, 0, 1, "#E09F3E", 90),
        ("top-07", "Berry Tea", "តែប៊ឺរីចម្រុះ", "top10", 2.00, "Antioxidant blend of ripe strawberries, blueberries, and fragrant tea.", "assets/drinks/berry_tea.png", "Top #7", 1, 0, 1, "#C1121F", 100),
        ("top-08", "Strawberry Frappe Cream", "ស្ត្របឺរីក្រឡុកក្រែម", "top10", 3.00, "Blended fresh strawberry smoothie crowned with vanilla cream swirl.", "assets/drinks/strawberry_frappe_cream.png", "Top #8", 1, 1, 1, "#E63946", 85),

        # Sweet Potato Series
        ("swp-01", "Sweet Potato Green Tea", "ដំឡូងស្វាយតែបៃតង", "sweetpotato", 2.75, "Purple sweet potato puree layered with fragrant jasmine green tea.", "assets/drinks/sweet_potato_green_tea.png", "Purple Glow", 1, 1, 1, "#7209B7", 80),
        ("swp-02", "Brown Sweet Potato", "ដំឡូងស្វាយស្ករត្នោត", "sweetpotato", 2.75, "Okinawa brown sugar syrup drizzled over purple yam milk puree.", "assets/drinks/brown_sweet_potato.png", "Okinawa Style", 1, 1, 1, "#560BAD", 70),
        ("swp-03", "Sweet Potato Butterfly", "ដំឡូងស្វាយផ្កាអញ្ជ័ន", "sweetpotato", 2.75, "Blue butterfly pea flower tea layered with lavender sweet potato milk.", "assets/drinks/sweet_potato_butterfly.png", "Butterfly Pea", 1, 1, 1, "#480CA8", 65),
        ("swp-04", "Sweet Potato Milk", "ដំឡូងស្វាយទឹកដោះគោ", "sweetpotato", 2.50, "Creamy whole milk swirled with authentic purple sweet potato.", "assets/drinks/sweet_potato_milk.png", "Sweet Yam", 1, 1, 1, "#3A0CA3", 95),
        ("swp-05", "Sweet Potato Frappe", "ដំឡូងស្វាយក្រឡុក", "sweetpotato", 3.00, "Ice blended sweet potato smoothie with whipped cream topping.", "assets/drinks/sweet_potato_frappe.png", "Blended Yam", 1, 1, 1, "#7209B7", 75),

        # Frappe & Smoothie Series
        ("frp-01", "Oreo Frappe", "អូរីអូក្រឡុក", "frappe", 3.00, "Crunchy Oreo cookies blended with dark chocolate and thick sweet cream.", "assets/drinks/oreo_frappe.png", "Oreo Crunch", 1, 1, 1, "#1B1B1E", 110),
        ("frp-02", "Chocolate Frappe", "សូកូឡាក្រឡុក", "frappe", 3.00, "Belgian cocoa blended with whole milk and rich chocolate syrup swirl.", "assets/drinks/chocolate_frappe.png", "Rich Cocoa", 1, 1, 1, "#3D261A", 105),
        ("frp-03", "Brown Sugar Frappe", "ស្ករត្នោតក្រឡុក", "frappe", 3.00, "Caramelized brown sugar syrup blended with milk and boba pearls.", "assets/drinks/brown_sugar_frappe.png", "Caramelized", 1, 1, 1, "#7F4F24", 85),
        ("frp-04", "Strawberry Smoothie", "ស្ត្របឺរីស្មូតធី", "frappe", 2.75, "Fresh whole strawberries blended with creamy Greek style yogurt.", "assets/drinks/strawberry_smoothie.png", "Fruit Blend", 1, 0, 1, "#E63946", 90),
        ("frp-05", "Milk Frappe Ovaltine", "ទឹកដោះគោអូវ៉ាល់ទីនក្រឡុក", "frappe", 3.00, "Classic malted Ovaltine chocolate blended with sweet cream.", "assets/drinks/milk_frappe_ovaltine.png", "Malt Frappe", 1, 1, 1, "#6F4E37", 80),
        ("frp-06", "Milk Tea Frappe Oreo", "តែទឹកដោះគោអូរីអូក្រឡុក", "frappe", 3.25, "Roasted milk tea blended with crushed chocolate Oreos and whipped topping.", "assets/drinks/milktea_frappe_oreo.png", "Tea & Cookie", 1, 1, 1, "#B07D62", 75),

        # Macchiato Series
        ("mac-01", "Strawberry Macchiato", "ស្ត្របឺរីម៉ាគីយ៉ាតូ", "macchiato", 2.50, "Strawberry puree layered under cold black tea and salted macchiato cloud.", "assets/drinks/strawberry_macchiato.png", "Cloud Foam", 1, 0, 1, "#C1121F", 85),
        ("mac-02", "Passion Macchiato", "ផាសិនម៉ាគីយ៉ាតូ", "macchiato", 2.50, "Zesty golden passion tea beneath a dense layer of sweet cream foam.", "assets/drinks/passion_macchiato.png", "Tangy Cloud", 1, 0, 1, "#F48C06", 90),
        ("mac-03", "Black Tea Macchiato", "តែខ្មៅម៉ាគីយ៉ាតូ", "macchiato", 2.25, "Fragrant Ceylon black tea topped with thick aerated salted cream.", "assets/drinks/black_tea_macchiato.png", "Classic Cloud", 1, 0, 1, "#4A2810", 110),

        # Christmas Special Series
        ("xmas-01", "Egg Cream Green Tea", "តែបៃតងក្រែមពងមាន់", "christmas", 2.75, "Festive holiday roasted green tea topped with decadent egg yolk mousse.", "assets/drinks/green_tea_latte.png", "Holiday Star", 1, 1, 1, "#BA181B", 70),
        ("xmas-02", "Matcha Cheese Special", "ម៉ាតឆាឈីសពិសេស", "christmas", 3.00, "Double matcha with salted vanilla cheese foam and holiday cocoa dust.", "assets/drinks/matcha_cheese_cream.png", "Festive", 1, 1, 1, "#16DB93", 65),
        ("xmas-03", "Cafe Cream Holiday", "កាហ្វេក្រែមពិសេស", "christmas", 3.00, "Spiced cinnamon espresso layered with dense festive sweet cream.", "assets/drinks/cafe_cheese_cream.png", "Winter Warmth", 1, 1, 1, "#D90429", 60),

        # Spicy Noodles Series (Level 0-7)
        ("spicy-01", "Seafood Spicy Noodle (Level 0-7)", "មីហឹរគ្រឿងសមុទ្រ កម្រិត 0-7", "spicynoodle", 4.50, "Fresh tiger prawns, squid rings, enoki mushrooms, Korean ramyun, cooked from Level 0 up to Level 7 Ultimate Death Spicy.", "assets/food/noodle_seafood_level7.png", "Level 7 Death", 1, 0, 0, "#D90429", 40),
        ("spicy-02", "Beef Volcano Spicy Noodle (Level 0-7)", "មីហឹរសាច់គោភ្នំភ្លើង កម្រិត 0-7", "spicynoodle", 4.25, "Thinly sliced prime beef brisket simmered in fiery death chili broth with bok choy, scallions, and springy noodles.", "assets/food/noodle_beef_level7.png", "Chef Choice", 1, 0, 0, "#C1121F", 45),
        ("spicy-03", "Volcano Cheese Spicy Noodle (Level 0-7)", "មីហឹរឈីសភ្នំភ្លើង កម្រិត 0-7", "spicynoodle", 4.50, "Double melted American cheddar blanket over boiling Level 7 death spicy ramyun, sausages, and soft boiled egg.", "assets/food/noodle_volcano_cheese_level7.png", "Cheese Melt", 1, 0, 0, "#F48C06", 35),
        ("spicy-04", "Supreme Combo Spicy Noodle (Level 0-7)", "មីហឹរពិសេសគ្រប់មុខ កម្រិត 0-7", "spicynoodle", 5.00, "The ultimate bowl: Sliced beef, tiger prawns, squid, sausage, kimchi, and ramen egg in ultra spicy volcano broth.", "assets/food/noodle_combo_level7.png", "All-in Bowl", 1, 0, 0, "#8D0801", 30),
        ("spicy-05", "Pork Belly Kimchi Noodle (Level 0-7)", "មីហឹរគីមឈីសាច់ជ្រូកបីជាន់", "spicynoodle", 3.75, "Slow-simmered Kurobuta pork belly, aged spicy Korean kimchi, and springy noodles in rich red marrow broth.", "assets/food/noodle_pork_kimchi_level7.png", "Kimchi Pot", 1, 0, 0, "#E85D04", 40),
        ("spicy-06", "Tom Yum Kung Spicy Noodle (Level 0-7)", "មីហឹរតុងយ៊ាំគុង កម្រិត 0-7", "spicynoodle", 4.25, "Aromatic Thai lemongrass, kaffir lime, galangal, fresh shrimp, and chili paste infused spicy noodle broth.", "assets/food/noodle_tomyum_level7.png", "Tom Yum", 1, 0, 0, "#BA181B", 35),

        # Fast Food & Snacks Series
        ("ff-01", "Golden Crispy Fried Chicken (2 Pcs)", "មាន់បំពងស្រួយមាស", "fastfood", 3.50, "Hand-battered crunchy golden chicken infused with secret 11 herbs and spices. Juicy inside, crispy outside.", "assets/food/fastfood_crispy_chicken.png", "Hot & Crispy", 1, 0, 0, "#E85D04", 50),
        ("ff-02", "Classic French Fries Basket", "ដំឡូងបារាំងបំពងស្រួយ", "fastfood", 1.75, "Crispy golden shoestring potatoes tossed in sea salt, served with garlic mayo and ketchup.", "assets/food/fastfood_french_fries.png", "Best Seller", 1, 0, 0, "#E09F3E", 80),
        ("ff-03", "Crispy Chicken Brioche Burger", "ប៊ឺហ្គឺសាច់មាន់ស្រួយ", "fastfood", 3.25, "Crispy fried chicken breast fillet on toasted butter brioche bun with crisp lettuce and roasted garlic aioli.", "assets/food/fastfood_chicken_burger.png", "Brioche Bun", 1, 0, 0, "#D90429", 40),
        ("ff-04", "Double Smashed Cheeseburger", "ប៊ឺហ្គឺសាច់គោឈីសទ្វេដង", "fastfood", 3.75, "Twin 100% prime beef smash patties, double melted cheddar cheese, caramelized onions, and house burger sauce.", "assets/food/fastfood_beef_burger.png", "Double Beef", 1, 0, 0, "#8D0801", 35),
        ("ff-05", "Golden Popcorn Chicken Bites", "សាច់មាន់បំពងប៉ុបខន", "fastfood", 2.50, "Bite-sized seasoned crunchy chicken nuggets dusted with Taiwanese pepper salt and sweet chili dip.", "assets/food/fastfood_popcorn_chicken.png", "Finger Food", 1, 0, 0, "#F48C06", 60),
        ("ff-06", "Crispy Panko Onion Rings Basket", "ខ្ទឹមបារាំងបំពងស្រួយ", "fastfood", 2.00, "Thick-cut sweet white onions coated in airy Japanese panko breadcrumbs and fried golden brown.", "assets/food/fastfood_onion_rings.png", "Crunchy", 1, 0, 0, "#E09F3E", 50),
        ("ff-07", "Triple Decker Club Sandwich", "សាំងវិចពិសេសក្លឹប", "fastfood", 3.00, "Three layers of toasted artisan bread with smoked ham, sunny fried egg, cheddar cheese, tomato, and greens.", "assets/food/fastfood_club_sandwich.png", "Fresh Made", 1, 0, 0, "#588157", 40),
        ("ff-08", "Grilled Smoked Sausage Hotdog", "ហតដកប្រហិតសាច់ជក់ផ្សែង", "fastfood", 2.25, "Jumbo smoked beef frankfurter in warm toasted hotdog roll with melted cheddar sauce and sweet relish.", "assets/food/fastfood_hotdog.png", "Jumbo Dog", 1, 0, 0, "#BA181B", 45),

        # Combo Sets (ឈុតកំបូពិសេស)
        ("cmb-01", "Shaking Beef Lok Lak + Cold Drink Combo", "ឈុតឡុកឡាក់ + ភេសជ្ជៈត្រជាក់", "comboset", 5.25, "Tender Beef Lok Lak with rice & Kampot pepper dip + Choice of Chilled Coca-Cola, Pure Water, or Gallery Iced Drink.", "assets/food/combo_loklak_drink.png", "Best Value", 1, 0, 0, "#BA181B", 30),
        ("cmb-02", "Phnom Penh Kuy Teav + Chilled Coke Combo", "ឈុតគុយទាវ + កូកាកូឡា", "comboset", 4.25, "Signature Phnom Penh Kuy Teav noodle soup with meat & broth + ice-cold 330ml Coca-Cola + fried bread stick.", "assets/food/combo_kuyteav_coke.png", "Top Combo", 1, 0, 0, "#C1121F", 35),
        ("cmb-03", "Khmer Seafood Rice & Fried Chicken Feast", "ឈុតបាយឆា + មាន់បំពង", "comboset", 6.25, "Gallery Seafood Fried Rice + Golden Crispy Fried Chicken + Chilled Soda & dipping sauces.", "assets/food/combo_friedrice_chicken.png", "Feast Set", 1, 0, 0, "#E85D04", 25),
        ("cmb-04", "Khmer Beef Mi Char & Chicken Wings Combo", "ឈុតមីឆា + ស្លាបមាន់បំពង", "comboset", 5.50, "Wok-fried beef egg noodles with egg + 2 pcs crispy battered chicken wings + chilled beverage.", "assets/food/combo_michar_chicken.png", "Popular Combo", 1, 0, 0, "#D90429", 30),
        ("cmb-05", "Bai Sach Chrouk & Gallery Cafe Morning Fuel", "ឈុតបាយសាច់ជ្រូក + កាហ្វេទឹកដោះគោ", "comboset", 3.50, "Grilled pork over broken rice with pickles + Signature Gallery Iced Cafe with condensed milk.", "assets/food/combo_baisach_cafe.png", "Breakfast Set", 1, 1, 1, "#8D0801", 40),
        ("cmb-06", "Twin Cheeseburger, French Fries & Coke Set", "ឈុតប៊ឺហ្គឺ + ដំឡូងបារាំង + កូកា", "comboset", 4.95, "Double smashed cheddar cheeseburger + basket of crispy shoestring french fries + chilled Coca-Cola.", "assets/food/combo_burger_fries_coke.png", "Fast Food Set", 1, 0, 0, "#E09F3E", 35),

        # Khmer Kitchen & Rice / Noodles
        ("kf-01", "Phnom Penh Kuy Teav Noodle Soup", "គុយទាវភ្នំពេញពិសេស", "khmerfood", 3.50, "Traditional Cambodian rice noodle soup with slow-boiled pork bone broth, sliced pork, minced pork, garlic oil, cilantro, and lime.", "assets/food/khmer_kuy_teav.png", "Cambodian Classic", 1, 0, 0, "#588157", 40),
        ("kf-02", "Khmer Spicy Papaya Salad (Bok Lhong)", "បុកល្ហុងខ្មែរគ្រឿងពិសេស", "khmerfood", 2.75, "Fresh crunchy shredded green papaya pounded with salted crab, fresh chilies, tamarind, lime juice, tomatoes, and roasted peanuts.", "assets/food/khmer_papaya_salad.png", "Signature Bok Lhong", 1, 0, 0, "#E09F3E", 50),
        ("kf-03", "Gallery Seafood Fried Rice", "បាយឆាគ្រឿងសមុទ្រ", "khmerfood", 3.50, "Wok-fried Jasmine rice with fresh tiger prawns, tender squid, scrambled farm eggs, carrots, sweet scallions, and cucumber slices.", "assets/food/khmer_fried_rice.png", "Popular Dish", 1, 0, 0, "#E85D04", 40),
        ("kf-04", "Khmer Beef Fried Egg Noodles (Mi Char)", "មីឆាសាច់គោពងមាន់", "khmerfood", 3.25, "Wok-charred egg noodles with sliced marinated beef, Chinese broccoli, bean sprouts, house soy sauce, and sunny side up egg.", "assets/food/khmer_fried_noodles.png", "Street Style", 1, 0, 0, "#C1121F", 40),
        ("kf-05", "Shaking Beef Lok Lak", "ឡុកឡាក់សាច់គោ", "khmerfood", 4.50, "Tender cubed beef wok-seared with sweet onions, fresh salad, jasmine rice, and Kampot black pepper lime sauce.", "assets/food/khmer_beef_loklak.png", "Signature", 1, 0, 0, "#8D0801", 35),
        ("kf-06", "Khmer Grilled Pork & Broken Rice (Bai Sach Chrouk)", "បាយសាច់ជ្រូកអាំង", "khmerfood", 2.50, "Coconut-palm sugar marinated grilled pork over fragrant broken rice with pickled daikon, cucumber, and scallion broth.", "assets/food/khmer_bai_sach_chrouk.png", "Popular", 1, 0, 0, "#6F4E37", 50),

        # Soft Drinks & Water
        ("drk-01", "Iced Coca-Cola Classic", "កូកាកូឡាទឹកកក", "softdrinks", 1.25, "Cold refreshing canned Coca-Cola served with a chilled cup of crystal cubed ice and fresh lime wedge.", "assets/drinks/drink_coca_cola.png", "Chilled", 0, 0, 1, "#BA181B", 150),
        ("drk-02", "Gallery Pure Mineral Water", "ទឹកបរិសុទ្ធធម្មជាតិ", "softdrinks", 0.75, "Chilled bottle of pure natural mineral drinking water.", "assets/drinks/drink_pure_water.png", "Pure Water", 0, 0, 0, "#40916C", 200),

        # Bakery Additions (Mini Cake & Cake)
        ("bak-06", "Assorted Mini Cakes Set (3 Pcs)", "នំខេកតូចៗចម្រុះមុខ", "bakery", 2.50, "Handcrafted trio of gourmet mini cakes: Dark Chocolate Ganache, Strawberry Cream, and Vanilla Chiffon.", "assets/food/bakery_mini_cakes.png", "Mini Bites", 0, 0, 0, "#7209B7", 25),
        ("bak-07", "Basque Burnt Cheesecake Slice", "នំឈីសខេកដុតបាសក៍", "bakery", 3.25, "Rich, creamy Spanish caramelized burnt cheesecake with silky custard center and graham crust.", "assets/food/bakery_cheese_cake.png", "Chef Cake", 0, 0, 0, "#DDA15E", 20)
    ]

    cursor.executemany("""
    INSERT OR REPLACE INTO products (
        id, name, khmer_name, category_id, price, description, image, badge, customizable, has_milk, has_ice, color, stock_qty
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, products)

    # Seed Customers
    customers = [
        ("Sophea Meng", "012 345 678", 140, 85.50, 8, int(time.time()) - 86400 * 20, int(time.time()) - 3600 * 3),
        ("Chanthy Keo", "098 765 432", 90, 52.00, 5, int(time.time()) - 86400 * 15, int(time.time()) - 86400 * 1),
        ("Vireak Roth", "011 223 344", 250, 160.00, 14, int(time.time()) - 86400 * 30, int(time.time()) - 3600 * 5)
    ]
    cursor.executemany("""
    INSERT OR REPLACE INTO customers (name, phone, points, total_spent, visit_count, created_at, last_visit)
    VALUES (?, ?, ?, ?, ?, ?, ?)
    """, customers)

    # Seed Store Info
    store_meta = [
        ("name", "GALLERY COFFEE & BAKERY"),
        ("tagline", "ហ្គាឡឺរី កាហ្វេ"),
        ("logo", "assets/logo_sticker.png"),
        ("phone", "099 98 59 59 / 060 98 98 79"),
        ("address", "#12B St. 310, BKK1, Phnom Penh, Cambodia"),
        ("wifi", "GalleryReserve_Guest / pass: gallery2026"),
        ("tax_rate", "0.00"),
        ("riel_rate", "4000"),
        ("cashier_name", "Barista Da")
    ]
    cursor.executemany("INSERT OR REPLACE INTO store_settings (key, value) VALUES (?, ?)", store_meta)

    # Seed an Initial Order
    order_id = "GAL-9401"
    now = int(time.time() * 1000) - 3600000 * 2
    cursor.execute("""
    INSERT OR REPLACE INTO orders (
        id, order_number, timestamp, customer_name, customer_phone, table_number, order_type,
        subtotal, tax, discount, discount_code, total, payment_method, status, cashier_name, notes
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, (
        order_id, "GAL-9401", now, "Sophea Meng", "012 345 678", "Table 03", "Dine-in",
        9.00, 0.45, 0.0, None, 9.45, "Card", "Completed", "Barista Da", "Less sweet on drinks"
    ))

    # Items for initial order
    items = [
        (order_id, "egg-01", "Cafe Egg Cream", 2.25, 2, 4.50, json.dumps(["Regular (16 oz)", "Less Sweet (75%)", "Regular Ice"])),
        (order_id, "bak-02", "Red Velvet Cream Cheese Cookie", 2.25, 2, 4.50, json.dumps([]))
    ]
    cursor.executemany("""
    INSERT INTO order_items (order_id, product_id, product_name, price, qty, subtotal, modifiers_json)
    VALUES (?, ?, ?, ?, ?, ?, ?)
    """, items)

    conn.commit()
    conn.close()
    print("Database seeding successfully completed!")

if __name__ == "__main__":
    seed_db()
