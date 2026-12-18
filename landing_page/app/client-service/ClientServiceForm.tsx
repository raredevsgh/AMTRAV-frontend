"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Mail } from "lucide-react";

export default function ClientServiceForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ kind: "product-enquiry", name: name.trim(), email: email.trim(), message: message.trim() }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.ok) throw new Error(result.error || "Your enquiry could not be delivered. Please try again.");
      setSent(true);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Your enquiry could not be delivered. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <article className="mx-auto w-full max-w-6xl overflow-hidden rounded-3xl border border-divider bg-white shadow-card xl:rounded-[32px]">
      <div className="grid lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
        <div className="flex flex-col justify-between gap-10 bg-navy p-7 text-white sm:p-10 xl:p-14">
          <div>
            <Link href="/" className="inline-flex items-center gap-2 text-caption text-blue-pale hover:text-white"><ArrowLeft className="size-4" /> Home</Link>
            <p className="mt-14 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-sky">AMORTRAV · Client care</p>
            <h1 className="mt-3 text-display-m font-bold tracking-tight sm:text-h1">Let’s talk about your next journey.</h1>
            <p className="mt-5 max-w-lg text-body-m leading-relaxed text-blue-pale">Explore the collection, then tell us what you would like to know. We can reply when product, pricing and availability details are confirmed.</p>
          </div>
          <div className="rounded-2xl border border-white/15 bg-white/5 p-5">
            <Mail className="size-5 text-sky" />
            <h2 className="mt-3 text-h3-m font-semibold">Product enquiries</h2>
            <p className="mt-2 text-caption leading-relaxed text-blue-pale">This form does not place an order or reserve stock. It only confirms delivery when our enquiry service accepts your message.</p>
          </div>
        </div>
        <div className="flex flex-col justify-center p-7 sm:p-10 xl:p-14">
          {sent ? (
            <div role="status" className="rounded-2xl border border-emerald-200 bg-emerald-50 p-7 text-navy">
              <CheckCircle2 className="size-9 text-emerald-600" />
              <h2 className="mt-4 text-h3-m font-bold">Enquiry sent</h2>
              <p className="mt-2 text-small leading-relaxed text-mid">Thank you. We’ll reply to {email} when we can confirm the details. No order or reservation has been made.</p>
              <Link href="/shop" className="mt-6 inline-flex items-center gap-2 font-semibold text-brand">Explore the range <ArrowRight className="size-4" /></Link>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-5">
              <div><p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">Get in touch</p><h2 className="mt-2 text-h2-m font-bold text-navy">Ask about AMORTRAV</h2><p className="mt-2 text-small leading-relaxed text-mid">Tell us which luggage or part of the AMORTRAV vision interests you.</p></div>
              <label className="block text-caption font-semibold text-navy">Name<input required maxLength={100} autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} className="mt-2 w-full rounded-xl border border-divider px-4 py-3 text-small focus:border-brand focus:outline-none" /></label>
              <label className="block text-caption font-semibold text-navy">Email<input required type="email" maxLength={254} autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} className="mt-2 w-full rounded-xl border border-divider px-4 py-3 text-small focus:border-brand focus:outline-none" /></label>
              <label className="block text-caption font-semibold text-navy">Your question<textarea required rows={5} maxLength={2000} value={message} onChange={(event) => setMessage(event.target.value)} className="mt-2 w-full resize-y rounded-xl border border-divider px-4 py-3 text-small focus:border-brand focus:outline-none" /></label>
              {error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-caption text-red-700">{error}</p>}
              <button type="submit" disabled={busy} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-navy px-6 py-3 text-small font-semibold text-white transition hover:bg-navy-deep disabled:opacity-60">{busy ? "Sending…" : "Send enquiry"} <ArrowRight className="size-4" /></button>
            </form>
          )}
        </div>
      </div>
    </article>
  );
}
