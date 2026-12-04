"use client";
import { useEffect, useState } from "react";
import { useApp } from "./Providers";
import { getBySlugs } from "@/client-api";
import ProductCard from "./ProductCard";
export default function RecentlyViewed({ current }) {
  const { recent, pushRecent, ready } = useApp(); const [items, setItems] = useState([]);
  useEffect(() => { if (current) pushRecent(current); }, [current, pushRecent]);
  useEffect(() => { if (ready) getBySlugs(recent.filter((s) => s !== current).slice(0, 4)).then(setItems); }, [ready, recent, current]);
  if (!items.length) return null;
  return <section className="sec wrap"><h2>Recently Viewed</h2><div className="pgrid">{items.map((p) => <ProductCard key={p.id} p={p} />)}</div></section>;
}
