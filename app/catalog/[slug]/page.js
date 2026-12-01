import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import ProductView from "@/components/ProductView";
import ProductTabs from "@/components/ProductTabs";
import FaqList from "@/components/FaqList";
import RecentlyViewed from "@/components/RecentlyViewed";
import ProductCard from "@/components/ProductCard";
import { getProduct, getRelated, getFaqs, getTaxonomy } from "@/lib/api";
import { PRODUCTS } from "@/lib/mockData";
import { MOCK } from "@/lib/config";
import { buildMeta, productJsonLd, clip } from "@/lib/seo";

export function generateStaticParams() { return MOCK ? PRODUCTS.map((p) => ({ slug: p.slug })) : []; }
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = await getProduct(slug); if (!p) return {};
  return buildMeta({}, { title: p.name, description: clip(p.short) });
}
export default async function Page({ params }) {
  const { slug } = await params;
  const p = await getProduct(slug); if (!p) notFound();
  const [related, faqs, tax] = await Promise.all([getRelated(p), getFaqs(), getTaxonomy()]);
  const cat = tax.categories.find((c) => c.slug === p.category); const ld = productJsonLd(p);
  return (<>
    {ld && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />}
    <Breadcrumbs items={[["Home", "/"], ["Shop", "/catalog"], [cat?.name || "Category", `/category/${p.category}`], [p.name]]} />
    <ProductView p={p} /><ProductTabs p={p} />
    {related.length > 0 && <section className="sec wrap"><h2>Related Products</h2><div className="pgrid">{related.map((r) => <ProductCard key={r.id} p={r} showRating={false} />)}</div></section>}
    <FaqList faqs={faqs} /><RecentlyViewed current={p.slug} /></>);
}
