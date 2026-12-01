"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "./Providers";

const CFG = {
  login: { title: "Welcome back", fields: ["email", "password"], btn: "Log in" },
  register: { title: "Create your account", fields: ["name", "email", "password", "confirm"], btn: "Create account" },
  forgot: { title: "Forgot password", fields: ["email"], btn: "Send reset link" },
  reset: { title: "Set a new password", fields: ["password", "confirm"], btn: "Update password" },
};
const L = { name: "Full name", email: "Email", password: "Password", confirm: "Confirm password" };

// DEMO ONLY: no real authentication. Passwords are validated then discarded – never stored.
export default function AuthForm({ mode }) {
  const c = CFG[mode]; const { login } = useApp(); const router = useRouter();
  const [v, setV] = useState({}); const [e, setE] = useState({}); const [show, setShow] = useState(false); const [busy, setBusy] = useState(false); const [done, setDone] = useState("");
  const check = () => {
    const x = {};
    if (c.fields.includes("name") && (v.name || "").trim().length < 2) x.name = "Enter your full name.";
    if (c.fields.includes("email") && !/^\S+@\S+\.\S+$/.test(v.email || "")) x.email = "Enter a valid email address.";
    if (c.fields.includes("password") && (v.password || "").length < 8) x.password = "Password must be at least 8 characters.";
    if (c.fields.includes("confirm") && v.confirm !== v.password) x.confirm = "Passwords do not match.";
    return x;
  };
  const submit = async (ev) => {
    ev.preventDefault(); const x = check(); setE(x); if (Object.keys(x).length) return;
    setBusy(true); await new Promise((r) => setTimeout(r, 600));
    if (mode === "login" || mode === "register") { login({ name: v.name || v.email.split("@")[0], email: v.email }); router.push("/account"); return; }
    setDone(mode === "forgot" ? "Demo only: no email was sent. A real reset email requires the backend." : "Demo only: password was not changed."); setBusy(false);
  };
  return (
    <div className="authpage"><form className="card auth" onSubmit={submit} noValidate>
      <h1>{c.title}</h1><p className="demo">Demo form – no real account is created.</p>
      {c.fields.map((f) => { const pw = f === "password" || f === "confirm"; return (
        <div key={f} className="fld"><label htmlFor={f}>{L[f]}</label>
          <div className="pwrow"><input id={f} type={pw && !show ? "password" : f === "email" ? "email" : "text"} value={v[f] || ""} aria-invalid={!!e[f]} aria-describedby={e[f] ? `${f}-e` : undefined}
            autoComplete={f === "email" ? "email" : pw ? (mode === "login" ? "current-password" : "new-password") : "name"} onChange={(ev) => setV({ ...v, [f]: ev.target.value })} />
            {f === "password" && <button type="button" className="link" onClick={() => setShow(!show)} aria-pressed={show}>{show ? "Hide" : "Show"}</button>}</div>
          {e[f] && <p className="err" id={`${f}-e`} role="alert">{e[f]}</p>}</div>); })}
      <button className="btn" disabled={busy}>{busy ? "Please wait…" : c.btn}</button>
      {done && <p className="hint" role="status">{done}</p>}
      <p className="alt">{mode === "login" && <><Link href="/forgot-password">Forgot password?</Link> · <Link href="/register">Create account</Link></>}
        {mode === "register" && <>Already registered? <Link href="/login">Log in</Link></>}{(mode === "forgot" || mode === "reset") && <Link href="/login">Back to login</Link>}</p>
    </form></div>
  );
}
