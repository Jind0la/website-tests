"use client";

import { useState } from "react";
import { submitContact } from "@/lib/contact";

function Field({ label, children }) {
  return (
    <label style={{ display: "grid", gap: 6 }}>
      <span className="small muted">{label}</span>
      {children}
    </label>
  );
}

function inputStyle() {
  return { padding: 12, borderRadius: 12, border: "1px solid var(--border)" };
}

function toFormObject(formEl) {
  return Object.fromEntries(new FormData(formEl));
}

function nextStatus(res) {
  return res.ok ? { kind: "ok", msg: "Danke – wir melden uns zeitnah." } : { kind: "err", msg: res.error };
}

export function ContactForm() {
  const [status, setStatus] = useState({ kind: "idle", msg: "" });
  async function onSubmit(e) {
    e.preventDefault();
    setStatus({ kind: "loading", msg: "Senden…" });
    try { setStatus(nextStatus(await submitContact(toFormObject(e.currentTarget)))); }
    catch (err) { console.log("[contact] onSubmit error", err); setStatus({ kind: "err", msg: "Senden fehlgeschlagen." }); }
  }
  return (
    <form onSubmit={onSubmit} className="card pad" style={{ display: "grid", gap: 12 }}>
      <Field label="Name">
        <input name="name" required style={inputStyle()} />
      </Field>
      <div className="grid2">
        <Field label="E‑Mail">
          <input name="email" type="email" style={inputStyle()} />
        </Field>
        <Field label="Telefon">
          <input name="phone" style={inputStyle()} />
        </Field>
      </div>
      <Field label="Nachricht">
        <textarea name="message" rows={4} style={inputStyle()} />
      </Field>
      <button className="btn btnPrimary" type="submit" disabled={status.kind === "loading"}>
        Nachricht senden
      </button>
      <div className="small muted" aria-live="polite">
        {status.msg}
      </div>
    </form>
  );
}


