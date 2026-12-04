"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { suggest } from "@/client-api";
import { fmt } from "@/lib/config";
import { ToyArt } from "./ToyImage";

export default function SearchBox() {
  const router = useRouter(); const [q, setQ] = useState(""); const [rows, setRows] = useState([]); const [open, setOpen] = useState(false); const [hi, setHi] = useState(-1);
  const box = useRef(null);
  useEffect(() => {
    if (q.trim().length < 2) { setRows([]); return; }
    let live = true; const t = setTimeout(async () => { const r = await suggest(q.trim()).catch(() => []); if (live) { setRows(r); setOpen(true); setHi(-1); } }, 200);
    return () => { live = false; clearTimeout(t); };
  }, [q]);
  useEffect(() => { const f = (e) => { if (box.current && !box.current.contains(e.target)) setOpen(false); }; document.addEventListener("mousedown", f); return () => document.removeEventListener("mousedown", f); }, []);
  const go = (u) => { setOpen(false); router.push(u); };
  const key = (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setHi((h) => Math.min(rows.length - 1, h + 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setHi((h) => Math.max(-1, h - 1)); }
    else if (e.key === "Escape") setOpen(false);
    else if (e.key === "Enter" && hi >= 0) { e.preventDefault(); go(rows[hi].url); }
  };
  return (
    <div className="searchwrap" ref={box}>
      <form className="search" role="search" onSubmit={(e) => { e.preventDefault(); if (q.trim()) go(`/catalog?q=${encodeURIComponent(q.trim())}`); }}>
        <input value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={key} onFocus={() => rows.length && setOpen(true)} placeholder="Search toys, ages, collections…" aria-label="Search products"
          role="combobox" aria-expanded={open && rows.length > 0} aria-controls="sugg" aria-activedescendant={hi >= 0 ? `sg${hi}` : undefined} autoComplete="off" />
        <button aria-label="Search">🔍</button>
      </form>
      {open && rows.length > 0 && <ul id="sugg" className="sugg" role="listbox">
        {rows.map((r, i) => <li key={r.url} id={`sg${i}`} role="option" aria-selected={i === hi} className={i === hi ? "on" : ""} onMouseDown={() => go(r.url)}>
          <span className="sth"><ToyArt art={r.art} /></span><span>{r.label}</span><b>{fmt(r.price)}</b></li>)}
      </ul>}
      {open && q.trim().length >= 2 && rows.length === 0 && <div className="sugg none">No suggestions</div>}
    </div>
  );
}
