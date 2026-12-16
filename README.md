# Gallery Coffee & Bakery By Da - Enterprise POS & SQLite Backend System ☕

A complete, production-ready Point of Sale (POS) system and REST backend custom built for **Gallery Coffee & Bakery By Da** (Phnom Penh, Cambodia). Designed with a **porcelain white and crimson red** visual identity, real photographic drinks with transparent cutouts, Cambodian Riel (KHR) currency integration, and an ACID-compliant **SQLite3 + Flask** backend.

---

## ✨ System Architecture & Highlights

```
┌────────────────────────────────────────────────────────┐
│               Frontend POS Terminal UI                 │
│  - Vanilla HTML5 / Modern CSS Design System / ES Modules│
│  - 41 Isolated Transparent Drink Cutouts (No posters)  │
│  - Official Red Gallery Coffee & Bakery Logo           │
│  - Dual Currency (USD $ + KHR ៛ @ 4,100 riel)          │
│  - Web Audio API Sound Engine (Tactile feedback)       │
└──────────────────────────┬─────────────────────────────┘
                           │ HTTP / REST API (Port 8080)
┌──────────────────────────▼─────────────────────────────┐
│                 Python Flask Backend                   │
│  - Static Asset & Web App Hosting                      │
│  - REST Endpoints: /api/products, /api/orders,         │
│    /api/analytics, /api/customers, /api/status         │
│  - Automated Stock Decrementing                        │
│  - Customer Loyalty Rewards Engine (+10 pts / $1)      │
└──────────────────────────┬─────────────────────────────┘
                           │ SQLite3 Connection
┌──────────────────────────▼─────────────────────────────┐
│            SQLite Database (gallery_pos.db)            │
│  - Tables: categories, products, orders, order_items,  │
│    customers, store_settings                           │
└────────────────────────────────────────────────────────┘
```

---

## 📸 Menu & Cutout Pipeline

1. **Precision Transparent Cutouts (`tools/extract_all_perfect_cutouts.py`)**:
   - Ray-casting boundary isolation separating drinks from promotional poster graphics.
   - Individual category-tuned background color filters (`bg_coffee`, `bg_eggcream`, `bg_matcha`, `bg_sweetpotato`, `bg_frappe`, `bg_macchiato`, `bg_christmas`, `bg_top10`, `bg_event`).
   - 3-pixel perimeter erosion (`MinFilter(3)`) and Gaussian anti-aliasing (`GaussianBlur(1.0)`).
   - 41 distinct PNG drink assets with transparent backgrounds in `assets/drinks/*.png`.
2. **Gallery Bakery Items**:
   - Red Berry Danish Croissant, Red Velvet Cream Cheese Cookie, Butter Croissant, Chocolate Fudge Brownie, Blueberry Cream Cheese Danish.
3. **Floating 3D Cup Presentation**:
   - Radial ambient backdrop on cards with subtle directional drop-shadow (`drop-shadow(0 8px 12px rgba(0,0,0,0.12))`) and smooth hover lift.

---

## 🗄️ SQLite Database Schema (`database/gallery_pos.db`)

- **`categories`**: `id`, `name`, `display_order`
- **`products`**: `id`, `name`, `khmer_name`, `category_id`, `price`, `description`, `image`, `badge`, `customizable`, `has_milk`, `has_ice`, `color`, `stock_qty`, `is_active`
- **`orders`**: `id`, `order_number`, `timestamp`, `customer_name`, `customer_phone`, `table_number`, `order_type`, `subtotal`, `tax`, `discount`, `discount_code`, `total`, `payment_method`, `status`, `cashier_name`, `notes`
- **`order_items`**: `id`, `order_id`, `product_id`, `product_name`, `price`, `qty`, `subtotal`, `modifiers_json`
- **`customers`**: `id`, `name`, `phone`, `points`, `total_spent`, `visit_count`, `created_at`, `last_visit`
- **`store_settings`**: Key-value store for store metadata, tax rates, and exchange rates.

---

## 🔌 REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/status` | System health, database engine, product & order counts |
| `GET` | `/api/categories` | List all menu categories |
| `GET` | `/api/products` | Retrieve active products (supports `?category=` and `?search=`) |
| `GET` | `/api/products/<id>` | Product details |
| `PUT` | `/api/products/<id>` | Update price or stock level |
| `GET` | `/api/orders` | Fetch recent order history with items |
| `POST` | `/api/orders` | Create order, decrement inventory, and award loyalty points |
| `GET` | `/api/orders/<id>` | Fetch single order details |
| `PATCH`| `/api/orders/<id>/status` | Update status (Pending, Preparing, Completed, Cancelled) |
| `GET` | `/api/analytics` | Real-time sales metrics, payment distribution, and top 5 items |
| `GET` | `/api/customers` | List registered loyalty customers |
| `POST`| `/api/customers` | Register new customer |
| `POST`| `/api/promos/validate` | Validate coupon codes (`WELCOME10`, `VELVET20`, `COFFEE5`, `STAFF`) |

---

## 🚀 Running the System

To launch both the web frontend and SQLite REST API server on port 8080:

```bash
# Activate python environment
source .venv/bin/activate

# Run the Flask backend
python3 backend/server.py
```

Then open your browser to **[http://localhost:8080](http://localhost:8080)**.
The POS header will display `🟢 SQLite Online (43)` indicating live database synchronization.
