"use client";
import { useState } from "react";
// Renders a real image when `src` exists (with fallback), otherwise a lightweight SVG placeholder illustration.
const P = ["#F2B8A2", "#F6DC8B", "#B7D3E6", "#E8B4C0"];
export function ToyArt({ art = {} as any, label = "" }) {
  const c = art.color || "#A9C5A0";
  const s = {
    stacker: <><rect x="94" y="30" width="12" height="140" rx="6" fill="#D9B88F"/><rect x="40" y="140" width="120" height="26" rx="13" fill={c}/><rect x="52" y="112" width="96" height="26" rx="13" fill={P[0]}/><rect x="64" y="84" width="72" height="26" rx="13" fill={P[1]}/><rect x="76" y="56" width="48" height="26" rx="13" fill={P[2]}/></>,
    blocks: <><rect x="30" y="120" width="60" height="56" rx="8" fill={c}/><rect x="96" y="120" width="60" height="56" rx="8" fill={P[0]}/><rect x="62" y="62" width="60" height="56" rx="8" fill={P[1]}/><circle cx="92" cy="90" r="12" fill="#fff" opacity=".7"/></>,
    puzzle: <><rect x="35" y="35" width="130" height="130" rx="18" fill={c}/><circle cx="78" cy="82" r="20" fill="#FFF8EC"/><rect x="104" y="104" width="38" height="38" rx="8" fill="#FFF8EC"/><path d="M60 138l20-26 20 26z" fill="#FFF8EC"/></>,
    car: <><rect x="28" y="92" width="144" height="44" rx="14" fill={c}/><rect x="60" y="64" width="72" height="36" rx="12" fill={P[1]}/><circle cx="62" cy="144" r="18" fill="#6B4F3A"/><circle cx="140" cy="144" r="18" fill="#6B4F3A"/><circle cx="62" cy="144" r="7" fill="#F4E9D8"/><circle cx="140" cy="144" r="7" fill="#F4E9D8"/></>,
    rattle: <><rect x="94" y="110" width="12" height="62" rx="6" fill="#D9B88F"/><circle cx="100" cy="78" r="44" fill={c}/><circle cx="100" cy="78" r="22" fill="#FFF8EC"/><circle cx="100" cy="78" r="9" fill={P[0]}/></>,
    beads: <><path d="M30 150 C 60 60, 140 60, 170 150" stroke="#D9B88F" strokeWidth="6" fill="none"/><circle cx="48" cy="112" r="14" fill={c}/><circle cx="72" cy="86" r="14" fill={P[1]}/><circle cx="100" cy="76" r="14" fill={P[2]}/><circle cx="128" cy="86" r="14" fill={P[0]}/><circle cx="152" cy="112" r="14" fill={P[3]}/></>,
    animal: <><circle cx="100" cy="110" r="50" fill={c}/><circle cx="100" cy="62" r="30" fill={c}/><path d="M122 62l26 6-26 12z" fill={P[0]}/><circle cx="108" cy="56" r="5" fill="#4A3B2E"/><rect x="60" y="160" width="80" height="10" rx="5" fill="#6B4F3A"/></>,
    pot: <><rect x="48" y="86" width="104" height="70" rx="18" fill={c}/><rect x="40" y="76" width="120" height="16" rx="8" fill={P[1]}/><rect x="14" y="104" width="30" height="12" rx="6" fill="#D9B88F"/><rect x="156" y="104" width="30" height="12" rx="6" fill="#D9B88F"/><path d="M80 60c6-14-6-18 0-28M104 60c6-14-6-18 0-28" stroke="#C9BBA6" strokeWidth="5" fill="none" strokeLinecap="round"/></>,
  };
  return <svg viewBox="0 0 200 200" role="img" aria-label={label || "Toy illustration (placeholder)"} className="toyart" preserveAspectRatio="xMidYMid meet"><rect width="200" height="200" fill="#FBF6EA"/><circle cx="100" cy="100" r="86" fill="#F3EAD6"/>{s[art.shape] || s.blocks}</svg>;
}
export default function ToyImage({ item, alt = "", className = "", lazy = true }) {
  const [bad, setBad] = useState(false);
  if (item?.src && !bad) return <img src={item.src} alt={alt} className={`pimg ${className}`} loading={lazy ? "lazy" : "eager"} onError={() => setBad(true)} />;
  return <span className={`pimg ${className}`}><ToyArt art={item?.art || item} label={alt} /></span>;
}
