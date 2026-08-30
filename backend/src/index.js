import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import fetch from "node-fetch";
import crypto from "crypto";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import sqlite3 from "sqlite3";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;
const FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN || "";
const BASE_URL = process.env.BASE_URL || "http://localhost:3001";
const JWT_SECRET = process.env.JWT_SECRET || "change_me";

app.use(cors({ origin: true }));

const currentFile = fileURLToPath(import.meta.url);
const backendRoot = path.resolve(path.dirname(currentFile), "..");
const webRoot = path.resolve(backendRoot, "..", "frontend");
app.use(express.static(webRoot));

const dbPath = path.join(backendRoot, "data", "data.sqlite");
const db = new sqlite3.Database(dbPath);

const run = (sql, params = []) =>
  new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
      if (err) reject(err);
      else resolve(this);
    });
  });

const get = (sql, params = []) =>
  new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) reject(err);
      else resolve(row);
    });
  });

const all = (sql, params = []) =>
  new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });

const initDb = async () => {
  await run(
    `CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      phone TEXT,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL,
      created_at TEXT NOT NULL
    )`
  );
  await run(
    `CREATE TABLE IF NOT EXISTS orders (
      id TEXT PRIMARY KEY,
      customer_name TEXT,
      email TEXT,
      phone TEXT,
      address TEXT,
      total INTEGER,
      payment_method TEXT,
      notes TEXT,
      status TEXT,
      payment_id TEXT,
      tracking_id TEXT,
      carrier TEXT,
      created_at TEXT
    )`
  );
  await run(
    `CREATE TABLE IF NOT EXISTS order_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_id TEXT,
      name TEXT,
      qty INTEGER,
      price INTEGER
    )`
  );
  await run(
    `CREATE TABLE IF NOT EXISTS payments (
      id TEXT PRIMARY KEY,
      order_id TEXT,
      method TEXT,
      provider TEXT,
      vpa TEXT,
      amount INTEGER,
      status TEXT,
      created_at TEXT
    )`
  );
};

const seedOwner = async () => {
  const email = process.env.OWNER_EMAIL || "owner@bharatsarees.in";
  const password = process.env.OWNER_PASSWORD || "Owner@12345";
  const existing = await get("SELECT * FROM users WHERE email = ?", [email]);
  if (existing) return;
  const hash = await bcrypt.hash(password, 10);
  await run(
    "INSERT INTO users (name, email, phone, password_hash, role, created_at) VALUES (?, ?, ?, ?, ?, ?)",
    ["Owner", email, "", hash, "owner", new Date().toISOString()]
  );
};

const formatCurrency = (value) => `₹${Number(value || 0).toLocaleString("en-IN")}`;

const buildOrderMessage = (order, payment) => {
  const items = (order.items || [])
    .map((item) => `- ${item.name} x${item.qty} (${formatCurrency(item.price)})`)
    .join("\n");
  return [
    "New Order Received",
    `Order ID: ${order.id}`,
    `Name: ${order.customer_name}`,
    `Phone: ${order.phone}`,
    `Email: ${order.email}`,
    `Address: ${order.address}`,
    `Total: ${formatCurrency(order.total)}`,
    payment ? `Payment ID: ${payment}` : "Payment: Pending",
    "Items:",
    items
  ].join("\n");
};

const sendWhatsApp = async (text) => {
  const apiKey = process.env.GUPSHUP_API_KEY;
  const appName = process.env.GUPSHUP_APP_NAME;
  const source = process.env.GUPSHUP_SOURCE_NUMBER;
  const destination = process.env.GUPSHUP_DEST_NUMBER;

  if (!apiKey || !appName || !source || !destination) return;

  const body = new URLSearchParams();
  body.append("channel", "whatsapp");
  body.append("source", source);
  body.append("destination", destination);
  body.append("message", JSON.stringify({ type: "text", text }));
  body.append("src.name", appName);

  await fetch("https://api.gupshup.io/sm/api/v1/msg", {
    method: "POST",
    headers: {
      apikey: apiKey,
      "Content-Type": "application/x-www-form-urlencoded"
    },
    body
  });
};

const sendWhatsAppTo = async (text, destination) => {
  const apiKey = process.env.GUPSHUP_API_KEY;
  const appName = process.env.GUPSHUP_APP_NAME;
  const source = process.env.GUPSHUP_SOURCE_NUMBER;
  if (!apiKey || !appName || !source || !destination) return;
  const body = new URLSearchParams();
  body.append("channel", "whatsapp");
  body.append("source", source);
  body.append("destination", destination);
  body.append("message", JSON.stringify({ type: "text", text }));
  body.append("src.name", appName);
  await fetch("https://api.gupshup.io/sm/api/v1/msg", {
    method: "POST",
    headers: { apikey: apiKey, "Content-Type": "application/x-www-form-urlencoded" },
    body
  });
};

const SELLER_UPI = process.env.SELLER_UPI || "7300212948@ptaxis";
const SELLER_NAME = process.env.SELLER_NAME || "Piyush Verma";

const buildUpiLink = ({ amount, note }) => {
  const pa = encodeURIComponent(SELLER_UPI);
  const pn = encodeURIComponent(SELLER_NAME);
  const am = encodeURIComponent(amount);
  const tn = encodeURIComponent(note || "Bharat Sarees Order");
  return `upi://pay?pa=${pa}&pn=${pn}&am=${am}&cu=INR&tn=${tn}`;
};

const authOwner = (req, res, next) => {
  const header = req.headers.authorization || "";
  const token = header.replace("Bearer ", "");
  if (!token) return res.status(401).json({ ok: false, error: "Unauthorized" });
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    if (payload.role !== "owner") return res.status(403).json({ ok: false, error: "Forbidden" });
    req.user = payload;
    return next();
  } catch {
    return res.status(401).json({ ok: false, error: "Invalid token" });
  }
};

// Razorpay webhook (raw body required)
app.post("/webhooks/razorpay", express.raw({ type: "application/json" }), async (req, res) => {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET || "";
  const signature = req.headers["x-razorpay-signature"];
  const expected = crypto
    .createHmac("sha256", secret)
    .update(req.body)
    .digest("hex");

  if (signature !== expected) {
    return res.status(400).send("Invalid signature");
  }

  const payload = JSON.parse(req.body.toString("utf8"));
  const event = payload.event || "";

  if (event === "payment.captured") {
    const orderId = payload.payload?.payment?.entity?.notes?.orderId;
    const paymentId = payload.payload?.payment?.entity?.id;
    if (orderId) {
      await run("UPDATE orders SET status = ?, payment_id = ? WHERE id = ?", ["paid", paymentId, orderId]);
      const order = await get("SELECT * FROM orders WHERE id = ?", [orderId]);
      const items = await all("SELECT name, qty, price FROM order_items WHERE order_id = ?", [orderId]);
      if (order) {
        const message = buildOrderMessage({ ...order, items }, paymentId);
        sendWhatsApp(message).catch(console.error);
      }
    }
  }

  res.json({ received: true });
});

app.use(express.json({ limit: "2mb" }));

app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

app.post("/api/auth/signup", async (req, res) => {
  const { name, email, phone, password, role } = req.body || {};
  if (!name || !email || !password) {
    return res.status(400).json({ ok: false, error: "Missing fields" });
  }
  const existing = await get("SELECT * FROM users WHERE email = ?", [email]);
  if (existing) return res.status(400).json({ ok: false, error: "User already exists" });
  const hash = await bcrypt.hash(password, 10);
  await run(
    "INSERT INTO users (name, email, phone, password_hash, role, created_at) VALUES (?, ?, ?, ?, ?, ?)",
    [name, email, phone || "", hash, role || "customer", new Date().toISOString()]
  );
  return res.json({ ok: true });
});

app.post("/api/auth/login", async (req, res) => {
  const { email, password, role } = req.body || {};
  const user = await get("SELECT * FROM users WHERE email = ?", [email]);
  if (!user) return res.status(401).json({ ok: false, error: "Invalid credentials" });
  const ok = await bcrypt.compare(password, user.password_hash);
  if (!ok) return res.status(401).json({ ok: false, error: "Invalid credentials" });
  if (role && user.role !== role) return res.status(403).json({ ok: false, error: "Role mismatch" });
  const token = jwt.sign({ email: user.email, role: user.role, name: user.name }, JWT_SECRET, { expiresIn: "7d" });
  return res.json({ ok: true, token, user: { name: user.name, email: user.email, role: user.role } });
});

app.post("/api/orders", async (req, res) => {
  const { customer, items, total, paymentMethod, notes, paymentId } = req.body || {};
  if (!customer || !items || !items.length) {
    return res.status(400).json({ error: "Invalid order payload" });
  }

  const id = `BS-${Date.now()}`;
  const initialStatus = paymentId ? "paid" : "created";
  await run(
    "INSERT INTO orders (id, customer_name, email, phone, address, total, payment_method, notes, status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
    [
      id,
      customer.name,
      customer.email,
      customer.phone,
      customer.address,
      total,
      paymentMethod,
      notes,
      initialStatus,
      new Date().toISOString()
    ]
  );

  for (const item of items) {
    await run("INSERT INTO order_items (order_id, name, qty, price) VALUES (?, ?, ?, ?)", [
      id,
      item.name,
      item.qty,
      item.price
    ]);
  }

  if (paymentId) {
    await run("UPDATE payments SET order_id = ?, status = ? WHERE id = ?", [id, "success", paymentId]);
  }

  res.json({ ok: true, orderId: id });
});

app.post("/api/payments/upi", async (req, res) => {
  try {
    const { orderId, amount, vpa, provider } = req.body || {};
    if (!amount || !vpa) {
      return res.status(400).json({ ok: false, error: "Missing amount or vpa" });
    }
    const resolvedOrderId = orderId || `TMP-${Date.now()}`;
    const paymentId = `pay_${crypto.randomBytes(8).toString("hex")}`;
    const now = new Date().toISOString();
    await run(
      "INSERT INTO payments (id, order_id, method, provider, vpa, amount, status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
      [paymentId, resolvedOrderId, "upi", provider || "upi", vpa, Number(amount), "initiated", now]
    );
    const upiUrl = buildUpiLink({ amount, note: `Order ${resolvedOrderId}` });
    return res.json({ ok: true, paymentId, upiUrl });
  } catch (err) {
    return res.status(500).json({ ok: false, error: "Payment init failed" });
  }
});

app.post("/api/payments/:id/confirm", async (req, res) => {
  try {
    const paymentId = req.params.id;
    const payment = await get("SELECT * FROM payments WHERE id = ?", [paymentId]);
    if (!payment) return res.status(404).json({ ok: false, error: "Payment not found" });
    await run("UPDATE payments SET status = ? WHERE id = ?", ["success", paymentId]);
    await run("UPDATE orders SET status = ? WHERE id = ?", ["paid", payment.order_id]);
    return res.json({ ok: true });
  } catch {
    return res.status(500).json({ ok: false, error: "Payment confirmation failed" });
  }
});

app.get("/api/orders", authOwner, async (_req, res) => {
  const orders = await all("SELECT * FROM orders ORDER BY created_at DESC");
  const withItems = [];
  for (const order of orders) {
    const items = await all("SELECT name, qty, price FROM order_items WHERE order_id = ?", [order.id]);
    withItems.push({ ...order, items });
  }
  res.json({ ok: true, orders: withItems });
});

app.get("/api/orders/:id", async (req, res) => {
  const order = await get("SELECT * FROM orders WHERE id = ?", [req.params.id]);
  if (!order) return res.status(404).json({ ok: false, error: "Not found" });
  const phone = req.query.phone;
  if (!phone || phone !== order.phone) {
    return res.status(403).json({ ok: false, error: "Phone verification failed" });
  }
  const items = await all("SELECT name, qty, price FROM order_items WHERE order_id = ?", [order.id]);
  res.json({ ok: true, order: { ...order, items } });
});

app.post("/api/orders/:id/track", authOwner, async (req, res) => {
  const order = await get("SELECT * FROM orders WHERE id = ?", [req.params.id]);
  if (!order) return res.status(404).json({ ok: false, error: "Not found" });
  const { trackingId, carrier } = req.body || {};
  await run("UPDATE orders SET tracking_id = ?, carrier = ?, status = ? WHERE id = ?", [
    trackingId,
    carrier || "Courier",
    "shipped",
    req.params.id
  ]);
  const msg = `Your Bharat Sarees order ${order.id} has shipped. Tracking ID: ${trackingId}. Carrier: ${carrier || "Courier"}. Track here: ${BASE_URL}/track-order.html?orderId=${order.id}`;
  await sendWhatsAppTo(msg, order.phone);
  res.json({ ok: true });
});

const statusTemplates = (orderId, status, extra = {}) => {
  const base = `Bharat Sarees order ${orderId}`;
  switch (status) {
    case "paid":
      return `${base} payment confirmed. We are preparing your package.`;
    case "shipped":
      return `${base} shipped. Tracking ID: ${extra.trackingId || "-"}. Carrier: ${extra.carrier || "Courier"}. Track: ${BASE_URL}/track-order.html?orderId=${orderId}`;
    case "delivered":
      return `${base} delivered. We hope you love it!`;
    case "cancelled":
      return `${base} has been cancelled. If this was a mistake, contact support.`;
    case "refunded":
      return `${base} refund processed. Amount will reflect soon.`;
    default:
      return `${base} status updated to ${status}.`;
  }
};

app.put("/api/orders/:id/status", authOwner, async (req, res) => {
  const order = await get("SELECT * FROM orders WHERE id = ?", [req.params.id]);
  if (!order) return res.status(404).json({ ok: false, error: "Not found" });
  const { status, notify, trackingId, carrier } = req.body || {};
  if (!status) return res.status(400).json({ ok: false, error: "Missing status" });
  const nextStatus = String(status).toLowerCase();
  await run("UPDATE orders SET status = ?, tracking_id = ?, carrier = ? WHERE id = ?", [
    nextStatus,
    trackingId || order.tracking_id || "",
    carrier || order.carrier || "",
    req.params.id
  ]);
  if (notify) {
    const msg = statusTemplates(order.id, nextStatus, { trackingId, carrier });
    await sendWhatsAppTo(msg, order.phone);
  }
  res.json({ ok: true });
});

// Fallback to frontend entry (for direct loads)
app.get("*", (_req, res) => {
  res.sendFile(path.join(webRoot, "index.html"));
});

initDb().then(seedOwner).then(() => {
  app.listen(PORT, "127.0.0.1", () => {
    console.log(`Backend running on port ${PORT}`);
  });
});
