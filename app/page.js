import Link from "next/link";
import HeroBanner from "@/components/HeroBanner";
import Carousel from "@/components/Carousel";
import ProductCard from "@/components/ProductCard";
import Newsletter from "@/components/Newsletter";
import { ToyArt } from "@/components/ToyImage";
import { getBanners, getHome, getTaxonomy } from "@/lib/api";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta("Wooden & Learning Toys for Children", "Shop natural-look wooden and early-learning toys by age, series and category.");

export default async function Home() {
  const [banners, h, tax] = await Promise.all([getBanners(), getHome(), getTaxonomy()]);
  return (<>
    <HeroBanner banners={banners} />
    <section className="sec wrap" aria-labelledby="age"><h2 id="age" className="center">Shop Toys by Age</h2>
      <ul className="ages">{tax.ages.map((a) => <li key={a.slug}><Link href={`/age/${a.slug}`}><span className="agecircle"><ToyArt art={a.art} label="" /></span><b>{a.label}</b></Link></li>)}</ul></section>
    <section className="sec wrap" aria-labelledby="ser"><h2 id="ser" className="center">Shop by Series</h2>
      <div className="cardgrid">{tax.series.map((s) => <Link key={s.slug} href={`/series/${s.slug}`} className="tile"><span className="tileart"><ToyArt art={s.art} label="" /></span><h3>{s.name}</h3><p>{s.blurb}</p></Link>)}</div></section>
    <section className="sec wrap" aria-labelledby="cat"><h2 id="cat" className="center">Shop by Categories</h2>
      <div className="cardgrid c4">{tax.categories.map((c) => <Link key={c.slug} href={`/category/${c.slug}`} className="tile sm"><span className="tileart"><ToyArt art={c.art} label="" /></span><h3>{c.name}</h3></Link>)}</div></section>
    <Carousel title="Best Sellers" id="best">{h.best.map((p) => <div className="slide" key={p.id}><ProductCard p={p} /></div>)}</Carousel>
    <Carousel title="New Arrivals" id="new">{h.newest.map((p) => <div className="slide" key={p.id}><ProductCard p={p} /></div>)}</Carousel>
    <section className="sec wrap" aria-labelledby="feat"><h2 id="feat">Featured Products</h2><div className="pgrid">{h.featured.slice(0, 4).map((p) => <ProductCard key={p.id} p={p} />)}</div></section>
    <section className="wrap sec"><div className="promo"><div><h2>Buying in bulk?</h2><p>Schools, preschools, retailers and distributors can request wholesale information.</p></div><Link className="btn alt" href="/wholesale">Wholesale enquiry</Link></div></section>
    <section className="sec wrap trust"><div><h3>Thoughtfully chosen</h3><p>A curated range of wooden and early-learning toys. [Brand statement – to be provided by client]</p></div>
      <div><h3>Play at every age</h3><p>Browse by recommended age to find a good fit for your child.</p></div><div><h3>Here to help</h3><p>Questions? Visit our <Link href="/contact">contact page</Link>.</p></div></section>
    <section className="sec wrap narrow"><div className="card"><h2>Join our newsletter</h2><Newsletter /></div></section></>);
}
