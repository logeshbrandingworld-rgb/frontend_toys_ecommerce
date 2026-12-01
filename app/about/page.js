import Link from "next/link";
import InfoPage from "@/components/InfoPage";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta("About Us", "Learn about our toys and our approach.");
export default function Page() { return <InfoPage title="About Us"><p>We offer natural-look wooden and early-learning toys for children. [Company introduction – to be provided by client]</p><p>Read <Link href="/our-story">Our Story</Link> and <Link href="/our-mission">Our Mission</Link>.</p></InfoPage>; }
