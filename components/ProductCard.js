"use client";
import Link from "next/link";
import { memo } from "react";
import { useApp } from "./Providers";
import ToyImage from "./ToyImage";
import { fmt, pct } from "@/lib/config";
import { getProductPath } from "@/lib/productUrls";

function ProductCard({ p }) {
  const { addToCart, wish, toggleWish } = useApp(); const off = pct(p.price, p.mrp); const w = wish.includes(p.id);
  const hasVar = p.variants?.length > 0, out = p.stock <= 0;
  const alternateSrc = p.images?.find((image) => image.src && image.src !== p.src)?.src || p.hoverSrc;
  const productPath = getProductPath(p);
  return (
    <article className={`pcard ${alternateSrc ? "has-hover-image" : ""}`}>
      <button className={`wbtn ${w ? "on" : ""}`} onClick={() => toggleWish(p.id)} aria-pressed={w} aria-label={w ? `Remove ${p.name} from wishlist` : `Add ${p.name} to wishlist`}>{w ? "♥" : "♡"}</button>
      {off > 0 && <span className="tag">-{off}%</span>}{p.isNew && !off && <span className="tag new">New</span>}
      <Link href={productPath} className="pimgbox">
        <ToyImage item={p} alt={p.name} />
        {alternateSrc && <img src={alternateSrc} alt="" aria-hidden="true" className="pimg-hover" loading="lazy" />}
      </Link>
      <div className="pbody">
        <span className="age">{p.ageLabel}</span>
        <h3><Link href={productPath}>{p.name}</Link></h3>
        <div className="price"><b>{fmt(p.price)}</b>{off > 0 && <s>{fmt(p.mrp)}</s>}</div>
        {out ? <button className="btn ghost sm" disabled>Out of stock</button>
          : hasVar ? <Link className="btn sm" href={productPath}>Select options</Link>
          : <button className="btn sm" onClick={() => addToCart(p, null, 1)}>Add to Cart</button>}
      </div>
    </article>
  );
}
export default memo(ProductCard);
