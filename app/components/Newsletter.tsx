"use client";
import { useState } from "react";
// UI only: no subscription is stored or sent until a backend endpoint exists.
export default function Newsletter({ compact }) {
  const [email, setEmail] = useState(""); const [msg, setMsg] = useState("");
  return (
    <form className={`news ${compact ? "compact" : ""}`} noValidate onSubmit={(e) => { e.preventDefault();
      setMsg(/^\S+@\S+\.\S+$/.test(email) ? "Thanks! Newsletter sign-up is not connected yet (demo) – nothing was sent." : "Please enter a valid email address."); }}>
      <label htmlFor={compact ? "nl-f" : "nl-h"}>Newsletter</label>
      <div className="row"><input id={compact ? "nl-f" : "nl-h"} type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email" /><button className="btn sm">Subscribe</button></div>
      <p className="hint" role="status">{msg}</p>
    </form>
  );
}
