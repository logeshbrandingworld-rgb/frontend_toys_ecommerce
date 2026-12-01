import "./globals.css";
import Providers from "@/components/Providers";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getTaxonomy } from "@/lib/api";
import { SITE, SITE_URL, MOCK } from "@/lib/config";

export const metadata = { metadataBase: new URL(SITE_URL), title: { default: `${SITE} – Wooden & Learning Toys for Children`, template: `%s | ${SITE}` },
  description: "Natural-look wooden and early-learning toys for children (demo storefront).", robots: MOCK ? { index: false, follow: false } : undefined,
  openGraph: { siteName: SITE, type: "website" } };
export const viewport = { width: "device-width", initialScale: 1 };

export default async function RootLayout({ children }) {
  const tax = await getTaxonomy();
  return (<html lang="en"><body><Providers><a href="#main" className="skip">Skip to content</a><Header tax={tax} /><main id="main">{children}</main><Footer /></Providers></body></html>);
}
