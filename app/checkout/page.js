"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/components/Providers";
import { OrderSummary } from "@/components/OrderSummary";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SHIPPING, fmt } from "@/lib/config";

const F = [["name", "Full name"], ["email", "Email", "email"], ["phone", "Mobile number", "tel"], ["address", "Shipping address"], ["city", "City"], ["state", "State"], ["country", "Country"], ["pin", "PIN code"]];
const PAY = [["upi", "UPI"], ["card", "Credit / debit card"], ["netbanking", "Net banking"], ["cod", "Cash on delivery (if approved)"]];
const val = { name: (v) => v.trim().length < 2 && "Enter your name.", email: (v) => !/^\S+@\S+\.\S+$/.test(v) && "Enter a valid email.", phone: (v) => !/^[6-9]\d{9}$/.test(v) && "Enter a 10-digit mobile number.",
  address: (v) => v.trim().length < 6 && "Enter your address.", city: (v) => !v.trim() && "Required.", state: (v) => !v.trim() && "Required.", country: (v) => !v.trim() && "Required.", pin: (v) => !/^\d{6}$/.test(v) && "Enter a 6-digit PIN code." };

function Fld({ k, l, t, o, s, p = "", e }) {
  return (<div className="fld"><label htmlFor={p + k}>{l}</label><input id={p + k} type={t || "text"} value={o[k] || ""} aria-invalid={!!e[p + k]} onChange={(x) => s({ ...o, [k]: x.target.value })} />{e[p + k] && <p className="err" role="alert">{e[p + k]}</p>}</div>);
}
export default function Checkout() {
  const { ready, cart, totals, addOrder, clearCart, user } = useApp(); const router = useRouter();
  const [v, setV] = useState({ country: "India", name: user?.name || "", email: user?.email || "" }); const [b, setB] = useState({}); const [same, setSame] = useState(true);
  const [ship, setShip] = useState("standard"); const [pay, setPay] = useState("upi"); const [e, setE] = useState({}); const [busy, setBusy] = useState(false);
  if (!ready) return <div className="wrap empty">Loading…</div>;
  if (!cart.length) return <div className="wrap empty"><h2>Your cart is empty</h2><Link className="btn" href="/catalog">Continue shopping</Link></div>;
  const shipCost = ship === "express" ? SHIPPING.express : totals.shipping;
  const submit = (ev) => {
    ev.preventDefault(); const x = {};
    F.forEach(([k]) => { const m = val[k](v[k] || ""); if (m) x[k] = m; });
    if (!same) ["address", "city", "state", "pin"].forEach((k) => { const m = val[k](b[k] || ""); if (m) x["b" + k] = m; });
    setE(x); if (Object.keys(x).length) { document.getElementById(Object.keys(x)[0])?.focus(); return; }
    setBusy(true); const id = "DEMO-" + Date.now().toString(36).toUpperCase();
    addOrder({ id, date: new Date().toISOString(), total: totals.subtotal - totals.couponOff + shipCost, pay, demo: true }); clearCart(); router.push(`/order-confirmation?id=${id}`);
  };
  return (<><Breadcrumbs items={[["Home", "/"], ["Cart", "/cart"], ["Checkout"]]} />
    <div className="wrap pagehead"><h1>Checkout</h1><p className="demo">Demo checkout – no payment is taken and no real order is placed.</p></div>
    <form className="wrap cartgrid" onSubmit={submit} noValidate><div className="stack">
      <fieldset className="card"><legend>Contact &amp; shipping address</legend><div className="g2">{F.map(([k, l, t]) => <Fld key={k} k={k} l={l} t={t} o={v} s={setV} e={e} />)}</div></fieldset>
      <fieldset className="card"><legend>Billing address</legend><label className="chk"><input type="checkbox" checked={same} onChange={(x) => setSame(x.target.checked)} />Same as shipping address</label>
        {!same && <div className="g2">{[["address", "Address"], ["city", "City"], ["state", "State"], ["pin", "PIN code"]].map(([k, l]) => <Fld key={k} k={k} l={l} o={b} s={setB} p="b" e={e} />)}</div>}</fieldset>
      <fieldset className="card"><legend>Delivery method</legend>
        <label className="chk"><input type="radio" name="ship" checked={ship === "standard"} onChange={() => setShip("standard")} />Standard – {totals.shipping ? fmt(totals.shipping) : "Free"} <small>(demo)</small></label>
        <label className="chk"><input type="radio" name="ship" checked={ship === "express"} onChange={() => setShip("express")} />Express – {fmt(SHIPPING.express)} <small>(demo)</small></label></fieldset>
      <fieldset className="card"><legend>Payment method</legend>{PAY.map(([k, l]) => <label key={k} className="chk"><input type="radio" name="pay" checked={pay === k} onChange={() => setPay(k)} />{l}</label>)}
        <p className="hint">Payment gateway not connected. No card, UPI or bank details are collected on this page.</p></fieldset></div>
      <div><OrderSummary shipping={shipCost} /><button className="btn block" disabled={busy}>{busy ? "Placing…" : "Place Order (Demo)"}</button></div></form></>);
}
