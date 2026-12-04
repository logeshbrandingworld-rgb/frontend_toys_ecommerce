// Central, configurable site settings. Replace placeholders when client info is approved.
export const MOCK = (process.env.NEXT_PUBLIC_API_MODE || "mock") !== "api";
export const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
export const SITE = process.env.NEXT_PUBLIC_SITE_NAME || "Little Oak Toys";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || (process.env.NODE_ENV === "production" ? "https://3itoys.bwsoft.in" : "http://localhost:3000");
export const COMPANY = {
  name: "Saaskin Corporation Private Limited",
  contactPerson: "Rajesh H (Operations Manager)",
  address: "Address No 275 /184, First Floor, Office No 2, Golden Enclave, Periyar Evr Salai, P.h. Road, Kilpauk, Chennai - 600010, Tamil Nadu, India",
  phone: "+91 98408 19191",
  alternatePhone: "+91 9840819191",
  email: "3itoys@gmail.com",
  hours: "Working Days (Mon to Sat)",
  social: [{ name: "Instagram", url: "#" }, { name: "Facebook", url: "#" }, { name: "YouTube", url: "#" }],
};
export const ANNOUNCEMENT = "Demo store – sample products, prices and policies are placeholders";
export const SHIPPING = { flat: 60, freeAbove: 999, express: 150 };   // demo values (INR)
export const DEMO_COUPONS: Record<string, { percent: number; label: string }> = { DEMO10: { percent: 10, label: "10% off (demo coupon)" } };
export const fmt = (n?: number) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n || 0);
export const pct = (p: number, m?: number) => (m && m > p ? Math.round(((m - p) / m) * 100) : 0);
