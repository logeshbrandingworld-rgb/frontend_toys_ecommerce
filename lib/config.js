// Central, configurable site settings. Replace placeholders when client info is approved.
export const MOCK = (process.env.NEXT_PUBLIC_API_MODE || "mock") !== "api";
export const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
export const SITE = process.env.NEXT_PUBLIC_SITE_NAME || "Little Oak Toys";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
export const COMPANY = {
  name: "Little Oak Toys Pvt. Ltd.",
  address: "275/1, 1st Floor, Green Park Road, Chennai, Tamil Nadu 600001",
  phone: "+91-9940116677",
  email: "hello@littleoaktoys.com",
  hours: "Mon–Sat, 10:00 AM – 6:00 PM",
  social: [{ name: "Instagram", url: "#" }, { name: "Facebook", url: "#" }, { name: "YouTube", url: "#" }],
};
export const ANNOUNCEMENT = "Demo store – sample products, prices and policies are placeholders";
export const SHIPPING = { flat: 60, freeAbove: 999, express: 150 };   // demo values (INR)
export const DEMO_COUPONS = { DEMO10: { percent: 10, label: "10% off (demo coupon)" } };
export const fmt = (n) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n || 0);
export const pct = (p, m) => (m && m > p ? Math.round(((m - p) / m) * 100) : 0);
