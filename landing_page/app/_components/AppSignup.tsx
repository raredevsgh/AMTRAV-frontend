"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { Mail } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import AppStoreBadges from "./AppStoreBadges";

export default function AppSignup() {
  const { tr } = useI18n();
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    setSuccess(false);
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ kind: "launch-updates", email: email.trim() }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.ok) throw new Error(result.error || "We could not save your email. Please try again later.");
      setSuccess(true);
      setMessage("Thanks. We will share product updates when there is news.");
      setEmail("");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "We could not save your email. Please try again later.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section id="join" aria-labelledby="join-title" className="relative scroll-mt-32 overflow-hidden rounded-[32px] bg-navy px-6 py-12 text-center text-white sm:px-10 sm:py-16 xl:px-16 xl:py-20">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 18% 22%, #4a91f2 0 4%, transparent 4.2%), radial-gradient(circle at 78% 80%, #4a91f2 0 7%, transparent 7.2%)" }} />
      <svg viewBox="0 0 1400 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="pointer-events-none absolute inset-0 size-full">
        <path d="M -60 380 C 240 375, 480 244, 780 247 C 1080 250, 1280 170, 1460 70" fill="none" stroke="#416196" strokeWidth="2" strokeDasharray="3 9" strokeLinecap="round" />
        <g className="motion-reduce:hidden">
          <path d="M12 0 C12 -1.5 10.5 -2 9 -2 L3 -2 L-4 -10 L-7 -10 L-3 -2 L-8 -2 L-10 -5 L-12 -5 L-11 0 L-12 5 L-10 5 L-8 2 L-3 2 L-7 10 L-4 10 L3 2 L9 2 C10.5 2 12 1.5 12 0 Z" fill="white" transform="scale(1.5)" />
          <animateMotion dur="12s" repeatCount="indefinite" rotate="auto" path="M -60 380 C 240 375, 480 244, 780 247 C 1080 250, 1280 170, 1460 70" />
        </g>
      </svg>
      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center">
        <Image src="/img/cta-mark.png" alt="" width={60} height={60} className="mb-5 object-contain" />
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[.2em] text-sky">{tr("Stay connected")}</p>
        <h2 id="join-title" className="mt-3 text-h1-m font-bold leading-tight sm:text-h1">{tr("Ready when your flight is.")}</h2>
        <p className="mt-4 max-w-2xl text-body-m leading-relaxed text-white/75 sm:text-body">{tr("AMORTRAV is in development. Leave your email to hear when product details and launch plans are confirmed.")}</p>
        <form onSubmit={submit} className="mt-8 grid w-full gap-3 sm:grid-cols-[minmax(0,1fr)_auto]">
          <label className="flex min-h-14 items-center gap-3 rounded-2xl bg-white px-5 text-left text-navy focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-sky"><Mail className="size-5 shrink-0 text-mid" aria-hidden="true" /><span className="sr-only">{tr("Your email address")}</span><input type="email" name="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder={tr("Your email address")} className="w-full min-w-0 bg-transparent text-body-m outline-none placeholder:text-mid" /></label>
          <button type="submit" disabled={busy} className="min-h-14 rounded-2xl bg-brand px-7 text-caption font-semibold text-white transition-colors hover:bg-sky hover:text-navy disabled:cursor-wait disabled:opacity-60">{busy ? tr("Sending…") : tr("Join the experience")}</button>
        </form>
        {message && <p role="status" className={`mt-4 text-caption ${success ? "text-blue-pale" : "text-[#ffd2d2]"}`}>{tr(message)}</p>}
        <div className="mt-9"><p className="mb-3 text-caption text-white/70">{tr("The companion app is planned for mobile platforms")}</p><AppStoreBadges variant="hero" size="md" className="justify-center" /></div>
      </div>
    </section>
  );
}
