import Link from "next/link";
import HeroBanner from "@/app/components/HeroBanner";
import Carousel from "@/app/components/Carousel";
import ProductCard from "@/app/components/ProductCard";
import TaxonomyScroller from "@/app/components/TaxonomyScroller";
import { ToyArt } from "@/app/components/ToyImage";
import { getBanners, getHome, getTaxonomy } from "@/client-api";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta("Wooden & Learning Toys for Children", "Shop natural-look wooden and early-learning toys by age, series and category.");

export default async function Home() {
  const [banners, h, tax] = await Promise.all([getBanners(), getHome(), getTaxonomy()]);
  return (<>
    <HeroBanner banners={banners} />
    <section className="sec wrap" aria-labelledby="age"><h2 id="age" className="center">Shop Toys by Age</h2>
      <ul className="ages">{tax.ages.map((a) => <li key={a.slug}><Link href={`/age/${a.slug}`}><span className="agecircle">{a.image ? <img src={a.image} alt={a.label} /> : <ToyArt art={a.art} label="" />}</span><b>{a.label}</b></Link></li>)}</ul></section>
    <section className="wrap age-series-banner" aria-label="Shop toys by age and series">
      <Link href="/catalog" className="age-series-banner-link">
        <img src="/age and series banner.avif" alt="Shop toys by age and series" loading="lazy" />
      </Link>
    </section>
    <TaxonomyScroller title="Shop by Series" id="ser" items={tax.series} basePath="/series" />
    <section className="wrap series-category-banner" aria-label="Shop toys by series and category">
      <Link href="/catalog" className="series-category-banner-link">
        <img src="/series and category banner.avif" alt="Shop toys by series and category" loading="lazy" />
      </Link>
    </section>
    <TaxonomyScroller title="Shop by Categories" id="cat" items={tax.categories} basePath="/category" cardClassName="tile sm" />
    <Carousel title="New Arrivals" id="new">{h.newest.map((p) => <div className="slide" key={p.id}><ProductCard p={p} /></div>)}</Carousel>
    <section className="wrap sec"><div className="promo"><div><h2>Buying in bulk?</h2><p>Schools, preschools, retailers and distributors can request wholesale information.</p></div><Link className="btn alt" href="/wholesale">Wholesale enquiry</Link></div></section>
    <section className="sec wrap trust"><div><h3>Thoughtfully chosen</h3><p>A curated range of wooden and early-learning toys. [Brand statement – to be provided by client]</p></div>
      <div><h3>Play at every age</h3><p>Browse by recommended age to find a good fit for your child.</p></div><div><h3>Here to help</h3><p>Questions? Visit our <Link href="/contact">contact page</Link>.</p></div></section>
    </>);
}
