"use client";
import { useState } from "react";
// Frontend-only enquiry form. Validates, then shows an honest "not connected" notice (nothing is sent).
// To connect: replace onValid() with a call to the future endpoint (see docs/API_CONTRACTS.md).
export default function EnquiryForm({ fields, submitLabel = "Submit enquiry" }) {
  const [v, setV] = useState({}); const [e, setE] = useState({}); const [msg, setMsg] = useState("");
  const submit = (ev) => {
    ev.preventDefault(); const x = {};
    fields.forEach(([k, l, t, req = true]) => {
      const val = (v[k] || "").trim();
      if (req && !val) x[k] = "This field is required.";
      else if (t === "email" && val && !/^\S+@\S+\.\S+$/.test(val)) x[k] = "Enter a valid email.";
      else if (t === "tel" && val && !/^[+\d][\d\s-]{7,14}$/.test(val)) x[k] = "Enter a valid phone number.";
      else if (t === "number" && val && !(+val > 0)) x[k] = "Enter a number above 0.";
    });
    setE(x); setMsg(Object.keys(x).length ? "" : "Form is valid, but this demo is not connected to a server – your enquiry was NOT sent.");
  };
  return (
    <form className="card enq" onSubmit={submit} noValidate><div className="g2">{fields.map(([k, l, t = "text", req = true]) => (
      <div key={k} className={`fld ${t === "textarea" ? "full" : ""}`}><label htmlFor={`e-${k}`}>{l}{req && " *"}</label>
        {t === "textarea" ? <textarea id={`e-${k}`} rows={4} value={v[k] || ""} onChange={(x) => setV({ ...v, [k]: x.target.value })} />
          : <input id={`e-${k}`} type={t} value={v[k] || ""} aria-invalid={!!e[k]} onChange={(x) => setV({ ...v, [k]: x.target.value })} />}
        {e[k] && <p className="err" role="alert">{e[k]}</p>}</div>))}</div>
      <button className="btn">{submitLabel}</button><p className="hint" role="status">{msg}</p></form>
  );
}
