// API abstraction layer. MOCK mode (default) serves lib/mockData.js; API mode calls the future backend
// (see docs/API_CONTRACTS.md). Components must only import data helpers from here.
import { MOCK, API, SITE } from "./config";
import { PRODUCTS, CATEGORIES, AGES, SERIES, BANNERS, FAQS } from "./mockData";
import { getProductPath } from "./productUrls";
export { API, SITE };

export async function get(path) {           // server-side fetch
  try { const r = await fetch(`${API}/api${path}`, { next: { revalidate: 60 } }); return r.ok ? await r.json() : null; }
  catch { return null; }
}
export async function call(path, { method = "GET", body, token } = {}) {   // client-side
  const r = await fetch(`${API}/api${path}`, { method, headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Token ${token}` } : {}) }, body: body ? JSON.stringify(body) : undefined });
  const data = r.status === 204 ? {} : await r.json().catch(() => ({}));
  if (!r.ok) throw data;
  return data;
}
export const errText = (e) => typeof e === "string" ? e : Object.values(e || {}).flat().map(String).join(" ") || "Something went wrong.";

const strip = ({ description, benefits, howToPlay, specs, safety, care, returnInfo, reviews, ...card }) => card;
export const productCard = strip;

export async function getTaxonomy() {
  if (MOCK) return { categories: CATEGORIES, ages: AGES, series: SERIES };
  return (await get("/taxonomy/")) || { categories: [], ages: [], series: [] };
}
export async function getBanners() { return MOCK ? BANNERS : (await get("/banners/")) || []; }
export async function getFaqs() { return MOCK ? FAQS : (await get("/faqs/")) || []; }
export async function getProduct(slug) {
  if (MOCK) return PRODUCTS.find((p) => p.slug === slug) || null;
  return get(`/products/${slug}/`);
}
export async function getRelated(p, n = 4) {
  if (!MOCK) return (await get(`/products/${p.slug}/related/`)) || [];
  return PRODUCTS.filter((x) => x.id !== p.id && (x.category === p.category || x.series === p.series)).slice(0, n).map(strip);
}
export async function getBySlugs(slugs) {
  if (!slugs.length) return [];
  if (MOCK) return slugs.map((s) => PRODUCTS.find((p) => p.slug === s)).filter(Boolean).map(strip);
  return (await call(`/products/?slugs=${slugs.join(",")}`)).items || [];
}
export async function getHome() {
  const r = await queryProducts({ perPage: 100 });
  const it = r.items;
  return { best: it.filter((p) => p.bestseller), newest: it.filter((p) => p.isNew), featured: it.filter((p) => p.featured) };
}
export const SORTS = [["featured", "Featured"], ["best", "Best Sellers"], ["price-asc", "Price: Low to High"], ["price-desc", "Price: High to Low"], ["new", "New Arrivals"], ["name", "Name: A to Z"]];
const arr = (v) => (Array.isArray(v) ? v : v ? String(v).split(",") : []);

export async function queryProducts(p = {}) {
  if (!MOCK) {
    const qs = new URLSearchParams(Object.entries(p).filter(([, v]) => v && v.length)).toString();
    return (await call(`/products/?${qs}`)) ;
  }
  const q = (p.q || "").toLowerCase().trim(), cat = arr(p.category), age = arr(p.age), ser = arr(p.series), mat = arr(p.material);
  let items = PRODUCTS.filter((x) => {
    if (cat.length && !cat.includes(x.category)) return false;
    if (age.length && !age.includes(x.ageGroup)) return false;
    if (ser.length && !ser.includes(x.series)) return false;
    if (mat.length && !mat.includes(x.material.split(" ")[0].toLowerCase())) return false;
    if (p.min && x.price < +p.min) return false;
    if (p.max && x.price > +p.max) return false;
    if (p.availability === "in" && x.stock <= 0) return false;
    if (p.availability === "out" && x.stock > 0) return false;
    if (q) {
      const hay = [x.name, x.sku, x.short, CATEGORIES.find((c) => c.slug === x.category)?.name, SERIES.find((s) => s.slug === x.series)?.name, x.ageLabel].join(" ").toLowerCase();
      if (!q.split(/\s+/).every((t) => hay.includes(t))) return false;
    }
    return true;
  });
  const s = p.sort || "featured";
  const by = { "price-asc": (a, b) => a.price - b.price, "price-desc": (a, b) => b.price - a.price, name: (a, b) => a.name.localeCompare(b.name),
    new: (a, b) => b.createdAt - a.createdAt, best: (a, b) => +b.bestseller - +a.bestseller || b.reviewCount - a.reviewCount, featured: (a, b) => +b.featured - +a.featured || a.id - b.id }[s];
  items = [...items].sort(by);
  const total = items.length, per = +p.perPage || 12;
  return { total, items: items.slice(0, per * (+p.page || 1)).map(strip) };
}
export async function suggest(q) {
  if (!MOCK) return (await call(`/suggest/?q=${encodeURIComponent(q)}`)) || [];
  const r = await queryProducts({ q, perPage: 6 });
  return r.items.map((x) => ({ label: x.name, url: getProductPath(x), price: x.price, art: x.art }));
}
