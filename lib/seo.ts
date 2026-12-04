import type { Metadata } from "next";
import { SITE, MOCK, SITE_URL } from "./config";
import { getProductPath } from "./productUrls";
// Builds Next.js metadata. Demo (mock) mode is always noindex so demo products are never indexed.
export function buildMeta(o: Record<string, any> = {}, fb: Record<string, any> = {}): Metadata {
  const t = o.seo_title || fb.title;
  const description = o.meta_description || fb.description || undefined;
  const images = o.og_image ? [o.og_image] : fb.image ? [fb.image] : undefined;
  const m: Metadata = { title: fb.absolute && t ? { absolute: t } : t, description,
    openGraph: { title: t || SITE, description, images, siteName: SITE, type: "website" }, twitter: { card: images ? "summary_large_image" : "summary" } };
  if (o.canonical_url) m.alternates = { canonical: o.canonical_url };
  if (MOCK || o.noindex || fb.noindex) m.robots = { index: false, follow: false };
  return m;
}
export const pageMeta = (title: string, description?: string) => buildMeta({}, { title, description });
export const clip = (s = "", n = 155): string => (s.length > n ? s.slice(0, n - 1).trimEnd() + "…" : s);
// Product structured data – only emitted when real (non-mock) data is in use.
export function productJsonLd(p: any) {
  if (MOCK) return null;
  return { "@context": "https://schema.org", "@type": "Product", name: p.name, sku: p.sku, description: clip(p.short, 300),
    offers: { "@type": "Offer", priceCurrency: "INR", price: p.price, availability: p.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock", url: `${SITE_URL}${getProductPath(p)}` } };
}
