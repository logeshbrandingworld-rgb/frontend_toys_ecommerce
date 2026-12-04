import Link from "next/link";
import InfoPage from "@/app/components/InfoPage";
import HeroBanner from "@/app/components/HeroBanner";
import { getBanners } from "@/client-api";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta("About Us", "Learn about our toys and our approach.");
export default async function Page() {
  const banners = await getBanners();
  return (
    <>
      <HeroBanner banners={banners} />
      <Link href="/catalog" className="about-banner">
        <img src="/age and series banner.avif" alt="Shop toys by age and series" loading="lazy" />
      </Link>
      <InfoPage title="About Us"><p>We offer natural-look wooden and early-learning toys for children. [Company introduction – to be provided by client]</p><p>Read <Link href="/our-story">Our Story</Link> and <Link href="/our-mission">Our Mission</Link>.</p></InfoPage>
      <Link href="/catalog" className="about-banner">
        <img src="/series and category banner.avif" alt="Shop toys by series and category" loading="lazy" />
      </Link>
    </>
  );
}
