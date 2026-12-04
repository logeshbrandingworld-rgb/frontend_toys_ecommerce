"use client";
import { useState } from "react";
import { useApp } from "./Providers";
import { fmt, SHIPPING } from "@/lib/config";
export function OrderSummary({ shipping, edit = true, title = "Order Summary", itemCount }: { shipping?: any; edit?: boolean; title?: string; itemCount?: number }) {
  const { totals: t, coupon, applyCoupon } = useApp(); const [c, setC] = useState(coupon); const [m, setM] = useState("");
  const ship = shipping ?? t.shipping, total = t.subtotal - t.couponOff + ship;
  const heading = itemCount == null ? title : `${title} (${itemCount} ${itemCount === 1 ? "Item" : "Items"})`;
  return (<div className="card summary"><h2>{heading}</h2>
    <dl><dt>Items total (MRP)</dt><dd>{fmt(t.subtotal + t.saving)}</dd>
      {t.saving > 0 && <><dt>Discount</dt><dd className="ok">−{fmt(t.saving)}</dd></>}
      {t.couponOff > 0 && <><dt>Coupon ({coupon})</dt><dd className="ok">−{fmt(t.couponOff)}</dd></>}
      <dt>Estimated shipping</dt><dd>{ship ? fmt(ship) : "Free"}</dd><dt className="tot">Total</dt><dd className="tot">{fmt(total)}</dd></dl>
    <small>Free shipping above {fmt(SHIPPING.freeAbove)} (demo values).</small>
    {edit && <form className="coupon" onSubmit={(e) => { e.preventDefault(); setM(applyCoupon(c) ? (c ? "Coupon applied (demo)." : "Coupon removed.") : "Invalid coupon. Try DEMO10."); }}>
      <label htmlFor="cp">Coupon code</label><div className="row"><input id="cp" value={c} onChange={(e) => setC(e.target.value)} placeholder="DEMO10" /><button className="btn sm ghost">Apply</button></div><p className="hint" role="status">{m}</p></form>}</div>);
}
