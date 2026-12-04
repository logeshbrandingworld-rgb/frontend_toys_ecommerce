"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useApp } from "@/app/components/Providers";
import { fmt } from "@/lib/config";
export default function Account() {
  const { ready, user, logout, orders, wish } = useApp(); const router = useRouter();
  if (!ready) return <div className="wrap empty">Loading…</div>;
  if (!user) return <div className="wrap empty"><h1>My Account</h1><p>Please log in to view your account.</p><Link className="btn" href="/login">Log in</Link></div>;
  return (<div className="wrap sec"><h1>My Account <small className="demo">demo</small></h1><div className="g2">
    <section className="card"><h2>Profile</h2><p><b>{user.name}</b><br />{user.email}</p><p className="hint">Profile editing will be available with the backend.</p></section>
    <section className="card"><h2>Saved addresses</h2><p>No saved addresses. (Address book UI pending backend.)</p></section>
    <section className="card"><h2>My Orders</h2>{orders.length ? <ul>{orders.map((o) => <li key={o.id}>{o.id} · {new Date(o.date).toLocaleDateString("en-IN")} · {fmt(o.total)} <small>(demo)</small></li>)}</ul> : <p>No orders yet.</p>}</section>
    <section className="card"><h2>Wishlist</h2><p>{wish.length} saved item(s).</p><Link href="/wishlist" className="btn sm ghost">Open wishlist</Link></section></div>
    <p><button className="btn ghost" onClick={() => { logout(); router.push("/"); }}>Log out</button></p></div>);
}
