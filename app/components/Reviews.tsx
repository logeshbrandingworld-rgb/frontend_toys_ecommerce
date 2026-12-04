"use client";
import { useState } from "react";
// Reviews UI is demo-only: submissions are not stored or sent anywhere.
export default function Reviews({ p }) {
  const [form, setForm] = useState({ name: "", text: "" }); const [msg, setMsg] = useState("");
  return (
    <section className="sec wrap" aria-labelledby="rv"><h2 id="rv">Customer Reviews <small>(demo data)</small></h2>
      <div className="revgrid">
        <div><p className="big">★ {p.rating} <small>/ 5 · {p.reviews.length} sample reviews</small></p>
          <ul className="revs">{p.reviews.map((r) => <li key={r.name}><b>{r.name}</b> <span aria-label={`${r.rating} out of 5`}>{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}</span><p>{r.text}</p></li>)}</ul></div>
        <form className="card" onSubmit={(e) => { e.preventDefault(); setMsg(form.name && form.text ? "Review submission is not connected yet (demo). Nothing was saved." : "Please fill in your name and review."); }}>
          <h3>Write a review</h3><label htmlFor="rn">Name</label><input id="rn" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <label htmlFor="rt">Review</label><textarea id="rt" rows={3} value={form.text} onChange={(e) => setForm({ ...form, text: e.target.value })} />
          <button className="btn sm">Submit</button><p className="hint" role="status">{msg}</p></form>
      </div></section>
  );
}
