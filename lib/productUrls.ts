export function getProductPath(product?: { slug?: string; category?: string; series?: string } | null): string {
  if (!product?.slug) return "/catalog";
  if (!product.category) return `/catalog/${encodeURIComponent(product.slug)}`;
  return [product.category, product.series, product.slug]
    .filter(Boolean)
    .map(encodeURIComponent)
    .reduce((path, segment) => `${path}/${segment}`, "");
}
