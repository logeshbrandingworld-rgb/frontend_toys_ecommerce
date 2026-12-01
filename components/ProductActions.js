"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "./Providers";
import { SHIPPING, fmt } from "@/lib/config";

// Purchase box. Variant state lives in ProductView so gallery/price/SKU/stock stay in sync.
export default function ProductActions({ p, variant, setVariant, stock }) {
  const { addToCart, wish, toggleWish } = useApp(); const router = useRouter();
  const [qty, setQty] = useState(1); const [added, setAdded] = useState(false);
  useEffect(() => { setQty((q) => Math.max(1, Math.min(q, stock || 1))); setAdded(false); }, [stock, variant]);
  const out = stock <= 0, w = wish.includes(p.id);
  const add = () => { addToCart(p, variant, qty); setAdded(true); };
  return (
    <div className="actionsbox">
      {p.variants.length > 0 && <fieldset className="variants"><legend>{p.variants[0].type}: <b>{variant?.label}</b></legend>
        <div className="vopts">{p.variants.map((v) => (
          <button key={v.id} type="button" className={`vopt ${variant?.id === v.id ? "on" : ""}`} aria-pressed={variant?.id === v.id} onClick={() => setVariant(v)} disabled={false}>
            {v.color && <i style={{ background: v.color }} />}{v.label}{v.stock === 0 && <small> (sold out)</small>}</button>))}</div></fieldset>}
      <div className="qtyrow"><label htmlFor="qty">Quantity</label>
        <div className="qty"><button type="button" onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease quantity" disabled={out}>−</button>
          <input id="qty" type="number" min="1" max={stock} value={qty} disabled={out} onChange={(e) => setQty(Math.max(1, Math.min(stock, +e.target.value || 1)))} />
          <button type="button" onClick={() => setQty(Math.min(stock, qty + 1))} aria-label="Increase quantity" disabled={out || qty >= stock}>+</button></div>
        {!out && qty >= stock && <small className="warn">Max available (demo stock: {stock})</small>}</div>
      <div className="btnrow">
        <button className="btn" disabled={out} onClick={add}>{out ? "Out of stock" : "Add to Cart"}</button>
        <button className="btn alt" disabled={out} onClick={() => { addToCart(p, variant, qty); router.push("/checkout"); }}>Buy Now</button>
        <button className={`btn ghost wl ${w ? "on" : ""}`} onClick={() => toggleWish(p.id)} aria-pressed={w}>{w ? "♥ In Wishlist" : "♡ Wishlist"}</button>
      </div>
      <p className="hint" role="status">{added && <>Added to cart. <Link href="/cart">View cart</Link></>}</p>
      <ul className="ship"><li>🚚 Shipping: flat {fmt(SHIPPING.flat)}, free above {fmt(SHIPPING.freeAbove)} <small>(demo values)</small></li>
        <li>↩ <Link href="/returns">Return &amp; exchange policy</Link> <small>(placeholder)</small></li></ul>
    </div>
  );
}
