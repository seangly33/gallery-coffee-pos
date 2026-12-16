import os
import re
import sys
import time
import json
import secrets
import sqlite3
from collections import defaultdict
from functools import wraps
from flask import Flask, request, jsonify, send_from_directory, abort, g
from flask_cors import CORS

sys.path.append(os.path.dirname(os.path.abspath(__file__)))
from db import get_db, init_db, hash_pin, verify_pin, hash_token, log_audit

BASE_DIR = os.path.realpath(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SESSION_TTL_SECONDS = 12 * 60 * 60  # 12-hour shift session

# Allowed static roots and blocked sensitive paths/extensions
ALLOWED_STATIC_PREFIXES = ("assets/", "css/", "js/")
ALLOWED_ROOT_FILES = {"index.html", "manifest.json", "sw.js", "favicon.ico"}
BLOCKED_PATH_PREFIXES = ("database", "backend", "tools", ".venv", ".git", "scratch", "__pycache__")
BLOCKED_EXTENSIONS = (".db", ".sqlite", ".sqlite3", ".py", ".pyc", ".env", ".sh", ".log", ".bak")

# In-memory sliding-window rate limiter for PIN authentication attempts
_PIN_RATE_WINDOW_SEC = 60
_PIN_MAX_FAILURES = 5
_pin_failures = defaultdict(list)

app = Flask(__name__, static_folder=None)
CORS(
    app,
    supports_credentials=True,
    origins=[
        re.compile(r"^https?://(localhost|127\.0\.0\.1)(:\d+)?$"),
        re.compile(r"^https?://(192\.168\.\d+\.\d+|10\.\d+\.\d+\.\d+|172\.(1[6-9]|2\d|3[0-1])\.\d+\.\d+)(:\d+)?$"),
    ],
)

def _client_ip():
    return (request.headers.get("X-Forwarded-For") or request.remote_addr or "127.0.0.1").split(",")[0].strip()

def _check_pin_rate_limit(ip: str):
    now = time.time()
    recent = [ts for ts in _pin_failures[ip] if now - ts < _PIN_RATE_WINDOW_SEC]
    _pin_failures[ip] = recent
    if len(recent) >= _PIN_MAX_FAILURES:
        retry_after = max(1, int(_PIN_RATE_WINDOW_SEC - (now - recent[0])))
        return False, retry_after
    return True, 0

def _record_pin_failure(ip: str):
    _pin_failures[ip].append(time.time())

def _clear_pin_failures(ip: str):
    _pin_failures.pop(ip, None)

def _extract_token():
    auth_header = request.headers.get("Authorization", "")
    if auth_header.startswith("Bearer "):
        return auth_header[7:].strip()
    return (request.cookies.get("gallery_pos_session") or "").strip()

def get_current_staff():
    token = _extract_token()
    if not token:
        return None
    token_h = hash_token(token)
    now = int(time.time())
    conn = get_db()
    c = conn.cursor()
    c.execute("""
        SELECT s.token_hash, s.expires_at, u.id, u.name, u.khmer_name, u.role, u.initials, u.is_active
        FROM staff_sessions s
        JOIN staff_users u ON u.id = s.staff_id
        WHERE s.token_hash = ?
    """, (token_h,))
    row = c.fetchone()
    if not row or not row["is_active"] or row["expires_at"] < now:
        if row:
            c.execute("DELETE FROM staff_sessions WHERE token_hash = ?", (token_h,))
            conn.commit()
        conn.close()
        return None
    c.execute("UPDATE staff_sessions SET last_seen = ? WHERE token_hash = ?", (now, token_h))
    conn.commit()
    conn.close()
    return {
        "id": row["id"],
        "name": row["name"],
        "khmer_name": row["khmer_name"],
        "role": row["role"],
        "initials": row["initials"],
        "expires_at": row["expires_at"],
    }

def require_roles(*roles):
    def decorator(fn):
        @wraps(fn)
        def wrapper(*args, **kwargs):
            staff = get_current_staff()
            if not staff:
                return jsonify({"error": "Authentication required", "code": "AUTH_REQUIRED"}), 401
            if roles and staff["role"] not in roles:
                return jsonify({"error": "Manager or Admin role required", "code": "FORBIDDEN"}), 403
            g.current_staff = staff
            return fn(*args, **kwargs)
        return wrapper
    return decorator

@app.after_request
def add_security_headers(response):
    response.headers["Cache-Control"] = "no-cache, no-store, must-revalidate"
    response.headers["Pragma"] = "no-cache"
    response.headers["Expires"] = "0"
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["X-Frame-Options"] = "DENY"
    response.headers["Referrer-Policy"] = "strict-origin-when-cross-origin"
    response.headers["Permissions-Policy"] = "camera=(), microphone=(), geolocation=()"
    response.headers["Content-Security-Policy"] = (
        "default-src 'self'; "
        "script-src 'self' 'unsafe-inline'; "
        "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; "
        "font-src 'self' https://fonts.gstatic.com data:; "
        "img-src 'self' data: blob:; "
        "connect-src 'self'; "
        "frame-ancestors 'none'; "
        "base-uri 'self'"
    )
    return response

# Ensure DB is initialized (non-destructive)
init_db()

# =========================================================
# Static Web App Routes (Hardened — Blocks DB/Backend Files)
# =========================================================
@app.route("/")
def index():
    return send_from_directory(BASE_DIR, "index.html")

@app.route("/<path:path>")
def static_files(path):
    cleaned = path.replace("\\", "/").lstrip("/")
    parts = [p for p in cleaned.split("/") if p]
    if not parts:
        return send_from_directory(BASE_DIR, "index.html")

    # Block dotfiles, parent traversal, sensitive directories & extensions
    lower_cleaned = cleaned.lower()
    if any(p.startswith(".") or p == ".." for p in parts):
        abort(403)
    if parts[0].lower() in BLOCKED_PATH_PREFIXES:
        abort(403)
    if any(lower_cleaned.endswith(ext) for ext in BLOCKED_EXTENSIONS):
        abort(403)

    # Allow only explicit safe root files or whitelisted frontend folders
    is_allowed_root = len(parts) == 1 and parts[0] in ALLOWED_ROOT_FILES
    is_allowed_asset = any(cleaned.startswith(prefix) for prefix in ALLOWED_STATIC_PREFIXES)
    if not (is_allowed_root or is_allowed_asset):
        # SPA fallback only for non-file navigation routes
        if "." in parts[-1]:
            abort(404)
        return send_from_directory(BASE_DIR, "index.html")

    full_path = os.path.realpath(os.path.join(BASE_DIR, cleaned))
    if os.path.commonpath([BASE_DIR, full_path]) != BASE_DIR:
        abort(403)
    if os.path.isfile(full_path):
        return send_from_directory(BASE_DIR, cleaned)
    abort(404)

# =========================================================
# Staff PIN Authentication, RBAC & Security Audit Routes
# =========================================================
@app.route("/api/auth/staff", methods=["GET"])
def api_auth_staff():
    conn = get_db()
    c = conn.cursor()
    c.execute("""
        SELECT id, name, khmer_name, role, initials
        FROM staff_users
        WHERE is_active = 1
        ORDER BY CASE role WHEN 'admin' THEN 1 WHEN 'manager' THEN 2 ELSE 3 END, name ASC
    """)
    rows = [dict(r) for r in c.fetchall()]
    conn.close()
    return jsonify(rows)

@app.route("/api/auth/login", methods=["POST"])
def api_auth_login():
    ip = _client_ip()
    allowed, retry_after = _check_pin_rate_limit(ip)
    if not allowed:
        return jsonify({
            "error": f"Too many failed PIN attempts. Try again in {retry_after}s.",
            "retry_after": retry_after
        }), 429

    data = request.get_json(silent=True) or {}
    staff_id = (data.get("staff_id") or "").strip()
    pin = str(data.get("pin") or "").strip()

    if not re.fullmatch(r"\d{4,6}", pin):
        return jsonify({"error": "PIN must be 4 to 6 digits"}), 400

    conn = get_db()
    c = conn.cursor()
    matched = None

    if staff_id:
        c.execute("SELECT * FROM staff_users WHERE id = ? AND is_active = 1", (staff_id,))
        row = c.fetchone()
        if row and verify_pin(pin, row["pin_salt"], row["pin_hash"]):
            matched = row
    else:
        c.execute("SELECT * FROM staff_users WHERE is_active = 1")
        for row in c.fetchall():
            if verify_pin(pin, row["pin_salt"], row["pin_hash"]):
                matched = row
                break

    if not matched:
        conn.close()
        _record_pin_failure(ip)
        log_audit("LOGIN_FAILED", staff_id=staff_id or None, target=staff_id or "pin", details="Invalid PIN attempt", ip_address=ip)
        return jsonify({"error": "Invalid Staff PIN"}), 401

    _clear_pin_failures(ip)
    raw_token = secrets.token_urlsafe(32)
    token_h = hash_token(raw_token)
    now = int(time.time())
    expires_at = now + SESSION_TTL_SECONDS

    c.execute("DELETE FROM staff_sessions WHERE expires_at < ?", (now,))
    c.execute("""
        INSERT INTO staff_sessions (token_hash, staff_id, role, created_at, expires_at, last_seen)
        VALUES (?, ?, ?, ?, ?, ?)
    """, (token_h, matched["id"], matched["role"], now, expires_at, now))
    conn.commit()
    conn.close()

    staff_payload = {
        "id": matched["id"],
        "name": matched["name"],
        "khmer_name": matched["khmer_name"],
        "role": matched["role"],
        "initials": matched["initials"],
        "expires_at": expires_at,
    }
    log_audit("LOGIN", staff_id=matched["id"], staff_name=matched["name"], role=matched["role"], target="terminal", details="Staff unlocked POS terminal", ip_address=ip)

    resp = jsonify({"success": True, "token": raw_token, "staff": staff_payload})
    resp.set_cookie(
        "gallery_pos_session",
        raw_token,
        max_age=SESSION_TTL_SECONDS,
        httponly=True,
        samesite="Lax",
        secure=request.is_secure,
    )
    return resp

@app.route("/api/auth/me", methods=["GET"])
def api_auth_me():
    staff = get_current_staff()
    if not staff:
        return jsonify({"authenticated": False}), 401
    return jsonify({"authenticated": True, "staff": staff})

@app.route("/api/auth/logout", methods=["POST"])
def api_auth_logout():
    token = _extract_token()
    staff = get_current_staff()
    if token:
        conn = get_db()
        c = conn.cursor()
        c.execute("DELETE FROM staff_sessions WHERE token_hash = ?", (hash_token(token),))
        conn.commit()
        conn.close()
    if staff:
        log_audit("LOGOUT", staff_id=staff["id"], staff_name=staff["name"], role=staff["role"], target="terminal", details="Terminal locked / signed out", ip_address=_client_ip())
    resp = jsonify({"success": True})
    resp.delete_cookie("gallery_pos_session")
    return resp

@app.route("/api/auth/verify-manager", methods=["POST"])
def api_auth_verify_manager():
    ip = _client_ip()
    allowed, retry_after = _check_pin_rate_limit(ip)
    if not allowed:
        return jsonify({"approved": False, "error": f"Locked for {retry_after}s due to failed attempts", "retry_after": retry_after}), 429

    data = request.get_json(silent=True) or {}
    pin = str(data.get("pin") or "").strip()
    action = str(data.get("action") or "SENSITIVE_ACTION")[:60]
    details = str(data.get("details") or "")[:240]

    if not re.fullmatch(r"\d{4,6}", pin):
        return jsonify({"approved": False, "error": "PIN must be 4 to 6 digits"}), 400

    conn = get_db()
    c = conn.cursor()
    c.execute("SELECT * FROM staff_users WHERE is_active = 1 AND role IN ('admin', 'manager')")
    approver = None
    for row in c.fetchall():
        if verify_pin(pin, row["pin_salt"], row["pin_hash"]):
            approver = row
            break
    conn.close()

    if not approver:
        _record_pin_failure(ip)
        log_audit("MANAGER_APPROVAL_FAILED", target=action, details=details or "Invalid manager PIN", ip_address=ip)
        return jsonify({"approved": False, "error": "Invalid Manager/Admin PIN"}), 403

    _clear_pin_failures(ip)
    log_audit(
        "MANAGER_APPROVAL",
        staff_id=approver["id"],
        staff_name=approver["name"],
        role=approver["role"],
        target=action,
        details=details,
        ip_address=ip,
    )
    return jsonify({
        "approved": True,
        "approver": {
            "id": approver["id"],
            "name": approver["name"],
            "khmer_name": approver["khmer_name"],
            "role": approver["role"],
        },
    })

@app.route("/api/auth/change-pin", methods=["POST"])
@require_roles("admin", "manager", "cashier")
def api_auth_change_pin():
    staff = g.current_staff
    data = request.get_json(silent=True) or {}
    target_id = (data.get("staff_id") or staff["id"]).strip()
    current_pin = str(data.get("current_pin") or "").strip()
    new_pin = str(data.get("new_pin") or "").strip()

    if target_id != staff["id"] and staff["role"] != "admin":
        return jsonify({"error": "Only Admin can change another staff member's PIN"}), 403
    if not re.fullmatch(r"\d{4,6}", new_pin):
        return jsonify({"error": "New PIN must be 4 to 6 digits"}), 400

    conn = get_db()
    c = conn.cursor()
    c.execute("SELECT * FROM staff_users WHERE id = ? AND is_active = 1", (target_id,))
    row = c.fetchone()
    if not row:
        conn.close()
        return jsonify({"error": "Staff member not found"}), 404

    if target_id == staff["id"] and not verify_pin(current_pin, row["pin_salt"], row["pin_hash"]):
        conn.close()
        return jsonify({"error": "Current PIN is incorrect"}), 401

    new_salt, new_hash = hash_pin(new_pin)
    c.execute("UPDATE staff_users SET pin_salt = ?, pin_hash = ? WHERE id = ?", (new_salt, new_hash, target_id))
    conn.commit()
    conn.close()

    log_audit("PIN_CHANGED", staff_id=staff["id"], staff_name=staff["name"], role=staff["role"], target=target_id, details="Staff PIN updated", ip_address=_client_ip())
    return jsonify({"success": True})

@app.route("/api/security/audit", methods=["GET"])
@require_roles("admin", "manager")
def api_get_audit_logs():
    try:
        limit = max(1, min(200, int(request.args.get("limit", 50))))
    except (TypeError, ValueError):
        limit = 50
    conn = get_db()
    c = conn.cursor()
    c.execute("SELECT * FROM audit_logs ORDER BY timestamp DESC LIMIT ?", (limit,))
    rows = [dict(r) for r in c.fetchall()]
    conn.close()
    return jsonify(rows)

@app.route("/api/security/audit", methods=["POST"])
def api_post_audit_log():
    staff = get_current_staff()
    data = request.get_json(silent=True) or {}
    action = str(data.get("action") or "POS_EVENT").strip()[:60]
    target = str(data.get("target") or "").strip()[:120]
    details = str(data.get("details") or "").strip()[:300]
    log_audit(
        action,
        staff_id=staff["id"] if staff else None,
        staff_name=staff["name"] if staff else data.get("staff_name"),
        role=staff["role"] if staff else None,
        target=target,
        details=details,
        ip_address=_client_ip(),
    )
    return jsonify({"success": True}), 201

# =========================================================
# REST API Routes
# =========================================================

# 1. Health & DB Status
@app.route("/api/status", methods=["GET"])
def api_status():
    conn = get_db()
    c = conn.cursor()
    c.execute("SELECT COUNT(*) FROM products WHERE is_active = 1")
    prod_cnt = c.fetchone()[0]
    c.execute("SELECT COUNT(*) FROM orders")
    order_cnt = c.fetchone()[0]
    conn.close()
    return jsonify({
        "status": "online",
        "system": "Gallery Coffee & Bakery POS Backend",
        "database": "SQLite3",
        "security": "PBKDF2-PIN + RBAC + CSP",
        "product_count": prod_cnt,
        "order_count": order_cnt,
        "time": int(time.time())
    })

# 2. Categories
@app.route("/api/categories", methods=["GET"])
def api_get_categories():
    conn = get_db()
    c = conn.cursor()
    c.execute("SELECT * FROM categories ORDER BY display_order ASC")
    rows = [dict(r) for r in c.fetchall()]
    conn.close()
    return jsonify(rows)

# 3. Products
@app.route("/api/products", methods=["GET"])
def api_get_products():
    category = request.args.get("category")
    search = request.args.get("search")
    
    conn = get_db()
    c = conn.cursor()
    
    query = "SELECT * FROM products WHERE is_active = 1"
    params = []
    
    if category and category != "all":
        query += " AND category_id = ?"
        params.append(category)
        
    if search:
        query += " AND (name LIKE ? OR khmer_name LIKE ? OR description LIKE ?)"
        term = f"%{search}%"
        params.extend([term, term, term])
        
    query += " ORDER BY id ASC"
    c.execute(query, params)
    
    rows = []
    for r in c.fetchall():
        d = dict(r)
        d["customizable"] = bool(d["customizable"])
        d["has_milk"] = bool(d["has_milk"])
        d["has_ice"] = bool(d["has_ice"])
        d["category"] = d["category_id"]
        d["khmerName"] = d.get("khmer_name")
        rows.append(d)
        
    conn.close()
    return jsonify(rows)

@app.route("/api/products/<product_id>", methods=["GET"])
def api_get_product(product_id):
    conn = get_db()
    c = conn.cursor()
    c.execute("SELECT * FROM products WHERE id = ?", (product_id,))
    row = c.fetchone()
    conn.close()
    if not row:
        return jsonify({"error": "Product not found"}), 404
    d = dict(row)
    d["customizable"] = bool(d["customizable"])
    d["has_milk"] = bool(d["has_milk"])
    d["has_ice"] = bool(d["has_ice"])
    return jsonify(d)

@app.route("/api/products/<product_id>", methods=["PUT"])
@require_roles("admin", "manager")
def api_update_product(product_id):
    data = request.get_json(silent=True) or {}
    price = data.get("price")
    stock_qty = data.get("stock_qty")
    if price is not None:
        try:
            price = float(price)
            if price < 0 or price > 10000:
                return jsonify({"error": "Invalid price value"}), 400
        except (TypeError, ValueError):
            return jsonify({"error": "Price must be a number"}), 400
    if stock_qty is not None:
        try:
            stock_qty = int(stock_qty)
            if stock_qty < 0 or stock_qty > 100000:
                return jsonify({"error": "Invalid stock quantity"}), 400
        except (TypeError, ValueError):
            return jsonify({"error": "Stock quantity must be an integer"}), 400

    conn = get_db()
    c = conn.cursor()
    
    c.execute("""
    UPDATE products SET
        price = COALESCE(?, price),
        stock_qty = COALESCE(?, stock_qty),
        name = COALESCE(?, name),
        description = COALESCE(?, description)
    WHERE id = ?
    """, (price, stock_qty, data.get("name"), data.get("description"), product_id))
    
    conn.commit()
    conn.close()
    staff = g.current_staff
    log_audit("PRODUCT_UPDATED", staff_id=staff["id"], staff_name=staff["name"], role=staff["role"], target=product_id, details=json.dumps({"price": price, "stock_qty": stock_qty}), ip_address=_client_ip())
    return jsonify({"success": True, "id": product_id})

# 4. Orders
@app.route("/api/orders", methods=["GET"])
def api_get_orders():
    try:
        limit = max(1, min(500, int(request.args.get("limit", 50))))
    except (TypeError, ValueError):
        limit = 50
    status = request.args.get("status")
    
    conn = get_db()
    c = conn.cursor()
    
    query = "SELECT * FROM orders"
    params = []
    if status:
        query += " WHERE status = ?"
        params.append(status)
        
    query += " ORDER BY timestamp DESC LIMIT ?"
    params.append(limit)
    
    c.execute(query, params)
    orders = []
    order_rows = c.fetchall()
    
    for o in order_rows:
        od = dict(o)
        # Fetch items for each order
        c.execute("SELECT * FROM order_items WHERE order_id = ?", (od["id"],))
        items = []
        for ir in c.fetchall():
            item_dict = dict(ir)
            item_dict["modifiers"] = json.loads(item_dict.get("modifiers_json") or "[]")
            items.append(item_dict)
        od["items"] = items
        orders.append(od)
        
    conn.close()
    return jsonify(orders)

@app.route("/api/orders", methods=["POST"])
def api_create_order():
    data = request.get_json(silent=True) or {}
    items = data.get("items", [])
    
    if not isinstance(items, list) or not items:
        return jsonify({"error": "Cannot place order with no items"}), 400
    if len(items) > 200:
        return jsonify({"error": "Too many items in a single order"}), 400

    # Validate each item and compute server-verified subtotal
    validated_items = []
    computed_subtotal = 0.0
    for it in items:
        if not isinstance(it, dict):
            return jsonify({"error": "Malformed item entry"}), 400
        try:
            price = float(it.get("price") or it.get("unit_price") or 0.0)
            qty = int(it.get("qty", 1))
        except (TypeError, ValueError):
            return jsonify({"error": "Invalid item price or quantity"}), 400
        if price < 0 or price > 10000 or qty < 1 or qty > 500:
            return jsonify({"error": "Item price or quantity out of allowed bounds"}), 400
        item_sub = round(price * qty, 2)
        computed_subtotal += item_sub
        validated_items.append((
            str(it.get("product_id") or it.get("id") or "custom")[:64],
            str(it.get("name") or it.get("product_name") or "Item")[:140],
            price,
            qty,
            item_sub,
            json.dumps(it.get("modifiers", []) if isinstance(it.get("modifiers", []), list) else []),
        ))

    try:
        subtotal = round(max(0.0, float(data.get("subtotal", computed_subtotal))), 2)
        tax = round(max(0.0, float(data.get("tax", 0.0))), 2)
        discount = round(max(0.0, float(data.get("discount", 0.0))), 2)
    except (TypeError, ValueError):
        return jsonify({"error": "Invalid financial values"}), 400

    if discount > subtotal + 0.01:
        discount = subtotal
    total = round(max(0.0, subtotal + tax - discount), 2)

    staff = get_current_staff()
    conn = get_db()
    c = conn.cursor()
    
    # Generate sequential Order ID
    c.execute("SELECT COUNT(*) FROM orders")
    seq = c.fetchone()[0] + 9402
    order_id = f"GAL-{seq}"
    now = int(time.time() * 1000)
    
    discount_code = data.get("discount_code")
    payment_method = str(data.get("payment_method", "Cash"))[:40]
    customer_name = str(data.get("customer_name", "Guest"))[:100]
    customer_phone = str(data.get("customer_phone", ""))[:40]
    table_number = str(data.get("table_number", "Counter"))[:40]
    order_type = str(data.get("order_type", "Dine-in"))[:30]
    cashier_name = staff["name"] if staff else str(data.get("cashier_name", "Barista Da"))[:80]
    notes = str(data.get("notes", ""))[:300]
    
    # Insert Order
    c.execute("""
    INSERT INTO orders (
        id, order_number, timestamp, customer_name, customer_phone, table_number, order_type,
        subtotal, tax, discount, discount_code, total, payment_method, status, cashier_name, notes
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, (
        order_id, order_id, now, customer_name, customer_phone, table_number, order_type,
        subtotal, tax, discount, discount_code, total, payment_method, "Completed", cashier_name, notes
    ))
    
    # Insert Order Items & Update Product Stock
    for prod_id, prod_name, price, qty, item_subtotal, mods_json in validated_items:
        c.execute("""
        INSERT INTO order_items (order_id, product_id, product_name, price, qty, subtotal, modifiers_json)
        VALUES (?, ?, ?, ?, ?, ?, ?)
        """, (order_id, prod_id, prod_name, price, qty, item_subtotal, mods_json))
        
        # Decrement stock
        if prod_id != "custom":
            c.execute("UPDATE products SET stock_qty = MAX(0, stock_qty - ?) WHERE id = ?", (qty, prod_id))
            
    # Update or Create Customer Loyalty Points (+10 pts per $1 spent)
    if customer_phone:
        points_earned = int(total * 10)
        c.execute("SELECT id, points, total_spent, visit_count FROM customers WHERE phone = ?", (customer_phone,))
        cust = c.fetchone()
        if cust:
            c.execute("""
            UPDATE customers SET
                name = ?,
                points = points + ?,
                total_spent = total_spent + ?,
                visit_count = visit_count + 1,
                last_visit = ?
            WHERE phone = ?
            """, (customer_name, points_earned, total, int(time.time()), customer_phone))
        else:
            c.execute("""
            INSERT INTO customers (name, phone, points, total_spent, visit_count, created_at, last_visit)
            VALUES (?, ?, ?, ?, ?, ?, ?)
            """, (customer_name, customer_phone, points_earned, total, 1, int(time.time()), int(time.time())))

    conn.commit()
    conn.close()

    log_audit(
        "ORDER_CREATED",
        staff_id=staff["id"] if staff else None,
        staff_name=cashier_name,
        role=staff["role"] if staff else None,
        target=order_id,
        details=f"Total ${total:.2f} ({payment_method}, {order_type}, {table_number})",
        ip_address=_client_ip(),
    )
    
    return jsonify({
        "success": True,
        "order_id": order_id,
        "order_number": order_id,
        "timestamp": now,
        "total": total,
        "message": f"Order {order_id} recorded in SQLite database successfully."
    }), 201

@app.route("/api/orders/<order_id>", methods=["GET"])
def api_get_order(order_id):
    conn = get_db()
    c = conn.cursor()
    c.execute("SELECT * FROM orders WHERE id = ?", (order_id,))
    o = c.fetchone()
    if not o:
        conn.close()
        return jsonify({"error": "Order not found"}), 404
        
    od = dict(o)
    c.execute("SELECT * FROM order_items WHERE order_id = ?", (order_id,))
    items = []
    for ir in c.fetchall():
        item_dict = dict(ir)
        item_dict["modifiers"] = json.loads(item_dict.get("modifiers_json") or "[]")
        items.append(item_dict)
    od["items"] = items
    conn.close()
    return jsonify(od)

@app.route("/api/orders/<order_id>/status", methods=["PATCH"])
def api_update_order_status(order_id):
    data = request.get_json() or {}
    new_status = data.get("status")
    if not new_status:
        return jsonify({"error": "Missing status"}), 400
        
    conn = get_db()
    c = conn.cursor()
    c.execute("UPDATE orders SET status = ? WHERE id = ?", (new_status, order_id))
    conn.commit()
    conn.close()
    return jsonify({"success": True, "id": order_id, "status": new_status})

# 5. Live Analytics Dashboard
@app.route("/api/analytics", methods=["GET"])
def api_analytics():
    conn = get_db()
    c = conn.cursor()
    
    # Total Revenue & Orders
    c.execute("SELECT COUNT(*), COALESCE(SUM(total), 0), COALESCE(AVG(total), 0) FROM orders")
    total_orders, total_rev, avg_ticket = c.fetchone()
    
    # Payment Method Breakdown
    c.execute("SELECT payment_method, COUNT(*), COALESCE(SUM(total), 0) FROM orders GROUP BY payment_method")
    payment_breakdown = [{"method": r[0], "count": r[1], "total": round(r[2], 2)} for r in c.fetchall()]
    
    # Top 5 Best Selling Drinks
    c.execute("""
    SELECT product_name, SUM(qty) as total_qty, SUM(subtotal) as total_sales
    FROM order_items
    GROUP BY product_name
    ORDER BY total_qty DESC
    LIMIT 5
    """)
    top_drinks = [{"name": r[0], "qty": r[1], "sales": round(r[2], 2)} for r in c.fetchall()]
    
    # Recent Orders
    c.execute("SELECT id, timestamp, customer_name, total, payment_method, status FROM orders ORDER BY timestamp DESC LIMIT 6")
    recent = [dict(r) for r in c.fetchall()]
    
    conn.close()
    return jsonify({
        "total_revenue": round(total_rev, 2),
        "total_orders": total_orders,
        "average_ticket": round(avg_ticket, 2),
        "payment_breakdown": payment_breakdown,
        "top_drinks": top_drinks,
        "recent_orders": recent
    })

# 6. Customers & Loyalty
@app.route("/api/customers", methods=["GET"])
def api_get_customers():
    conn = get_db()
    c = conn.cursor()
    c.execute("SELECT * FROM customers ORDER BY points DESC")
    rows = [dict(r) for r in c.fetchall()]
    conn.close()
    return jsonify(rows)

@app.route("/api/customers", methods=["POST"])
def api_add_customer():
    data = request.get_json() or {}
    name = data.get("name")
    phone = data.get("phone")
    if not name or not phone:
        return jsonify({"error": "Name and phone required"}), 400
        
    conn = get_db()
    c = conn.cursor()
    try:
        c.execute("""
        INSERT INTO customers (name, phone, points, total_spent, visit_count, created_at, last_visit)
        VALUES (?, ?, 50, 0.0, 1, ?, ?)
        """, (name, phone, int(time.time()), int(time.time())))
        conn.commit()
        cust_id = c.lastrowid
        conn.close()
        return jsonify({"success": True, "id": cust_id, "name": name, "points": 50}), 201
    except sqlite3.IntegrityError:
        conn.close()
        return jsonify({"error": "Phone already exists"}), 409

# 7. Promo Validation
@app.route("/api/promos/validate", methods=["POST"])
def api_validate_promo():
    data = request.get_json() or {}
    code = (data.get("code") or "").strip().upper()
    
    PROMOS = {
        "GALLERY10": {"discount_pct": 10, "label": "10% Gallery Loyalty Promo"},
        "SWEET20": {"discount_pct": 20, "label": "20% Sweet Potato Series Discount"},
        "MATCHA15": {"discount_pct": 15, "label": "15% Matcha Series Promo"},
        "STAFF": {"discount_pct": 30, "label": "30% Gallery Team Privilege"}
    }
    
    if code in PROMOS:
        return jsonify({"valid": True, "code": code, **PROMOS[code]})
    return jsonify({"valid": False, "message": "Invalid or expired promo code"}), 400

# 8. Purchases & Raw Inventory (Shop Buy & Sell Commerce)
@app.route("/api/purchases", methods=["GET"])
def api_get_purchases():
    conn = get_db()
    c = conn.cursor()
    c.execute("SELECT * FROM purchases ORDER BY purchase_date DESC")
    rows = [dict(r) for r in c.fetchall()]
    conn.close()
    return jsonify(rows)

@app.route("/api/purchases", methods=["POST"])
def api_add_purchase():
    data = request.get_json(silent=True) or {}
    item_name = str(data.get("item_name") or "").strip()[:140]
    category = str(data.get("category", "supplies"))[:60]
    supplier = str(data.get("supplier", "Local Wholesale"))[:100]
    try:
        qty = float(data.get("qty", 1))
        unit_cost = float(data.get("unit_cost", 0))
    except (TypeError, ValueError):
        return jsonify({"error": "Invalid quantity or unit cost"}), 400
    if not item_name:
        return jsonify({"error": "Item name is required"}), 400
    if qty <= 0 or qty > 100000 or unit_cost < 0 or unit_cost > 100000:
        return jsonify({"error": "Quantity or unit cost out of bounds"}), 400
    unit = str(data.get("unit", "pcs"))[:24]
    total_cost = round(qty * unit_cost, 2)
    payment_method = str(data.get("payment_method", "Cash"))[:40]
    notes = str(data.get("notes", ""))[:300]

    pid = f"PUR-{int(time.time() * 1000) % 1000000}"
    now_str = time.strftime("%Y-%m-%d %H:%M:%S")

    conn = get_db()
    c = conn.cursor()
    c.execute("""
        INSERT INTO purchases (id, item_name, category, supplier, qty, unit, unit_cost, total_cost, purchase_date, payment_method, notes)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, (pid, item_name, category, supplier, qty, unit, unit_cost, total_cost, now_str, payment_method, notes))
    conn.commit()
    conn.close()

    staff = get_current_staff()
    log_audit(
        "PURCHASE_ADDED",
        staff_id=staff["id"] if staff else None,
        staff_name=staff["name"] if staff else None,
        role=staff["role"] if staff else None,
        target=pid,
        details=f"{item_name} x{qty} {unit} (${total_cost:.2f})",
        ip_address=_client_ip(),
    )

    return jsonify({"success": True, "id": pid, "total_cost": total_cost}), 201

@app.route("/api/inventory", methods=["GET"])
def api_get_inventory():
    conn = get_db()
    c = conn.cursor()
    c.execute("SELECT * FROM inventory_items ORDER BY category, name")
    rows = [dict(r) for r in c.fetchall()]
    conn.close()
    return jsonify(rows)

@app.route("/api/commerce/summary", methods=["GET"])
def api_get_commerce_summary():
    conn = get_db()
    c = conn.cursor()
    
    # 1. Total Sales (Sell)
    c.execute("SELECT COALESCE(SUM(total), 0), COUNT(*) FROM orders")
    row_sell = c.fetchone()
    total_sales = float(row_sell[0])
    total_orders = int(row_sell[1])

    # 2. Total Purchases (Buy)
    c.execute("SELECT COALESCE(SUM(total_cost), 0), COUNT(*) FROM purchases")
    row_buy = c.fetchone()
    total_purchases = float(row_buy[0])
    total_buy_count = int(row_buy[1])

    net_profit = total_sales - total_purchases
    margin_pct = round((net_profit / total_sales * 100), 1) if total_sales > 0 else 0

    # Low stock items count
    c.execute("SELECT COUNT(*) FROM inventory_items WHERE stock_qty <= min_threshold")
    low_stock_count = c.fetchone()[0]

    conn.close()
    return jsonify({
        "total_sales": round(total_sales, 2),
        "total_orders": total_orders,
        "total_purchases": round(total_purchases, 2),
        "total_buy_count": total_buy_count,
        "net_profit": round(net_profit, 2),
        "margin_pct": margin_pct,
        "low_stock_count": low_stock_count
    })

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 8080))
    print(f"Starting Gallery POS Backend Server on http://0.0.0.0:{port}")
    app.run(host="0.0.0.0", port=port, debug=False)
