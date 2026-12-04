import { notFound } from "next/navigation";
import ListingPage from "@/app/components/ListingPage";
import { getTaxonomy } from "@/client-api";
import { pageMeta } from "@/lib/seo";
const find = async (s) => (await getTaxonomy()).ages.find((x) => x.slug === s);
export async function generateMetadata({ params }) { const { slug } = await params; const x = await find(slug); return x ? pageMeta(x.label, "Browse toys: " + x.label) : {}; }
export default async function Page({ params }) {
  const { slug } = await params;
  const x = await find(slug); if (!x) notFound();
  return <ListingPage title={x.label} desc={"Toys recommended for this age group (demo)."} crumbs={[["Shop by Age", "/catalog"]]} preset={{ age: slug }} />;
}
