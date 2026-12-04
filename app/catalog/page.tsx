import ListingPage from "@/app/components/ListingPage";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta("Shop All Toys", "Browse wooden and early-learning toys by age, series and category.");
export default function Page() { return <ListingPage title="All Toys" desc="Search, filter and sort the full demo collection." crumbs={[["Shop", "/catalog"]]} preset={{}} />; }
