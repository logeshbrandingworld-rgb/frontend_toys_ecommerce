"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useApp } from "./Providers";
import SearchBox from "./SearchBox";
import { COMPANY, SITE } from "@/lib/config";

const infoBarIcons = [
  { name: "Facebook", mark: "f", className: "facebook" },
  { name: "Instagram", mark: "◎", className: "instagram" },
  { name: "LinkedIn", mark: "in", className: "linkedin" },
  { name: "Pinterest", mark: "P", className: "pinterest" },
  { name: "YouTube", mark: "▶", className: "youtube" },
  { name: "WhatsApp", mark: "☎", className: "whatsapp" },
  { name: "Telegram", mark: "➤", className: "telegram" },
];

export default function Header({ tax }) {
  const { ready, totals, wish, user } = useApp(); const path = usePathname();
  const [mobile, setMobile] = useState(false); const [menu, setMenu] = useState(null); const nav = useRef(null);
  useEffect(() => { setMobile(false); setMenu(null); }, [path]);
  useEffect(() => {
    const esc = (e) => e.key === "Escape" && (setMenu(null), setMobile(false));
    const out = (e) => nav.current && !nav.current.contains(e.target) && setMenu(null);
    document.addEventListener("keydown", esc); document.addEventListener("mousedown", out);
    return () => { document.removeEventListener("keydown", esc); document.removeEventListener("mousedown", out); };
  }, []);
  useEffect(() => { document.body.style.overflow = mobile ? "hidden" : ""; }, [mobile]);
  const groups = [
    { id: "age", label: "Shop by Age", items: tax.ages.map((a) => [a.label, `/age/${a.slug}`]) },
    { id: "series", label: "Shop by Series", items: tax.series.map((s) => [s.name, `/series/${s.slug}`]) },
    { id: "cat", label: "Shop by Categories", items: tax.categories.map((c) => [c.name, `/category/${c.slug}`]) },
  ];
  const n = (x) => ready && x > 0 ? <b className="badge" aria-label={`${x} items`}>{x}</b> : null;
  const phoneHref = `tel:${COMPANY.phone.replace(/[^\d+]/g, "")}`;
  return (
    <header className="header">
      <div className="infobar" role="group" aria-label="Contact, rating and social links">
        <div className="wrap infobar-inner">
          <div className="info-contact">
            <a href={phoneHref}><span aria-hidden="true">☎</span>{COMPANY.phone}</a>
            <a href={`mailto:${COMPANY.email}`}><span aria-hidden="true">✉</span>{COMPANY.email}</a>
          </div>
          <div className="info-links">
            <span className="info-rating" aria-label="Google rating 4.6 out of 5">
              <span className="google-mark" aria-hidden="true">G</span><span>4.6</span><span className="rating-stars" aria-hidden="true">★★★★★</span>
            </span>
            <div className="info-icons" role="group" aria-label="Social media and Blog">
              {infoBarIcons.map((icon) => <span key={icon.name} className={`info-icon ${icon.className}`} role="img" aria-label={`${icon.name} link unavailable`} title={`${icon.name} link unavailable`}>{icon.mark}</span>)}
              <span className="blog-label" title="Blog link unavailable">Blog</span>
            </div>
          </div>
        </div>
      </div>
      <div className="wrap mainbar">
        <button className="iconbtn burger" aria-label="Open menu" aria-expanded={mobile} onClick={() => setMobile(true)}>☰</button>
        <Link href="/" className="logolink"><img src="/Logo.avif" alt={`${SITE} logo`} className="logo" /></Link>
        <SearchBox />
        <div className="actions">
          <Link href={user ? "/account" : "/login"} aria-label="Account" className="iconbtn">👤<span className="lbl">{user ? "Account" : "Login"}</span></Link>
          <Link href="/wishlist" aria-label="Wishlist" className="iconbtn">♡<span className="lbl">Wishlist</span>{n(wish.length)}</Link>
          <Link href="/cart" aria-label="Cart" className="iconbtn">🛒<span className="lbl">Cart</span>{n(totals.count)}</Link>
        </div>
      </div>
      <nav className={`nav ${mobile ? "open" : ""}`} aria-label="Primary" ref={nav}>
        <div className="navhead"><b>Menu</b><button className="iconbtn" onClick={() => setMobile(false)} aria-label="Close menu">✕</button></div>
        <ul className="wrap navlist">
          <li><Link href="/">Home</Link></li>
          {groups.map((g) => (
            <li key={g.id} className="has" onMouseEnter={() => window.innerWidth > 900 && setMenu(g.id)} onMouseLeave={() => window.innerWidth > 900 && setMenu(null)}>
              <button aria-expanded={menu === g.id} aria-controls={`m-${g.id}`} onClick={() => setMenu(menu === g.id ? null : g.id)}>{g.label} <span aria-hidden>▾</span></button>
              <ul id={`m-${g.id}`} className={`mega ${menu === g.id ? "show" : ""}`}>
                {g.items.map(([l, h]) => <li key={h}><Link href={h}>{l}</Link></li>)}
              </ul>
            </li>
          ))}
          <li><Link href="/wholesale">Wholesale</Link></li>
          <li><Link href="/about">About Us</Link></li>
        </ul>
      </nav>
      {mobile && <div className="scrim" onClick={() => setMobile(false)} />}
    </header>
  );
}
