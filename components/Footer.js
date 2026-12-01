import Link from "next/link";
import { COMPANY, SITE } from "@/lib/config";
import Newsletter from "./Newsletter";

export default function Footer() {
  return (
    <footer className="footer"><div className="wrap fgrid">
      <div><h3>About Us</h3><ul>
        <li><Link href="/our-story">Our Story</Link></li><li><Link href="/our-mission">Our Mission</Link></li><li><Link href="/privacy">Privacy Statement</Link></li>
        <li><Link href="/returns">Return Policy</Link></li><li><Link href="/contact">Contact Us</Link></li></ul></div>
      <div><h3>Products</h3><ul>
        <li><Link href="/catalog">All Products</Link></li><li><Link href="/age/12-months">Shop by Age</Link></li><li><Link href="/series/montessori">Shop by Series</Link></li>
        <li><Link href="/category/wooden-toys">Shop by Categories</Link></li><li><Link href="/wholesale">Wholesale</Link></li></ul></div>
      <div><h3>Company Details</h3><address>
        <b>{COMPANY.name}</b><br />{COMPANY.address}<br />📞 {COMPANY.phone}<br />✉ {COMPANY.email}<br />🕒 {COMPANY.hours}</address></div>
      <div><h3>Follow Us</h3><Newsletter compact />
        <ul className="social">{COMPANY.social.map((s) => <li key={s.name}><a href={s.url} aria-label={s.name}>{s.name}</a></li>)}</ul></div>
    </div><div className="copy">© {new Date().getFullYear()} {SITE}. All rights reserved. Demo storefront – placeholder content.</div></footer>
  );
}
