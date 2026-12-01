"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { ToyArt } from "./ToyImage";
export default function HeroBanner({ banners }) {
  const [i, setI] = useState(0); const b = banners[i]; const n = banners.length;
  const startX = useRef(0);
  const swiping = useRef(false);
  const onTouchStart = (event) => {
    startX.current = event.touches[0].clientX;
    swiping.current = false;
  };
  const onTouchMove = (event) => {
    if (Math.abs(event.touches[0].clientX - startX.current) > 10) swiping.current = true;
  };
  const onTouchEnd = (event) => {
    if (!swiping.current) return;
    const distance = event.changedTouches[0].clientX - startX.current;
    if (Math.abs(distance) > 45) setI((current) => (distance < 0 ? (current + 1) % n : (current + n - 1) % n));
  };
  return (
    <section className={`hero ${b.src ? "hero-image" : ""}`} style={b.src ? undefined : { background: b.bg }} aria-roledescription="carousel" aria-label="Featured banners" onTouchStart={onTouchStart} onTouchMove={onTouchMove} onTouchEnd={onTouchEnd}>
      {b.src ? <>
        <div className="wrap hero-image-wrap">
          <button type="button" className="hero-image-link" aria-label={`Show next banner: ${b.title}`} onClick={() => setI((current) => (current + 1) % n)}>
            <img src={b.src} alt="Wooden toys for curious little learners" width="2172" height="724" fetchPriority="high" draggable="false" />
          </button>
        </div>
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
