"use client";
import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { queryProducts } from "@/client-api";
import ProductCard from "./ProductCard";
import Filters, { SortSelect } from "./Filters";

const KEYS = ["q", "age", "category", "series", "material", "min", "max", "availability", "sort", "page"];
// preset = locked filter coming from the route (e.g. {category:"wooden-toys"}); the rest lives in URL query params.
export default function Listing({ tax, preset = {} }) {
  const sp = useSearchParams(); const router = useRouter(); const path = usePathname();
  const params = useMemo(() => ({ ...Object.fromEntries(KEYS.filter((k) => sp.get(k)).map((k) => [k, sp.get(k)])) }), [sp]);
  const [data, setData] = useState(null); const [open, setOpen] = useState(false); const [err, setErr] = useState(false);
  const qs = JSON.stringify([params, preset]);
  useEffect(() => { let live = true; setErr(false); queryProducts({ ...params, ...preset }).then((r) => live && setData(r)).catch(() => live && setErr(true)); return () => { live = false; }; }, [qs]); // eslint-disable-line
  useEffect(() => { if (!open) return; const k = (e) => e.key === "Escape" && setOpen(false); document.addEventListener("keydown", k); return () => document.removeEventListener("keydown", k); }, [open]);
  const set = (patch) => { const n = { ...params, ...patch, page: patch.page || "" }; const u = new URLSearchParams(Object.entries(n).filter(([, v]) => v).map(([k, v]) => [k, String(v)])); router.replace(`${path}${u.size ? "?" + u : ""}`, { scroll: false }); };
  const name = (k, v) => ({ age: tax.ages, category: tax.categories, series: tax.series }[k]?.find((x) => (x.slug) === v)); 
  const chips = ["age", "category", "series", "material"].flatMap((k) => (preset[k] ? [] : (params[k] ? params[k].split(",") : []).map((v) => [k, v, name(k, v)?.label || name(k, v)?.name || v])))
    .concat(params.min ? [["min", "", `Min ₹${params.min}`]] : [], params.max ? [["max", "", `Max ₹${params.max}`]] : [], params.availability ? [["availability", "", params.availability === "in" ? "In stock" : "Out of stock"]] : [], params.q ? [["q", "", `“${params.q}”`]] : []);
  const drop = (k, v) => set({ [k]: ["age", "category", "series", "material"].includes(k) ? params[k].split(",").filter((x) => x !== v).join(",") : "" });
  const page = +params.page || 1;
  return (
    <div className="wrap listing">
      <Filters tax={tax} params={params} set={set} locked={preset} open={open} close={() => setOpen(false)} total={data?.total ?? 0} />
      <div className="results">
        <div className="toolbar"><button className="btn ghost sm fbtn" onClick={() => setOpen(true)}>☰ Filters</button>
          <p role="status" aria-live="polite">{data ? `${data.total} product${data.total === 1 ? "" : "s"}${params.q ? ` for “${params.q}”` : ""}` : "Loading…"}</p>
          <SortSelect value={params.sort} onChange={(v) => set({ sort: v })} /></div>
        {chips.length > 0 && <div className="chips">{chips.map(([k, v, l]) => <button key={k + v} className="chip" onClick={() => drop(k, v)} aria-label={`Remove filter ${l}`}>{l} ✕</button>)}
          <button className="link" onClick={() => router.replace(path, { scroll: false })}>Clear all</button></div>}
        {err ? <p className="empty">Could not load products. Please try again.</p>
          : !data ? <div className="pgrid">{Array.from({ length: 6 }, (_, i) => <div key={i} className="pcard skel" />)}</div>
          : data.items.length === 0 ? <div className="empty"><h3>No toys found</h3><p>Try removing a filter or searching for something else.</p><button className="btn sm" onClick={() => router.replace(path)}>Clear filters</button></div>
          : <><div className="pgrid">{data.items.map((p) => <ProductCard key={p.id} p={p} />)}</div>
            {data.items.length < data.total && <div className="more"><button className="btn ghost" onClick={() => set({ page: String(page + 1) })}>Load more</button></div>}</>}
      </div>
    </div>
  );
}
