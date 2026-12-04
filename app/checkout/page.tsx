"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/app/components/Providers";
import { OrderSummary } from "@/app/components/OrderSummary";
import Breadcrumbs from "@/app/components/Breadcrumbs";
import ToyImage from "@/app/components/ToyImage";
import { COMPANY, SHIPPING, fmt } from "@/lib/config";
import { getProductPath } from "@/lib/productUrls";

const F = [["name", "Full name"], ["email", "Email", "email"], ["phone", "Mobile number", "tel"], ["address", "Shipping address"], ["city", "City"], ["state", "State"], ["country", "Country"], ["pin", "PIN code"]];
const PAY = [["upi", "UPI"], ["card", "Credit / debit card"], ["netbanking", "Net banking"], ["cod", "Cash on delivery (if approved)"]];
const val = {
  name: (v) => v.trim().length < 2 && "Enter your name.",
  email: (v) => !/^\S+@\S+\.\S+$/.test(v) && "Enter a valid email.",
  phone: (v) => !/^[6-9]\d{9}$/.test(v) && "Enter a 10-digit mobile number.",
  address: (v) => v.trim().length < 6 && "Enter your address.",
  city: (v) => !v.trim() && "Required.",
  state: (v) => !v.trim() && "Required.",
  country: (v) => !v.trim() && "Required.",
  pin: (v) => !/^\d{6}$/.test(v) && "Enter a 6-digit PIN code.",
};
const validateDeliveryAddress = (address) => {
  const errors = {};
  F.forEach(([key]) => {
    const message = val[key](address[key] || "");
    if (message) errors[key] = message;
  });
  return errors;
};

function Fld({ k, l, t, o, s, p = "", e }: { k: string; l: string; t?: string; o: any; s: any; p?: string; e: any }) {
  return (
    <div className="fld">
      <label htmlFor={p + k}>{l}</label>
      <input id={p + k} type={t || "text"} value={o[k] || ""} aria-invalid={!!e[p + k]} onChange={(x) => s({ ...o, [k]: x.target.value })} />
      {e[p + k] && <p className="err" role="alert">{e[p + k]}</p>}
    </div>
  );
}

export default function Checkout() {
  const { ready, cart, totals, addOrder, clearCart, user } = useApp();
  const router = useRouter();
  const [v, setV] = useState({ country: "India", name: user?.name || "", email: user?.email || "" });
  const [b, setB] = useState({});
  const [same, setSame] = useState(true);
  const [ship, setShip] = useState("standard");
  const [pay, setPay] = useState("upi");
  const [step, setStep] = useState(1);
  const [e, setE] = useState({});
  const [savedAddress, setSavedAddress] = useState(null);
  const [addressFormOpen, setAddressFormOpen] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!addressFormOpen) return;
    const firstError = Object.keys(e).find((key) => !key.startsWith("b"));
    if (firstError) document.getElementById(firstError)?.focus();
  }, [addressFormOpen, e]);

  if (!ready) return <div className="wrap empty">Loading…</div>;
  if (!cart.length) return <div className="wrap empty"><h2>Your cart is empty</h2><Link className="btn" href="/catalog">Continue shopping</Link></div>;

  const shipCost = ship === "express" ? SHIPPING.express : totals.shipping;
  const continueToPayment = () => {
    if (savedAddress && !addressFormOpen) {
      setStep(2);
      return;
    }

    const errors = validateDeliveryAddress(v);
    setE(errors);
    if (Object.keys(errors).length) {
      setAddressFormOpen(true);
      return;
    }
    setSavedAddress({ ...v });
    setAddressFormOpen(false);
    setE({});
    setStep(2);
  };
  const saveAddress = () => {
    const errors = validateDeliveryAddress(v);
    setE(errors);
    if (Object.keys(errors).length) return;
    setSavedAddress({ ...v });
    setAddressFormOpen(false);
    setE({});
  };
  const openAddressForm = () => {
    if (savedAddress) setV({ ...savedAddress });
    setAddressFormOpen(true);
    setE({});
  };
  const cancelAddressForm = () => {
    if (savedAddress) setV({ ...savedAddress });
    setAddressFormOpen(false);
    setE({});
  };
  const submit = (ev) => {
    ev.preventDefault();
    const shippingErrors = validateDeliveryAddress(savedAddress || v);
    if (Object.keys(shippingErrors).length) {
      setE(shippingErrors);
      setStep(1);
      if (savedAddress) setV({ ...savedAddress });
      setAddressFormOpen(true);
      return;
    }

    const billingErrors = {};
    if (!same) ["address", "city", "state", "pin"].forEach((key) => {
      const message = val[key](b[key] || "");
      if (message) billingErrors["b" + key] = message;
    });
    setE(billingErrors);
    if (Object.keys(billingErrors).length) {
      document.getElementById(Object.keys(billingErrors)[0])?.focus();
      return;
    }
    setBusy(true);
    const id = "DEMO-" + Date.now().toString(36).toUpperCase();
    addOrder({ id, date: new Date().toISOString(), total: totals.subtotal - totals.couponOff + shipCost, pay, demo: true });
    clearCart();
    router.push(`/order-confirmation?id=${id}`);
  };
  const handleSubmit = (ev) => {
    if (step === 1) {
      ev.preventDefault();
      continueToPayment();
      return;
    }
    submit(ev);
  };
  const deliveryAddress = savedAddress || v;
  const stateAndPin = [deliveryAddress.state, deliveryAddress.pin].filter(Boolean).join(" - ");
  const addressSummary = [deliveryAddress.address, deliveryAddress.city, stateAndPin, deliveryAddress.country].filter(Boolean).join(", ");
  const deliveryAddressCard = (onChange) => (
    <section className="card checkout-address">
      <div className="checkout-address-head">
        <h2><span className="checkout-address-marker" aria-hidden="true">⌖</span>Delivery Address</h2>
        <button className="checkout-change-address" type="button" onClick={onChange}>Change</button>
      </div>
      <p className="checkout-address-name">{deliveryAddress.name}</p>
      <p>{addressSummary}</p>
      <p className="checkout-address-phone">{deliveryAddress.phone}</p>
    </section>
  );

  return (
    <>
      <Breadcrumbs items={[["Home", "/"], ["Cart", "/cart"], ["Checkout"]]} />
      <div className="wrap pagehead">
        <h1>Checkout</h1>
        <p className="demo">Demo checkout – no payment is taken and no real order is placed.</p>
      </div>
      <div className="wrap checkout-steps" aria-label="Checkout progress">
        <div className={`checkout-step ${step === 1 ? "active" : "complete"}`} aria-current={step === 1 ? "step" : undefined}>
          <span>1</span><strong>Review</strong>
        </div>
        <span className={`checkout-progress-line ${step === 2 ? "complete" : ""}`} aria-hidden="true" />
        <div className={`checkout-step ${step === 2 ? "active" : ""}`} aria-current={step === 2 ? "step" : undefined}>
          <span>2</span><strong>Payment</strong>
        </div>
      </div>
      <div className="wrap checkout-layout">
        <form id="checkout-form" className="checkout-main" onSubmit={handleSubmit} noValidate>
          <section className="card checkout-products" aria-labelledby="checkout-products-title">
            <div className="checkout-products-head">
              <div>
                <h2 id="checkout-products-title">Your items</h2>
                <p>Delivery estimate will be confirmed after you enter your address.</p>
              </div>
              <Link className="checkout-edit" href="/cart">Edit</Link>
            </div>
            <ul className="checkout-item-list">
              {cart.map((item) => (
                <li className="checkout-product" key={item.key}>
                  <Link className="checkout-product-image" href={getProductPath(item)}>
                    <ToyImage item={item} alt={item.name} />
                  </Link>
                  <div className="checkout-product-details">
                    <Link href={getProductPath(item)}><strong>{item.name}</strong></Link>
                    {item.variantLabel && <small>{item.variantLabel}</small>}
                    <small>Qty: {item.qty}</small>
                  </div>
                  <div className="checkout-product-price">
                    <strong>{fmt(item.price * item.qty)}</strong>
                    {item.mrp > item.price && <small><s>{fmt(item.mrp * item.qty)}</s></small>}
                  </div>
                </li>
              ))}
            </ul>
            <p className="checkout-seller">Sold by: {COMPANY.name}</p>
          </section>

          {step === 1 ? (
            addressFormOpen ? (
              <fieldset className="card checkout-card">
                <legend>{savedAddress ? "Change delivery address" : "Add delivery address"}</legend>
                <p className="checkout-help">Enter your contact and shipping details to continue.</p>
                <div className="g2">{F.map(([key, label, type]) => <Fld key={key} k={key} l={label} t={type} o={v} s={setV} e={e} />)}</div>
                <div className="checkout-address-actions">
                  <button className="btn" type="button" onClick={saveAddress}>Save address</button>
                  <button className="btn ghost" type="button" onClick={cancelAddressForm}>Cancel</button>
                </div>
              </fieldset>
            ) : savedAddress ? (
              deliveryAddressCard(openAddressForm)
            ) : (
              <section className="card checkout-address-empty">
                <h2>Delivery Address</h2>
                <p>No delivery address has been added.</p>
                <button className="checkout-add-address" type="button" onClick={openAddressForm}><span aria-hidden="true">+</span>Add address</button>
              </section>
            )
          ) : (
            <>
              {deliveryAddressCard(() => {
                setStep(1);
                openAddressForm();
              })}
              <fieldset className="card checkout-card">
                <legend>Billing address</legend>
                <label className="chk"><input type="checkbox" checked={same} onChange={(x) => setSame(x.target.checked)} />Same as delivery address</label>
                {!same && <div className="g2">{[["address", "Address"], ["city", "City"], ["state", "State"], ["pin", "PIN code"]].map(([key, label]) => <Fld key={key} k={key} l={label} o={b} s={setB} p="b" e={e} />)}</div>}
              </fieldset>
              <fieldset className="card checkout-card">
                <legend>Delivery method</legend>
                <label className="chk"><input type="radio" name="ship" checked={ship === "standard"} onChange={() => setShip("standard")} />Standard – {totals.shipping ? fmt(totals.shipping) : "Free"} <small>(demo)</small></label>
                <label className="chk"><input type="radio" name="ship" checked={ship === "express"} onChange={() => setShip("express")} />Express – {fmt(SHIPPING.express)} <small>(demo)</small></label>
              </fieldset>
              <fieldset className="card checkout-card">
                <legend>Payment method</legend>
                {PAY.map(([key, label]) => <label key={key} className="chk"><input type="radio" name="pay" checked={pay === key} onChange={() => setPay(key)} />{label}</label>)}
                <p className="hint">Payment gateway not connected. No card, UPI or bank details are collected on this page.</p>
              </fieldset>
            </>
          )}
        </form>
        <aside className="checkout-sidebar">
          <OrderSummary shipping={shipCost} title="Price Details" itemCount={totals.count} />
          {step === 1 ? (
            <>
              <button className="btn block" type="submit" form="checkout-form">Continue to payment</button>
              <p className="checkout-safe">Continuing will not take payment.</p>
            </>
          ) : (
            <>
              <button className="btn block" type="submit" form="checkout-form" disabled={busy}>{busy ? "Placing…" : "Place Order (Demo)"}</button>
              <button className="btn ghost block checkout-back" type="button" onClick={() => setStep(1)}>Back to review</button>
              <p className="checkout-safe">No payment is taken and no real order is placed.</p>
            </>
          )}
        </aside>
      </div>
    </>
  );
}
