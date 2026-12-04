import Link from "next/link";
import { COMPANY, SITE } from "@/lib/config";
import Newsletter from "./Newsletter";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-sky" aria-label="Little Oak play scene">
        <div className="footer-cloud cloud-one" aria-hidden="true" />
        <div className="footer-cloud cloud-two" aria-hidden="true" />
        <svg className="footer-headline" viewBox="0 0 1200 170" role="img" aria-label="Better Kids, Better World, through Sustainable Play">
          <defs>
            <path id="footer-headline-path" d="M 70 145 Q 600 15 1130 145" />
          </defs>
          <text>
            <textPath href="#footer-headline-path" startOffset="50%" textAnchor="middle" textLength="1080" lengthAdjust="spacingAndGlyphs">
              <tspan fill="#EF7352">Better Kids, Better World, </tspan>
              <tspan fill="#DE9C38">through Sustainable Play</tspan>
            </textPath>
          </text>
        </svg>
        <div className="footer-toys" aria-hidden="true">
          <span className="footer-toy toy-tree">▲</span>
          <span className="footer-toy toy-stack">●<small>■</small></span>
          <span className="footer-toy toy-rattle">●<small>▰</small></span>
          <span className="footer-toy toy-car">▰<small>● ●</small></span>
        </div>
      </div>
      <div className="footer-body">
        <div className="wrap fgrid">
          <div><h3>About Us</h3><ul>
            <li><Link href="/our-story">Our Story</Link></li><li><Link href="/our-mission">Our Mission</Link></li><li><Link href="/privacy">Privacy Statement</Link></li>
            <li><Link href="/returns">Return Policy</Link></li><li><Link href="/contact">Contact Us</Link></li></ul></div>
          <div><h3>Products</h3><ul>
            <li><Link href="/catalog">All Products</Link></li><li><Link href="/age/12-months">Shop by Age</Link></li><li><Link href="/series/montessori">Shop by Series</Link></li>
            <li><Link href="/category/wooden-toys">Shop by Categories</Link></li><li><Link href="/wholesale">Wholesale</Link></li></ul></div>
          <div className="company-details"><h3>Company Details</h3><address>
            <b>{COMPANY.name}</b>
            <div className="company-detail-row"><span className="company-detail-icon" aria-hidden="true">●</span><span><strong>Contact Person</strong><br />{COMPANY.contactPerson}</span></div>
            <div className="company-detail-row"><span className="company-detail-icon" aria-hidden="true">●</span><span><strong>Address</strong><br />{COMPANY.address}</span></div>
          </address></div>
          <div className="company-contact-details"><h3>Get Directions &amp; Call Us</h3><address>
            <a className="company-directions" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(COMPANY.address)}`} target="_blank" rel="noopener noreferrer">Get Directions</a>
            <div className="company-detail-row"><span className="company-detail-icon" aria-hidden="true">☎</span><span><strong>Call Us</strong><br /><a href={`tel:${COMPANY.phone.replace(/[^\d+]/g, "")}`}>{COMPANY.phone}</a>{COMPANY.alternatePhone.replace(/[^\d]/g, "") !== COMPANY.phone.replace(/[^\d]/g, "") && <>/<a href={`tel:${COMPANY.alternatePhone.replace(/[^\d+]/g, "")}`}>{COMPANY.alternatePhone}</a></>}<br />{COMPANY.hours}</span></div>
            <div className="company-actions">
              <a href={`mailto:${COMPANY.email}`}>✉ Send Email</a>
            </div>
          </address></div>
          <div><h3>3ITOYS</h3><Newsletter compact />
            <ul className="social">{COMPANY.social.map((s) => <li key={s.name}><a href={s.url} aria-label={s.name}>{s.name}</a></li>)}</ul></div>
        </div>
        <div className="copy">© {new Date().getFullYear()} {SITE}. All rights reserved.</div>
      </div>
    </footer>
  );
}
