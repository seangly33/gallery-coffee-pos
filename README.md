# Gallery Coffee & Bakery POS (`ហ្គាឡឺរី កាហ្វេ`)

[![Python](https://img.shields.io/badge/Python-3.9%2B-3776AB?style=flat&logo=python&logoColor=white)](https://www.python.org/)
[![Flask](https://img.shields.io/badge/Backend-Flask_%2B_SQLite3-000000?style=flat&logo=flask)](https://flask.palletsprojects.com/)
[![PWA Ready](https://img.shields.io/badge/PWA-Offline_Capable-6F4528?style=flat)](manifest.json)
[![License: MIT](https://img.shields.io/badge/License-MIT-2d6a4f.svg)](LICENSE)

A full-stack **Point of Sale (POS)** terminal and REST API built for **Gallery Coffee & Bakery**, featuring bilingual **Khmer & English** support, dual-currency checkout (**USD `$` & KHR `៛`**), PIN-based role access control (**Owner / Manager / Cashier**), multi-theme switching, thermal receipt printing, and an ACID-compliant **Flask + SQLite3** backend.

---

## Key Features

- **Bilingual POS UI (`ខ្មែរ / EN`)**: Full Khmer (`Kantumruy Pro`) and English interface with real product photography and transparent drink cutouts.
- **Dual Currency & Checkout**: Automatic USD/KHR conversion, modifiers (size, sweetness, ice, milk, notes), promo codes, and thermal invoice layout.
- **Staff PIN RBAC Security**: PBKDF2-hashed staff PIN authentication for **Owner**, **Manager**, and **Cashier** roles with protected management routes.
- **Commerce & Inventory Hub**: Live sales analytics, order history, table floor plan, online/delivery order tracking, customer loyalty points, and stock decrementing.
- **Installable PWA**: Includes `manifest.json` and network-first service worker (`sw.js`) for tablet and desktop counter use.

---

## Project Structure

```text
gallery-coffee-pos/
├── index.html                  # Main POS terminal shell (PWA)
├── manifest.json               # Web App Manifest
├── sw.js                       # Service Worker (network-first app shell)
├── requirements.txt            # Python dependencies (Flask, Flask-CORS)
├── LICENSE                     # MIT License
├── README.md                   # Project documentation
├── .gitignore                  # Git ignore rules
├── backend/
│   ├── server.py               # Flask REST API & static file server (port 8080)
│   └── db.py                   # SQLite3 schema, PBKDF2 PIN auth & database seeder
├── css/
│   └── styles.css              # Multi-theme POS design system & print styles
├── js/
│   ├── api.js                  # REST API client
│   ├── app.js                  # POS state & UI controller
│   ├── audio.js                # Web Audio tactile sound feedback
│   ├── data.js                 # Menu catalog & store configuration
│   └── bundle.js               # Standalone browser bundle
├── assets/                     # Brand logos, icons, drink cutouts & food photos
├── database/                   # Local SQLite database directory (gitignored)
└── tools/                      # Image cutout, branding & bundle build scripts
```

---

## REST API Overview

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/status` | System health, DB engine, product & order counts |
| `GET` | `/api/categories` | List all menu categories |
| `GET` | `/api/products` | List active products (`?category=` & `?search=`) |
| `PUT` | `/api/products/<id>` | Update product price or stock level |
| `GET` | `/api/orders` | Recent order history with line items |
| `POST` | `/api/orders` | Create order, decrement stock & award loyalty points |
| `PATCH` | `/api/orders/<id>/status` | Update order status (`Pending`, `Preparing`, `Completed`, `Cancelled`) |
| `GET` | `/api/analytics` | Sales metrics, payment breakdown & top items |
| `GET` / `POST` | `/api/customers` | List or register loyalty customers |
| `POST` | `/api/promos/validate` | Validate discount promo codes |

---

## Getting Started

```bash
# 1. Clone the repository
git clone https://github.com/seangly33/gallery-coffee-pos.git
cd gallery-coffee-pos

# 2. Create and activate a virtual environment
python3 -m venv .venv
source .venv/bin/activate

# 3. Install Python dependencies
pip install -r requirements.txt

# 4. Initialize and seed the local SQLite database
python3 backend/db.py

# 5. Start the Flask POS server
python3 backend/server.py
```

Open **http://localhost:8080** in your browser.

---

## License

Released under the [MIT License](LICENSE) — © 2026 Soy Seangly.
