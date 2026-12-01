"use client";
import { useRef } from "react";
export default function Carousel({ title, children, id }) {
  const r = useRef(null); const go = (d) => r.current?.scrollBy({ left: d * r.current.clientWidth * 0.85, behavior: "smooth" });
  return (
    <section className="sec wrap" aria-labelledby={id}>
      <div className="sechead"><h2 id={id}>{title}</h2>
        <div className="arrows"><button className="iconbtn round" onClick={() => go(-1)} aria-label={`Previous ${title}`}>‹</button><button className="iconbtn round" onClick={() => go(1)} aria-label={`Next ${title}`}>›</button></div></div>
      <div className="track" ref={r} tabIndex={0} role="group" aria-label={title}>{children}</div>
    </section>
  );
}
