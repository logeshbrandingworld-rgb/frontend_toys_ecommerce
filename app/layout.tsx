import "./globals.css";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import Providers from "@/app/components/Providers";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import { getTaxonomy } from "@/client-api";
import { SITE, SITE_URL, MOCK } from "@/lib/config";

export const metadata: Metadata = { metadataBase: new URL(SITE_URL), title: { default: `${SITE} – Wooden & Learning Toys for Children`, template: `%s | ${SITE}` },
  description: "Natural-look wooden and early-learning toys for children (demo storefront).", robots: MOCK ? { index: false, follow: false } : undefined,
  openGraph: { siteName: SITE, type: "website" } };
export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default async function RootLayout({ children }: { children: ReactNode }) {
  const tax = await getTaxonomy();
  return (<html lang="en"><body><Providers><a href="#main" className="skip">Skip to content</a><Header tax={tax} /><main id="main">{children}</main><Footer /></Providers></body></html>);
}
