"use client";
import { useState } from "react";
import type { KeyboardEvent, ReactNode } from "react";
import type { Product } from "@/types";

export default function ProductTabs({ p }: { p: Product }) {
  const tabs: { label: string; content: ReactNode }[] = [
    { label: "Description", content: <p>{p.description}</p> },
    { label: "Specifications", content: <table className="spec"><tbody>{Object.entries(p.specs).map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}</tbody></table> },
    { label: "Guidance & Safety", content: <ul>{p.safety.map((b) => <li key={b}>{b}</li>)}</ul> },
  ];
  const [a, setA] = useState(0);
  const key = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") setA((current) => (current + 1) % tabs.length);
    if (e.key === "ArrowLeft") setA((current) => (current + tabs.length - 1) % tabs.length);
  };
  return (
    <section className="tabs wrap" aria-label="Product information">
      <div className="tablist" role="tablist" onKeyDown={key}>{tabs.map(({ label }, i) => <button key={label} role="tab" id={`t${i}`} aria-selected={a === i} aria-controls={`pn${i}`} tabIndex={a === i ? 0 : -1} className={a === i ? "on" : ""} onClick={() => setA(i)}>{label}</button>)}</div>
      <div className="tabpanel" role="tabpanel" id={`pn${a}`} aria-labelledby={`t${a}`}>{tabs[a].content}<p className="hint">Demo content – pending client-approved product information.</p></div>
    </section>
  );
}
