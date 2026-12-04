import { MOCK } from "@/lib/config";
import { PRODUCTS, CATEGORIES, SERIES } from "@/lib/mockData";
import { getProductPath } from "@/lib/productUrls";
import type { Product, ProductCard, ProductQuery, ProductQueryResult, Suggestion } from "@/types";
import { get, call } from "./http";

export const productCard = ({ description, benefits, howToPlay, specs, safety, care, returnInfo, reviews, ...card }: Product): ProductCard => card;
const strip = productCard;

export const SORTS: [string, string][] = [["featured", "Featured"], ["best", "Best Sellers"], ["price-asc", "Price: Low to High"], ["price-desc", "Price: High to Low"], ["new", "New Arrivals"], ["name", "Name: A to Z"]];
const arr = (v: any): string[] => (Array.isArray(v) ? v : v ? String(v).split(",") : []);

export async function getProduct(slug: string): Promise<Product | null> {
  if (MOCK) return PRODUCTS.find((p) => p.slug === slug) || null;
  return get<Product>(`/products/${slug}/`);
}
export async function getRelated(p: Product, n = 4): Promise<ProductCard[]> {
  if (!MOCK) return (await get<ProductCard[]>(`/products/${p.slug}/related/`)) || [];
  return PRODUCTS.filter((x) => x.id !== p.id && (x.category === p.category || x.series === p.series)).slice(0, n).map(strip);
}
export async function getBySlugs(slugs: string[]): Promise<ProductCard[]> {
  if (!slugs.length) return [];
  if (MOCK) return slugs.map((s) => PRODUCTS.find((p) => p.slug === s)).filter(Boolean).map(strip);
  return (await call(`/products/?slugs=${slugs.join(",")}`)).items || [];
}
export async function queryProducts(p: ProductQuery = {}): Promise<ProductQueryResult> {
  if (!MOCK) {
    const qs = new URLSearchParams(Object.entries(p).filter(([, v]) => v && (v as any).length).map(([k, v]) => [k, String(v)])).toString();
    return await call<ProductQueryResult>(`/products/?${qs}`);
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
  const by = ({ "price-asc": (a: Product, b: Product) => a.price - b.price, "price-desc": (a: Product, b: Product) => b.price - a.price, name: (a: Product, b: Product) => a.name.localeCompare(b.name),
    new: (a: Product, b: Product) => b.createdAt - a.createdAt, best: (a: Product, b: Product) => +b.bestseller - +a.bestseller || b.reviewCount - a.reviewCount, featured: (a: Product, b: Product) => +b.featured - +a.featured || a.id - b.id } as Record<string, (a: Product, b: Product) => number>)[s];
  items = [...items].sort(by);
  const total = items.length, per = +(p.perPage || 0) || 12;
  return { total, items: items.slice(0, per * (+(p.page || 0) || 1)).map(strip) };
}
export async function getHome() {
  const r = await queryProducts({ perPage: 100 });
  const it = r.items;
  return { best: it.filter((p) => p.bestseller), newest: it.filter((p) => p.isNew), featured: it.filter((p) => p.featured) };
}
export async function suggest(q: string): Promise<Suggestion[]> {
  if (!MOCK) return (await call<Suggestion[]>(`/suggest/?q=${encodeURIComponent(q)}`)) || [];
  const r = await queryProducts({ q, perPage: 6 });
  return r.items.map((x) => ({ label: x.name, url: getProductPath(x), price: x.price, art: x.art }));
}
