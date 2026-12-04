export interface Art { shape: string; color: string }
export interface Variant { id: string; type: string; label: string; color?: string; price?: number; mrp?: number; stock?: number; sku?: string; art?: Art; [k: string]: any }
export interface Review { name: string; rating: number; date: string; text: string }
export interface Age { slug: string; label: string; image: string; art: Art }
export interface Series { slug: string; name: string; blurb: string; src: string; art: Art }
export interface Category { slug: string; name: string; desc: string; src: string; art: Art; [k: string]: any }
export interface Banner { id: number; title: string; sub: string; cta: string; href: string; src: string; art: Art; bg: string }
export interface Faq { q: string; a: string }
export interface Taxonomy { categories: Category[]; ages: Age[]; series: Series[] }
export interface Product {
  id: number; slug: string; name: string; sku: string; category: string; series: string; ageGroup: string; ageLabel: string;
  src: string | null; hoverSrc?: string | null; art: Art; price: number; mrp: number; rating: number; reviewCount: number; stock: number;
  material: string; bestseller: boolean; isNew: boolean; featured: boolean; createdAt: number; short: string; description: string;
  benefits: string[]; variants: Variant[]; howToPlay: string[]; specs: Record<string, string>; safety: string[]; care: string[];
  returnInfo: string; reviews: Review[]; video: string | null; youtubeUrl: string | null; galleryYoutubeUrl: string | null;
}
export type ProductCard = Omit<Product, "description" | "benefits" | "howToPlay" | "specs" | "safety" | "care" | "returnInfo" | "reviews">;
export interface ProductQuery {
  q?: string; category?: string | string[]; age?: string | string[]; series?: string | string[]; material?: string | string[];
  min?: string | number; max?: string | number; availability?: string; sort?: string; page?: string | number; perPage?: string | number; slugs?: string;
}
export interface ProductQueryResult { total: number; items: ProductCard[] }
export interface Suggestion { label: string; url: string; price: number; art: Art }
export interface CartLine {
  key: string; id: number; slug: string; category: string; series: string; name: string; ageLabel: string; src: string | null; art: Art;
  variantLabel: string; sku: string; price: number; mrp: number; stock: number; qty: number;
}
export interface DemoUser { name: string; email: string; [k: string]: any }
