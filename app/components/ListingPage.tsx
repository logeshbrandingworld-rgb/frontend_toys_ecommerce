import { Suspense } from "react";
import Breadcrumbs from "./Breadcrumbs";
import Listing from "./Listing";
import { getTaxonomy } from "@/client-api";
export default async function ListingPage({ title, desc, crumbs, preset }) {
  const tax = await getTaxonomy();
  return (<>
    <Breadcrumbs items={[["Home", "/"], ...crumbs, [title]]} />
    <div className="wrap pagehead"><h1>{title}</h1>{desc && <p>{desc}</p>}</div>
    <Suspense fallback={<div className="wrap empty">Loading…</div>}><Listing tax={tax} preset={preset} /></Suspense></>);
}
