/**
 * Gallery Coffee & Bakery - Backend API Client
 * Connects the POS frontend directly to the SQLite3 Flask backend server.
 */

const API_BASE = window.location.origin;
const AUTH_TOKEN_KEY = "gallery_pos_auth_token";

function getAuthToken() {
  try {
    return sessionStorage.getItem(AUTH_TOKEN_KEY) || localStorage.getItem(AUTH_TOKEN_KEY) || "";
  } catch {
    return "";
  }
}

function setAuthToken(token) {
  try {
    if (token) {
      sessionStorage.setItem(AUTH_TOKEN_KEY, token);
      localStorage.setItem(AUTH_TOKEN_KEY, token);
    } else {
      sessionStorage.removeItem(AUTH_TOKEN_KEY);
      localStorage.removeItem(AUTH_TOKEN_KEY);
    }
  } catch {
    // ignore storage errors
  }
}

function authHeaders(extra = {}) {
  const headers = { ...extra };
  const token = getAuthToken();
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }
  return headers;
}

export const api = {
  getAuthToken,
  setAuthToken,

  async getStaffList() {
    try {
      const res = await fetch(`${API_BASE}/api/auth/staff`, { credentials: "same-origin" });
      if (!res.ok) throw new Error("Failed to fetch staff list");
      return await res.json();
    } catch (err) {
      console.warn("Failed to load staff list:", err);
      return null;
    }
  },

  async loginWithPin(pin, staffId = "") {
    try {
      const res = await fetch(`${API_BASE}/api/auth/login`, {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin, staff_id: staffId })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        return { success: false, status: res.status, error: data.error || "Invalid PIN", retry_after: data.retry_after };
      }
      if (data.token) setAuthToken(data.token);
      return { success: true, staff: data.staff, token: data.token };
    } catch (err) {
      return { success: false, offline: true, error: "Network error" };
    }
  },

  async getCurrentStaff() {
    try {
      const res = await fetch(`${API_BASE}/api/auth/me`, {
        credentials: "same-origin",
        headers: authHeaders()
      });
      if (!res.ok) return null;
      const data = await res.json();
      return data.authenticated ? data.staff : null;
    } catch {
      return null;
    }
  },

  async logout() {
    try {
      await fetch(`${API_BASE}/api/auth/logout`, {
        method: "POST",
        credentials: "same-origin",
        headers: authHeaders()
      });
    } catch {
      // ignore network error on lock
    } finally {
      setAuthToken("");
    }
  },

  async verifyManagerPin(pin, action = "SENSITIVE_ACTION", details = "") {
    try {
      const res = await fetch(`${API_BASE}/api/auth/verify-manager`, {
        method: "POST",
        credentials: "same-origin",
        headers: authHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({ pin, action, details })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        return { approved: false, status: res.status, error: data.error || "Invalid Manager PIN", retry_after: data.retry_after };
      }
      return { approved: true, approver: data.approver };
    } catch {
      return { approved: false, offline: true, error: "Network error" };
    }
  },

  async changePin(currentPin, newPin, staffId = "") {
    try {
      const res = await fetch(`${API_BASE}/api/auth/change-pin`, {
        method: "POST",
        credentials: "same-origin",
        headers: authHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({ current_pin: currentPin, new_pin: newPin, staff_id: staffId })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) return { success: false, error: data.error || "Failed to update PIN" };
      return { success: true };
    } catch {
      return { success: false, error: "Network error" };
    }
  },

  async getAuditLogs(limit = 40) {
    try {
      const res = await fetch(`${API_BASE}/api/security/audit?limit=${limit}`, {
        credentials: "same-origin",
        headers: authHeaders()
      });
      if (!res.ok) return null;
      return await res.json();
    } catch {
      return null;
    }
  },

  async logSecurityEvent(action, target = "", details = "") {
    try {
      await fetch(`${API_BASE}/api/security/audit`, {
        method: "POST",
        credentials: "same-origin",
        headers: authHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({ action, target, details })
      });
    } catch {
      // non-blocking
    }
  },
  /**
   * Check backend health and database connectivity
   */
  async getStatus() {
    try {
      const res = await fetch(`${API_BASE}/api/status`);
      if (!res.ok) throw new Error("Backend offline");
      return await res.json();
    } catch (err) {
      console.warn("Backend not available, using offline mode:", err);
      return null;
    }
  },

  /**
   * Fetch all menu products from SQLite database
   */
  async getProducts(category = "all", search = "") {
    try {
      const url = new URL(`${API_BASE}/api/products`);
      if (category && category !== "all") url.searchParams.set("category", category);
      if (search) url.searchParams.set("search", search);
      
      const res = await fetch(url.toString());
      if (!res.ok) throw new Error("Failed to fetch products from DB");
      return await res.json();
    } catch (err) {
      console.warn("Failed to load products from database, falling back to local dataset:", err);
      return null;
    }
  },

  /**
   * Fetch categories from SQLite database
   */
  async getCategories() {
    try {
      const res = await fetch(`${API_BASE}/api/categories`);
      if (!res.ok) throw new Error("Failed to fetch categories");
      return await res.json();
    } catch (err) {
      console.warn("Failed to load categories from database:", err);
      return null;
    }
  },

  /**
   * Post new customer order to SQLite database
   */
  async createOrder(orderPayload) {
    try {
      const res = await fetch(`${API_BASE}/api/orders`, {
        method: "POST",
        credentials: "same-origin",
        headers: authHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify(orderPayload)
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || "Order creation failed");
      }
      return await res.json();
    } catch (err) {
      console.error("Error creating order on backend:", err);
      return null;
    }
  },

  /**
   * Fetch order history from SQLite database
   */
  async getOrders(limit = 50, status = "") {
    try {
      const url = new URL(`${API_BASE}/api/orders`);
      url.searchParams.set("limit", limit);
      if (status) url.searchParams.set("status", status);
      
      const res = await fetch(url.toString());
      if (!res.ok) throw new Error("Failed to fetch order history");
      return await res.json();
    } catch (err) {
      console.warn("Failed to load orders from backend:", err);
      return null;
    }
  },

  /**
   * Fetch live sales analytics and metrics from SQLite
   */
  async getAnalytics() {
    try {
      const res = await fetch(`${API_BASE}/api/analytics`);
      if (!res.ok) throw new Error("Failed to fetch analytics");
      return await res.json();
    } catch (err) {
      console.warn("Failed to load analytics from backend:", err);
      return null;
    }
  },

  /**
   * Validate promo coupon
   */
  async validatePromo(code) {
    try {
      const res = await fetch(`${API_BASE}/api/promos/validate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code })
      });
      return await res.json();
    } catch (err) {
      return { valid: false, message: "Network error validating promo" };
    }
  },

  /**
   * Fetch customer list from SQLite database
   */
  async getCustomers() {
    try {
      const res = await fetch(`${API_BASE}/api/customers`);
      if (!res.ok) throw new Error("Failed to fetch customers");
      return await res.json();
    } catch (err) {
      console.warn("Failed to load customers from backend:", err);
      return null;
    }
  },

  /**
   * Create new customer in SQLite database
   */
  async createCustomer(data) {
    try {
      const res = await fetch(`${API_BASE}/api/customers`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || "Customer creation failed");
      }
      return await res.json();
    } catch (err) {
      console.error("Error creating customer:", err);
      return null;
    }
  },

  /**
   * Fetch Shop Buy & Sell Commerce Summary
   */
  async getCommerceSummary() {
    try {
      const res = await fetch(`${API_BASE}/api/commerce/summary`);
      if (!res.ok) throw new Error("Failed to fetch commerce summary");
      return await res.json();
    } catch (err) {
      console.warn("Failed to load commerce summary:", err);
      return null;
    }
  },

  /**
   * Fetch Purchases (Shop Buys)
   */
  async getPurchases() {
    try {
      const res = await fetch(`${API_BASE}/api/purchases`);
      if (!res.ok) throw new Error("Failed to fetch purchases");
      return await res.json();
    } catch (err) {
      console.warn("Failed to load purchases:", err);
      return null;
    }
  },

  /**
   * Record a new Purchase (Shop Buy)
   */
  async createPurchase(data) {
    try {
      const res = await fetch(`${API_BASE}/api/purchases`, {
        method: "POST",
        credentials: "same-origin",
        headers: authHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify(data)
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || "Purchase creation failed");
      }
      return await res.json();
    } catch (err) {
      console.error("Error creating purchase:", err);
      return null;
    }
  },

  /**
   * Fetch Inventory stock items
   */
  async getInventory() {
    try {
      const res = await fetch(`${API_BASE}/api/inventory`);
      if (!res.ok) throw new Error("Failed to fetch inventory");
      return await res.json();
    } catch (err) {
      console.warn("Failed to load inventory:", err);
      return null;
    }
  }
};
