"use client";
import { useState } from "react";
export default function ProductTabs({ p }) {
  const T = [
    ["Description", <p key="d">{p.description}</p>],
    ["Why Play", <ul key="w">{p.benefits.map((b) => <li key={b}>{b}</li>)}</ul>],
    ["How to Play", <ol key="h">{p.howToPlay.map((b) => <li key={b}>{b}</li>)}</ol>],
    ["Specifications", <table key="s" className="spec"><tbody>{Object.entries(p.specs).map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}</tbody></table>],
    ["Guidance & Safety", <ul key="g">{p.safety.map((b) => <li key={b}>{b}</li>)}</ul>],
    ["Care", <ul key="c">{p.care.map((b) => <li key={b}>{b}</li>)}</ul>],
    ["Return & Exchange", <p key="r">{p.returnInfo}</p>],
  ];
  const [a, setA] = useState(0);
  const key = (e) => { if (e.key === "ArrowRight") setA((a + 1) % T.length); if (e.key === "ArrowLeft") setA((a + T.length - 1) % T.length); };
  return (
    <section className="tabs wrap" aria-label="Product information">
      <div className="tablist" role="tablist" onKeyDown={key}>{T.map(([l], i) => <button key={l} role="tab" id={`t${i}`} aria-selected={a === i} aria-controls={`pn${i}`} tabIndex={a === i ? 0 : -1} className={a === i ? "on" : ""} onClick={() => setA(i)}>{l}</button>)}</div>
      <div className="tabpanel" role="tabpanel" id={`pn${a}`} aria-labelledby={`t${a}`}>{T[a][1]}<p className="hint">Demo content – pending client-approved product information.</p></div>
    </section>
  );
}
