"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { ToyArt } from "./ToyImage";

export default function TaxonomyScroller({ title, id, items, basePath, cardClassName = "tile" }) {
  const sectionRef = useRef(null);
  const stickyRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const sticky = stickyRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const header = document.querySelector(".header");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = window.matchMedia("(min-width: 768px)");
    let maxOffset = 0;
    let start = 0;
    let frame = 0;

    const update = () => {
      frame = 0;
      if (reducedMotion.matches) return;
      const offset = Math.min(maxOffset, Math.max(0, window.scrollY - start));
      track.style.transform = `translate3d(${-offset}px, 0, 0)`;
    };

    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    const measure = () => {
      const stickyTop = header?.getBoundingClientRect().height || 0;
      section.style.setProperty("--taxonomy-sticky-top", `${stickyTop}px`);
      const gap = parseFloat(window.getComputedStyle(track).columnGap) || 0;
      const cardWidth = desktop.matches ? (viewport.clientWidth - gap * 3) / 4 : 200;
      track.style.setProperty("--taxonomy-card-width", `${cardWidth}px`);

      if (reducedMotion.matches) {
        section.style.height = "";
        track.style.transform = "";
        return;
      }

      maxOffset = Math.max(0, track.scrollWidth - viewport.clientWidth);
      section.style.height = `${sticky.getBoundingClientRect().height + maxOffset}px`;
      start = window.scrollY + section.getBoundingClientRect().top - stickyTop;
      scheduleUpdate();
    };

    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(sticky);
    resizeObserver.observe(viewport);
    resizeObserver.observe(track);
    if (header) resizeObserver.observe(header);

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", measure);
    reducedMotion.addEventListener("change", measure);
    measure();

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", measure);
      reducedMotion.removeEventListener("change", measure);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={sectionRef} className="sec taxonomy-scroll-section" aria-labelledby={id}>
      <div ref={stickyRef} className="taxonomy-scroll-sticky">
        <div className="wrap">
          <h2 id={id} className="center">{title}</h2>
          <div ref={viewportRef} className="taxonomy-scroll-viewport">
            <div ref={trackRef} className="taxonomy-track">
              {items.map((item) => (
                <Link key={item.slug} href={`${basePath}/${item.slug}`} className={cardClassName}>
                  <span className="tileart">{item.src ? <img src={item.src} alt={item.name} /> : <ToyArt art={item.art} label="" />}</span>
                  <h3>{item.name}</h3>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
