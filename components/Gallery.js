"use client";
import { useEffect, useRef, useState } from "react";
import ToyImage from "./ToyImage";

export default function Gallery({ images, video, name }) {
  const [i, setI] = useState(0); const [box, setBox] = useState(false); const [vid, setVid] = useState(false); const sx = useRef(0);
  const n = images.length;
  useEffect(() => { setI(0); setVid(false); }, [images]);
  useEffect(() => {
    if (!box) return;
    const k = (e) => { if (e.key === "Escape") setBox(false); if (e.key === "ArrowRight") setI((x) => (x + 1) % n); if (e.key === "ArrowLeft") setI((x) => (x + n - 1) % n); };
    document.addEventListener("keydown", k); document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [box, n]);
  const swipe = (e) => { const d = e.changedTouches[0].clientX - sx.current; if (Math.abs(d) > 40) setI((x) => (d < 0 ? (x + 1) % n : (x + n - 1) % n)); };
  return (
    <div className="gallery">
      <div className="gmain" onTouchStart={(e) => (sx.current = e.touches[0].clientX)} onTouchEnd={swipe}>
        {vid && video ? <video src={video} controls autoPlay className="pimg" /> :
          <button className="zoom" onClick={() => setBox(true)} aria-label="Open fullscreen gallery"><ToyImage item={images[i]} alt={`${name} – ${images[i].label}`} lazy={false} /><span className="zhint">⤢ Zoom</span></button>}
      </div>
      <ul className="thumbs" aria-label="Product images">
        {images.map((im, k) => <li key={k}><button className={k === i && !vid ? "on" : ""} onClick={() => { setI(k); setVid(false); }} aria-label={`View image ${k + 1}: ${im.label}`} aria-current={k === i && !vid}><ToyImage item={im} alt="" /></button></li>)}
        {video && <li><button className={vid ? "on" : ""} onClick={() => setVid(true)} aria-label="Play product video">▶</button></li>}
      </ul>
      {box && <div className="lightbox" role="dialog" aria-modal="true" aria-label="Product images fullscreen" onClick={() => setBox(false)}>
        <button className="iconbtn lbclose" aria-label="Close" onClick={() => setBox(false)} autoFocus>✕</button>
        <button className="iconbtn round lbprev" aria-label="Previous image" onClick={(e) => { e.stopPropagation(); setI((i + n - 1) % n); }}>‹</button>
        <div className="lbimg" onClick={(e) => e.stopPropagation()}><ToyImage item={images[i]} alt={`${name} – ${images[i].label}`} lazy={false} /></div>
        <button className="iconbtn round lbnext" aria-label="Next image" onClick={(e) => { e.stopPropagation(); setI((i + 1) % n); }}>›</button>
      </div>}
    </div>
  );
}
