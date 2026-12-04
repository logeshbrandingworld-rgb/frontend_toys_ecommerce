"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useApp } from "@/app/components/Providers";
import ToyImage from "@/app/components/ToyImage";
import Breadcrumbs from "@/app/components/Breadcrumbs";
import { queryProducts, getProduct } from "@/client-api";
import { fmt } from "@/lib/config";
import { getProductPath } from "@/lib/productUrls";

export default function Wishlist() {
  const { ready, wish, toggleWish, addToCart } = useApp(); const [items, setItems] = useState(null);
  useEffect(() => { if (ready) queryProducts({ perPage: 200 }).then((r) => setItems(r.items.filter((p) => wish.includes(p.id)))); }, [ready, wish]);
  const move = async (p) => { const full = await getProduct(p.slug); addToCart(p, full?.variants?.find((v) => v.stock !== 0) || null, 1); toggleWish(p.id); };
  return (<><Breadcrumbs items={[["Home", "/"], ["Wishlist"]]} /><div className="wrap pagehead"><h1>My Wishlist</h1><p>Saved on this device. (Server sync will be added with the backend.)</p></div>
    {items === null ? <div className="wrap empty">Loading…</div> : !items.length ? <div className="wrap empty"><h2>Your wishlist is empty</h2><Link className="btn" href="/catalog">Discover toys</Link></div> :
    <div className="wrap"><ul className="lines">{items.map((p) => (
      <li key={p.id} className="line"><Link href={getProductPath(p)} className="lthumb"><ToyImage item={p} alt={p.name} /></Link>
        <div className="linfo"><Link href={getProductPath(p)}><b>{p.name}</b></Link><small>{p.ageLabel}</small><span>{fmt(p.price)}</span></div>
        <div className="lright">{p.stock > 0 ? <button className="btn sm" onClick={() => move(p)}>Move to Cart</button> : <small>Out of stock</small>}<button className="link" onClick={() => toggleWish(p.id)}>Remove</button></div></li>))}</ul></div>}</>);
}
