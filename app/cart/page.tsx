"use client";
import Link from "next/link";
import { useApp } from "@/app/components/Providers";
import ToyImage from "@/app/components/ToyImage";
import Breadcrumbs from "@/app/components/Breadcrumbs";
import { fmt } from "@/lib/config";
import { OrderSummary } from "@/app/components/OrderSummary";
import { getProductPath } from "@/lib/productUrls";

export default function Cart() {
  const { ready, cart, setQty, removeItem } = useApp();
  if (!ready) return <div className="wrap empty">Loading cart…</div>;
  return (<><Breadcrumbs items={[["Home", "/"], ["Cart"]]} />
    <div className="wrap pagehead"><h1>Your Cart</h1></div>
    {!cart.length ? <div className="wrap empty"><h2>Your cart is empty</h2><p>Add some toys to get started.</p><Link className="btn" href="/catalog">Continue shopping</Link></div> :
    <div className="wrap cartgrid"><ul className="lines">{cart.map((i) => (
      <li key={i.key} className="line"><Link href={getProductPath(i)} className="lthumb"><ToyImage item={i} alt={i.name} /></Link>
        <div className="linfo"><Link href={getProductPath(i)}><b>{i.name}</b></Link>{i.variantLabel && <small>{i.variantLabel}</small>}<small>SKU {i.sku}</small><span>{fmt(i.price)} each</span>
          <div className="qty"><button onClick={() => setQty(i.key, i.qty - 1)} disabled={i.qty <= 1} aria-label={`Decrease quantity of ${i.name}`}>−</button><span aria-live="polite">{i.qty}</span>
            <button onClick={() => setQty(i.key, i.qty + 1)} disabled={i.qty >= i.stock} aria-label={`Increase quantity of ${i.name}`}>+</button></div></div>
        <div className="lright"><b>{fmt(i.price * i.qty)}</b><button className="link" onClick={() => removeItem(i.key)}>Remove</button></div></li>))}</ul>
      <div><OrderSummary /><Link href="/checkout" className="btn block">Proceed to Checkout</Link><Link href="/catalog" className="btn ghost block">Continue Shopping</Link></div></div>}</>);
}
