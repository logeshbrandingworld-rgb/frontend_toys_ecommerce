import { MOCK, SITE_URL } from "@/lib/config";
export default function robots() { return MOCK ? { rules: { userAgent: "*", disallow: "/" } } : { rules: { userAgent: "*", allow: "/", disallow: ["/cart", "/checkout", "/account"] }, sitemap: `${SITE_URL}/sitemap.xml` }; }
