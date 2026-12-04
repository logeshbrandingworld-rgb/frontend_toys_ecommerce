import { notFound } from "next/navigation";
import ListingPage from "@/app/components/ListingPage";
import { getTaxonomy } from "@/client-api";
import { pageMeta } from "@/lib/seo";
const find = async (s) => (await getTaxonomy()).categories.find((x) => x.slug === s);
export async function generateMetadata({ params }) { const { slug } = await params; const x = await find(slug); return x ? pageMeta(x.name, "Browse toys: " + x.name) : {}; }
export default async function Page({ params }) {
  const { slug } = await params;
  const x = await find(slug); if (!x) notFound();
  return <ListingPage title={x.name} desc={x.desc} crumbs={[["Shop by Categories", "/catalog"]]} preset={{ category: slug }} />;
}
