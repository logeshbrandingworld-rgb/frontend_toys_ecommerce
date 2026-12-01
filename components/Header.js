"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useApp } from "./Providers";
import SearchBox from "./SearchBox";
import { COMPANY, SITE } from "@/lib/config";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaPinterestP,
  FaYoutube,
  FaWhatsapp,
  FaTelegramPlane,
} from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";

const infoBarIcons = [
  { name: "Facebook", Icon: FaFacebookF, className: "facebook", color: "#1877F2", href: COMPANY.social.find((s) => s.name === "Facebook")?.url || "#" },
  { name: "Instagram", Icon: FaInstagram, className: "instagram", color: "#E4405F", href: COMPANY.social.find((s) => s.name === "Instagram")?.url || "#" },
  { name: "LinkedIn", Icon: FaLinkedinIn, className: "linkedin", color: "#0A66C2", href: "#" },
  { name: "Pinterest", Icon: FaPinterestP, className: "pinterest", color: "#E60023", href: "#" },
  { name: "YouTube", Icon: FaYoutube, className: "youtube", color: "#FF0000", href: COMPANY.social.find((s) => s.name === "YouTube")?.url || "#" },
  { name: "WhatsApp", Icon: FaWhatsapp, className: "whatsapp", color: "#25D366", href: `https://wa.me/${COMPANY.phone.replace(/[^\d]/g, "")}` },
  { name: "Telegram", Icon: FaTelegramPlane, className: "telegram", color: "#26A5E4", href: "#" },
];

const shopCategories = [
  ["Active Play", "/catalog?category=active-play"],
  ["Baby", "/catalog?category=baby"],
  ["Better Aging", "/catalog?category=better-aging"],
  ["Blocks & Construction", "/category/building-blocks"],
  ["Games & Puzzles", "/category/wooden-puzzles"],
  ["Learning & Education", "/category/montessori-toys"],
  ["Music", "/catalog?category=music"],
  ["PlanHome", "/catalog?category=planhome"],
  ["PlanMini", "/catalog?category=planmini"],
  ["Pretend Play", "/category/pretend-play", [
    ["Dollhouse", "/catalog?category=dollhouse"],
    ["Kitchen", "/catalog?category=kitchen"],
    ["PlanWorld", "/catalog?category=planworld"],
    ["Role Play", "/catalog?category=role-play"],
  ]],
  ["Push & Pull", "/category/pull-push"],
  ["Water Play", "/catalog?category=water-play"],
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
    { id: "cat", label: "Shop by Categories", items: shopCategories },
  ];
  const n = (x) => ready && x > 0 ? <b className="badge" aria-label={`${x} items`}>{x}</b> : null;
  const phoneHref = `tel:${COMPANY.phone.replace(/[^\d+]/g, "")}`;
  const isActive = (href) => href === "/" ? path === "/" : path === href || path.startsWith(`${href}/`) || (href.includes("?") && path === href.split("?")[0]);
  const groupActive = (g) => g.items.some(([label, href, children]) => isActive(href) || children?.some(([, childHref]) => isActive(childHref)));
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
              <FcGoogle className="google-mark" aria-hidden="true" /><span>4.6</span><span className="rating-stars" aria-hidden="true">★★★★★</span>
            </span>
            <div className="info-icons" role="group" aria-label="Social media and Blog">
              {infoBarIcons.map(({ name, Icon, className, color, href }) => (
                <a key={name} href={href} className={`info-icon ${className}`} style={{ color }} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${name}`} title={name}>
                  <Icon aria-hidden="true" style={{ color }} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="wrap mainbar">
        <button className="iconbtn burger" aria-label="Open menu" aria-expanded={mobile} onClick={() => setMobile(true)}>☰</button>
        <Link href="/" className="logolink"><img src="/3ITOYS Toy Logo.avif" alt={`${SITE} logo`} className="logo" /></Link>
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
          <li><Link href="/" className={path === "/" ? "active" : ""} aria-current={path === "/" ? "page" : undefined}>Home</Link></li>
          {groups.map((g) => (
            <li key={g.id} className={`has ${groupActive(g) ? "active" : ""}`} onMouseEnter={() => window.innerWidth > 900 && setMenu(g.id)} onMouseLeave={() => window.innerWidth > 900 && setMenu(null)}>
              <button className={groupActive(g) ? "active" : ""} aria-expanded={menu === g.id} aria-current={groupActive(g) ? "page" : undefined} aria-controls={`m-${g.id}`} onClick={() => setMenu(menu === g.id ? null : g.id)}>{g.label} <span aria-hidden>▾</span></button>
              <ul id={`m-${g.id}`} className={`mega ${menu === g.id ? "show" : ""}`}>
                {g.items.map(([l, h, children]) => (
                  <li key={h}>
                    <Link href={h}>{l}</Link>
                    {children && <ul className="mega-sub">{children.map(([childLabel, childHref]) => <li key={childHref}><Link href={childHref}>{childLabel}</Link></li>)}</ul>}
                  </li>
                ))}
              </ul>
            </li>
          ))}
          <li><Link href="/wholesale" className={isActive("/wholesale") ? "active" : ""} aria-current={isActive("/wholesale") ? "page" : undefined}>Wholesale</Link></li>
          <li><Link href="/about" className={isActive("/about") ? "active" : ""} aria-current={isActive("/about") ? "page" : undefined}>About Us</Link></li>
        </ul>
      </nav>
      {mobile && <div className="scrim" onClick={() => setMobile(false)} />}
    </header>
  );
}
