import type { MetadataRoute } from "next";
import { MOCK, SITE_URL } from "@/lib/config";
export default function robots(): MetadataRoute.Robots { return MOCK ? { rules: { userAgent: "*", disallow: "/" } } : { rules: { userAgent: "*", allow: "/", disallow: ["/cart", "/checkout", "/account"] }, sitemap: `${SITE_URL}/sitemap.xml` }; }
