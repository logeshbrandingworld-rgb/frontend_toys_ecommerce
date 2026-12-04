"use client";
import Link from "next/link";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
function Inner() { const id = useSearchParams().get("id");
  return <div className="wrap empty"><h1>Demo order created</h1><p>Reference <b>{id}</b>. This was a frontend-only demo: no payment was processed and no order was sent to any system.</p><Link className="btn" href="/account">View in My Orders (demo)</Link></div>; }
export default function Page() { return <Suspense><Inner /></Suspense>; }
