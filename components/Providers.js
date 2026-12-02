"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { SHIPPING, DEMO_COUPONS } from "@/lib/config";
const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);
const rd = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const wr = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
export const lineKey = (id, vid) => `${id}:${vid || "-"}`;

// Only NON-SENSITIVE data is persisted (cart, wishlist ids, recent slugs, demo profile name/email, demo orders).
// Passwords/tokens are never stored. Auth here is a DEMO placeholder, not real authentication.
export default function Providers({ children }) {
  const [ready, setReady] = useState(false);
  const [cart, setCart] = useState([]);
  const [wish, setWish] = useState([]);       // product ids (swap for server sync later)
  const [recent, setRecent] = useState([]);   // product slugs
  const [user, setUser] = useState(null);     // DEMO user {name,email}
  const [orders, setOrders] = useState([]);
  const [coupon, setCoupon] = useState("");
  useEffect(() => {
    setCart(rd("toy_cart", [])); setWish(rd("toy_wish", [])); setRecent(rd("toy_recent", []));
    setUser(rd("toy_demo_user", null)); setOrders(rd("toy_demo_orders", [])); setCoupon(rd("toy_coupon", "")); setReady(true);
  }, []);

  const saveCart = useCallback((c) => { setCart(c); wr("toy_cart", c); }, []);
  const addToCart = useCallback((p, variant, qty = 1) => {
    const key = lineKey(p.id, variant?.id);
    const stock = variant?.stock ?? p.stock;
    setCart((cur) => {
      const ex = cur.find((i) => i.key === key);
      const line = { key, id: p.id, slug: p.slug, category: p.category, series: p.series, name: p.name, ageLabel: p.ageLabel, src: p.src, art: variant?.art || (variant?.color ? { ...p.art, color: variant.color } : p.art),
        variantLabel: variant ? `${variant.type}: ${variant.label}` : "", sku: variant?.sku || p.sku, price: variant?.price ?? p.price, mrp: variant?.mrp ?? p.mrp ?? variant?.price ?? p.price, stock };
      const next = ex ? cur.map((i) => i.key === key ? { ...i, qty: Math.min(stock, i.qty + qty) } : i) : [...cur, { ...line, qty: Math.min(stock, qty) }];
      wr("toy_cart", next); return next;
    });
  }, []);
  const setQty = (key, qty) => saveCart(cart.map((i) => i.key === key ? { ...i, qty: Math.max(1, Math.min(i.stock, qty)) } : i));
  const removeItem = (key) => saveCart(cart.filter((i) => i.key !== key));
  const toggleWish = (id) => setWish((w) => { const n = w.includes(id) ? w.filter((x) => x !== id) : [...w, id]; wr("toy_wish", n); return n; });
  const pushRecent = useCallback((slug) => setRecent((r) => { const n = [slug, ...r.filter((s) => s !== slug)].slice(0, 8); wr("toy_recent", n); return n; }), []);
  const applyCoupon = (code) => { const c = code.trim().toUpperCase(); if (c && !DEMO_COUPONS[c]) return false; setCoupon(c); wr("toy_coupon", c); return true; };
  const login = (u) => { setUser(u); wr("toy_demo_user", u); };
  const logout = () => { setUser(null); localStorage.removeItem("toy_demo_user"); };
  const addOrder = (o) => { const n = [o, ...orders]; setOrders(n); wr("toy_demo_orders", n); };

  const totals = useMemo(() => {
    const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
    const mrp = cart.reduce((s, i) => s + i.mrp * i.qty, 0);
    const saving = Math.max(0, mrp - subtotal);
    const cp = DEMO_COUPONS[coupon];
    const couponOff = cp ? Math.round((subtotal * cp.percent) / 100) : 0;
    const shipping = !cart.length ? 0 : subtotal - couponOff >= SHIPPING.freeAbove ? 0 : SHIPPING.flat;
    return { count: cart.reduce((s, i) => s + i.qty, 0), subtotal, saving, couponOff, shipping, total: subtotal - couponOff + shipping };
  }, [cart, coupon]);

  return <Ctx.Provider value={{ ready, cart, totals, addToCart, setQty, removeItem, clearCart: () => saveCart([]), wish, toggleWish, recent, pushRecent,
    user, login, logout, orders, addOrder, coupon, applyCoupon }}>{children}</Ctx.Provider>;
}
