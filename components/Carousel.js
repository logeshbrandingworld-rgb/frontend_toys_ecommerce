"use client";
import { useRef } from "react";
export default function Carousel({ title, children, id }) {
  const r = useRef(null); const go = (d) => r.current?.scrollBy({ left: d * r.current.clientWidth * 0.85, behavior: "smooth" });
  const drag = useRef(null); const suppressClick = useRef(false);
  const onPointerDown = (event) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    drag.current = { pointerId: event.pointerId, startX: event.clientX, scrollLeft: r.current.scrollLeft, moved: false };
  };
  const onPointerMove = (event) => {
    const active = drag.current;
    if (!active || active.pointerId !== event.pointerId) return;
    const distance = event.clientX - active.startX;
    if (!active.moved && Math.abs(distance) < 5) return;
    if (!active.moved) {
      active.moved = true;
      event.currentTarget.setPointerCapture(event.pointerId);
      event.currentTarget.classList.add("dragging");
    }
    event.preventDefault();
    event.currentTarget.scrollLeft = active.scrollLeft - distance;
  };
  const finishDrag = (event) => {
    const active = drag.current;
    if (!active || active.pointerId !== event.pointerId) return;
    event.currentTarget.classList.remove("dragging");
    if (active.moved) {
      suppressClick.current = true;
      window.setTimeout(() => { suppressClick.current = false; }, 0);
    }
    drag.current = null;
  };
  const onClickCapture = (event) => {
    if (!suppressClick.current) return;
    event.preventDefault();
    event.stopPropagation();
    suppressClick.current = false;
  };
  return (
    <section className="sec wrap" aria-labelledby={id}>
      <div className="sechead"><h2 id={id}>{title}</h2>
        <div className="arrows"><button className="iconbtn round" onClick={() => go(-1)} aria-label={`Previous ${title}`}>‹</button><button className="iconbtn round" onClick={() => go(1)} aria-label={`Next ${title}`}>›</button></div></div>
      <div className="track" ref={r} tabIndex={0} role="group" aria-label={title} onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={finishDrag} onPointerCancel={finishDrag} onClickCapture={onClickCapture} onDragStart={(event) => event.preventDefault()}>{children}</div>
    </section>
  );
}
