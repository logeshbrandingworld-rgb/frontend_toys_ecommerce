"use client";
import { SORTS } from "@/client-api";
const MATERIALS = [["wood", "Wood"], ["natural", "Natural rubberwood"]];
const AVAIL = [["", "All"], ["in", "In stock"], ["out", "Out of stock"]];

export default function Filters({ tax, params, set, locked = {}, open, close, total }) {
  const list = (k) => (params[k] ? params[k].split(",") : []);
  const toggle = (k, v) => { const l = list(k); set({ [k]: (l.includes(v) ? l.filter((x) => x !== v) : [...l, v]).join(",") }); };
  const Group = ({ k, title, opts }) => locked[k] ? null : (
    <fieldset><legend>{title}</legend>{opts.map(([v, l]) => <label key={v} className="chk"><input type="checkbox" checked={list(k).includes(v)} onChange={() => toggle(k, v)} />{l}</label>)}</fieldset>);
  return (
    <>
      {open && <div className="scrim" onClick={close} />}
      <aside className={`filters ${open ? "open" : ""}`} aria-label="Filters" role={open ? "dialog" : undefined} aria-modal={open || undefined}>
        <div className="fhead"><h2>Filters</h2><button className="iconbtn fclose" onClick={close} aria-label="Close filters">✕</button></div>
        <Group k="age" title="Recommended age" opts={tax.ages.map((a) => [a.slug, a.label])} />
        <Group k="category" title="Category" opts={tax.categories.map((c) => [c.slug, c.name])} />
        <Group k="series" title="Series" opts={tax.series.map((s) => [s.slug, s.name])} />
        <fieldset><legend>Price (₹)</legend><div className="row">
          <input type="number" min="0" placeholder="Min" aria-label="Minimum price" value={params.min || ""} onChange={(e) => set({ min: e.target.value })} />
          <input type="number" min="0" placeholder="Max" aria-label="Maximum price" value={params.max || ""} onChange={(e) => set({ max: e.target.value })} /></div></fieldset>
        <fieldset><legend>Availability</legend>{AVAIL.map(([v, l]) => <label key={v} className="chk"><input type="radio" name="av" checked={(params.availability || "") === v} onChange={() => set({ availability: v })} />{l}</label>)}</fieldset>
        <Group k="material" title="Material" opts={MATERIALS} />
        <button className="btn fapply" onClick={close}>Show {total} results</button>
      </aside>
    </>
  );
}
export const SortSelect = ({ value, onChange }) => (
  <label className="sort">Sort by <select value={value || "featured"} onChange={(e) => onChange(e.target.value)}>{SORTS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></label>);
