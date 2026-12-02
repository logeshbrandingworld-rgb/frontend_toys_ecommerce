import { notFound, permanentRedirect } from "next/navigation";
import { getProduct } from "@/lib/api";
import { getProductPath } from "@/lib/productUrls";

export default async function LegacyProductRedirect({ params }) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();
  permanentRedirect(getProductPath(product));
}
