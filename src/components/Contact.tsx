"use client";

import { useState } from "react";
import { site } from "@/content/site";
import { Arrow } from "./Logo";

// Set NEXT_PUBLIC_FORM_ENDPOINT (e.g. a Formspree/Web3Forms URL or our own API route) to make the form send.
const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

type State = "idle" | "sending" | "sent" | "error" | "unconnected";

export function Contact() {
  const c = site.contact;
  const [state, setState] = useState<State>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!ENDPOINT) { setState("unconnected"); return; }
    setState("sending");
    try {
      const r = await fetch(ENDPOINT, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(e.currentTarget) });
      setState(r.ok ? "sent" : "error");
      if (r.ok) e.currentTarget.reset();
    } catch { setState("error"); }
  }

  const label = state === "sending" ? "Sending…" : state === "sent" ? c.sent : c.submit;

  return (
    <section className="contact" id="contact" aria-labelledby="contact-h">
      <div className="contact-body">
        <div>
          <p className="mono eyebrow rv">{c.eyebrow}</p>
          <h2 className="rv" id="contact-h">{c.title}</h2>
          <p className="lede rv">{c.lede}</p>
        </div>
        <form className="rv" onSubmit={onSubmit}>
          {c.fields.map((f) => (
            <div className="f" key={f.id}>
              <label htmlFor={f.id}>{f.label}</label>
              <input id={f.id} name={f.id} type={f.type ?? "text"} placeholder={f.placeholder} required={f.required}
                autoComplete={f.id === "email" ? "email" : f.id === "name" ? "name" : f.id === "organization" ? "organization" : undefined} />
            </div>
          ))}
          <div className="f">
            <label htmlFor={c.message.id}>{c.message.label}</label>
            <textarea id={c.message.id} name={c.message.id} rows={4} required placeholder={c.message.placeholder} />
          </div>
          <button className="btn primary" type="submit" disabled={state === "sending"}><span>{label}</span><Arrow /></button>
          {(state === "error" || state === "unconnected") && (
            <p className="form-note" role="status">
              {state === "error" ? "That didn’t send. Please try again in a moment." : "Preview only: this form isn’t connected yet, so nothing was sent."}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
