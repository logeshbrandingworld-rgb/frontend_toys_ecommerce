"use client";
import Link from "next/link";
import { useState } from "react";
import { ToyArt } from "./ToyImage";
export default function HeroBanner({ banners }) {
  const [i, setI] = useState(0); const b = banners[i]; const n = banners.length;
  return (
    <section className={`hero ${b.src ? "hero-image" : ""}`} style={b.src ? undefined : { background: b.bg }} aria-roledescription="carousel" aria-label="Featured banners">
      {b.src ? <>
        <Link href={b.href} className="hero-image-link" aria-label={`${b.cta}: ${b.title}`}><img src={b.src} alt="Wooden toys for curious little learners" width="2172" height="724" fetchPriority="high" /></Link>
        <h1 className="visually-hidden">{b.title}</h1>
      </> : (
        <div className="wrap herogrid">
          <div className="herotxt" aria-live="polite"><span className="eyebrow">Demo banner</span><h1>{b.title}</h1><p>{b.sub}</p><Link href={b.href} className="btn">{b.cta}</Link></div>
          <div className="heroart"><ToyArt art={b.art} label="Placeholder toy illustration" /></div>
        </div>
      )}
      {n > 1 && <div className="herocontrols">
        <button className="iconbtn round" aria-label="Previous banner" onClick={() => setI((i + n - 1) % n)}>‹</button>
        <div className="dots">{banners.map((x, k) => <button key={x.id} aria-label={`Show banner ${k + 1}`} aria-current={k === i} className={k === i ? "on" : ""} onClick={() => setI(k)} />)}</div>
        <button className="iconbtn round" aria-label="Next banner" onClick={() => setI((i + 1) % n)}>›</button></div>}
    </section>
  );
}
