import { notFound, permanentRedirect } from "next/navigation";
import Breadcrumbs from "@/app/components/Breadcrumbs";
import ProductView from "@/app/components/ProductView";
import ProductTabs from "@/app/components/ProductTabs";
import FaqList from "@/app/components/FaqList";
import ProductCard from "@/app/components/ProductCard";
import { getProduct, getRelated, getFaqs, getTaxonomy } from "@/client-api";
import { PRODUCTS } from "@/lib/mockData";
import { MOCK } from "@/lib/config";
import { buildMeta, productJsonLd, clip } from "@/lib/seo";
import { getProductPath } from "@/lib/productUrls";

export function generateStaticParams() {
  return MOCK
    ? PRODUCTS.map((product) => ({
      productPath: [product.category, product.series, product.slug].filter(Boolean),
    }))
    : [];
}

export async function generateMetadata({ params }) {
  const { productPath = [] } = await params;
  const slug = productPath[productPath.length - 1];
  const product = slug ? await getProduct(slug) : null;
  if (!product) return {};
  return buildMeta({}, { title: product.name, description: clip(product.short) });
}

export default async function ProductPage({ params }) {
  const { productPath = [] } = await params;
  const slug = productPath[productPath.length - 1];
  const product = slug ? await getProduct(slug) : null;
  if (!product) notFound();

  const requestedPath = `/${productPath.map(encodeURIComponent).join("/")}`;
  const canonicalPath = getProductPath(product);
  if (requestedPath !== canonicalPath) permanentRedirect(canonicalPath);

  const [related, faqs, taxonomy] = await Promise.all([
    getRelated(product),
    getFaqs(),
    getTaxonomy(),
  ]);
  const category = taxonomy.categories.find((item) => item.slug === product.category);
  const jsonLd = productJsonLd(product);

  return (
    <>
      {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />}
      <Breadcrumbs items={[["Home", "/"], ["Shop", "/catalog"], [category?.name || "Category", `/category/${product.category}`], [product.name]]} />
      <ProductView p={product} />
      <ProductTabs p={product} />
      {related.length > 0 && <section className="sec wrap"><h2>Related Products</h2><div className="pgrid">{related.map((item) => <ProductCard key={item.id} p={item} />)}</div></section>}
      <FaqList faqs={faqs} />
    </>
  );
}
