"use client";
import { useMemo, useState } from "react";
import Gallery from "./Gallery";
import ProductActions from "./ProductActions";
import { fmt, pct } from "@/lib/config";
import { PAL } from "@/lib/mockData";
import { getYouTubeId } from "@/lib/youtube";

export default function ProductView({ p }) {
  const [variant, setVariant] = useState(() => p.variants.find((v) => v.stock !== 0) || p.variants[0] || null);
  const price = variant?.price ?? p.price, mrp = variant?.mrp ?? (variant?.price ? null : p.mrp), stock = variant?.stock ?? p.stock, sku = variant?.sku || p.sku, off = pct(price, mrp);
  const youtubeUrl = [p.youtubeUrl, p.youtube, p.galleryYoutubeUrl].find((url) => getYouTubeId(url)) || null;
  const images = useMemo(() => {
    const art = variant?.color ? { ...p.art, color: variant.color } : p.art;
    return p.images || [
      { src: p.src, art, label: "Main view" },
      { src: p.src, art: { ...art, color: PAL.sun }, label: "Alternate view" },
      { src: p.src, art: { ...art, color: PAL.rose }, label: "Detail view" },
    ];
  }, [p, variant]);
  return (
    <div className="pdp wrap">
      <Gallery images={images} video={p.video} youtubeUrl={youtubeUrl} name={p.name} />
      <div className="pinfo">
        <span className="age">Recommended age: {p.ageLabel}</span>
        <h1>{p.name}</h1>
        <div className="meta"><span>SKU: {sku}</span></div>
        <div className="pdprating" aria-label={`${p.rating} out of 5 stars`}>
          <span aria-hidden="true">★★★★★</span>
          <small>{p.rating} ({p.reviewCount} reviews)</small>
        </div>
        <p>{p.short}</p>
        <div className="price big"><b>{fmt(price)}</b>{off > 0 && <><s>{fmt(mrp)}</s><span className="tag inl">{off}% off</span></>}</div>
        <p className={`stock ${stock <= 0 ? "out" : stock <= 5 ? "low" : ""}`}>{stock <= 0 ? "Out of stock" : stock <= 5 ? `Only ${stock} left (demo stock)` : "In stock"}</p>
        <ProductActions p={p} variant={variant} setVariant={setVariant} stock={stock} />
      </div>
    </div>
  );
}
