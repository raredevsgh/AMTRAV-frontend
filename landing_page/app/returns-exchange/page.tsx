"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { useI18n } from "@/lib/i18n/context";

export default function ReturnsExchangePage() {
  const { tr } = useI18n();
  const [requestType, setRequestType] = useState<"Exchange Size or Material" | "Return for Refund">("Exchange Size or Material");
  const [orderRef, setOrderRef] = useState("");
  const [email, setEmail] = useState("");
  const [unpairedConfirmed, setUnpairedConfirmed] = useState(false);
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [rmaNumber, setRmaNumber] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderRef.trim() || !email.trim()) return;
    setSubmitting(true);
    try {
      await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "return_exchange",
          email: email.trim(),
          product: `${requestType} · ${orderRef.trim().toUpperCase()}`,
          message: `Unpaired in app: ${unpairedConfirmed ? "Yes" : "Pending"} | Notes: ${notes || "N/A"}`,
        }),
      });
    } catch {
      // ignore offline
    } finally {
      setSubmitting(false);
      setRmaNumber(`AMT-RMA-${Math.floor(10000 + Math.random() * 89999)}`);
    }
  };

  return (
    <article className="flex w-full flex-col gap-10 rounded-3xl bg-white px-6 py-8 shadow-card sm:px-10 sm:py-12 xl:rounded-[32px] xl:px-14 xl:py-14">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-divider pb-5">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-divider bg-surface px-4 py-1.5 text-caption font-semibold text-navy transition-colors hover:bg-blue-pale hover:text-brand"
        >
          <ArrowLeft className="size-4" />
          <span>{tr("Back to Home")}</span>
        </Link>
        <div className="flex items-center gap-2 text-caption text-mid">
          <Link href="/" className="hover:text-navy">{tr("Home")}</Link>
          <span>/</span>
          <span className="font-semibold text-navy">{tr("Return & Exchange")}</span>
        </div>
      </div>

      <header className="max-w-3xl space-y-3">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-mid">
          {tr("30-Day Complimentary Collection")}
        </span>
        <h1 className="text-display-m font-bold tracking-tight text-navy sm:text-h1">
          {tr("Return & Exchange")}
        </h1>
        <p className="text-body-m leading-relaxed text-mid sm:text-body">
          {tr("Exchange between Cabin 55 and Check-In 68, swap between Aerospace Aluminium and Polycarbonate, or request a full 30-day refund with prepaid DHL pickup.")}
        </p>
      </header>

      <div className="grid grid-cols-1 gap-12 border-t border-divider pt-10 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <div className="space-y-2">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-brand">01</span>
            <h2 className="text-h3-m font-bold text-navy">{tr("Unpair From AMORTRAV App")}</h2>
            <p className="text-small text-mid leading-relaxed">
              {tr("Open your bag in the AMORTRAV app and select Settings → Remove from my bags so the TRACE Smart Core resets safely before dispatch.")}
            </p>
          </div>
          <div className="border-t border-divider pt-6 space-y-2">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-brand">02</span>
            <h2 className="text-h3-m font-bold text-navy">{tr("Pack With Original Card & Dust Bag")}</h2>
            <p className="text-small text-mid leading-relaxed">
              {tr("Return the unused case inside its protective cotton dust bag and carton with the original TRACE QR Claim Card.")}
            </p>
          </div>

          <div className="border-t border-divider pt-6 flex flex-wrap gap-5 text-caption font-semibold">
            <Link href="/return-policy" className="text-navy underline underline-offset-4 hover:text-brand">
              {tr("Read Return Policy →")}
            </Link>
            <Link href="/services/tracking?mode=return" className="text-navy underline underline-offset-4 hover:text-brand">
              {tr("Track Return →")}
            </Link>
          </div>
        </div>

        <div className="lg:col-span-7">
          {rmaNumber ? (
            <div className="space-y-4 border-t border-b border-divider py-6">
              <div className="flex items-center gap-2 text-emerald-700 font-bold text-small">
                <CheckCircle2 className="size-5 text-emerald-600" />
                <span>{tr("Return / Exchange Authorized")} ({rmaNumber})</span>
              </div>
              <p className="text-small text-mid">
                {tr("Your prepaid DHL Express pickup label has been emailed to")} <strong className="text-navy">{email}</strong>
              </p>
              <Link
                href="/services/tracking?mode=return"
                className="inline-flex items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-caption font-bold text-white"
              >
                <span>{tr("Track Return Progress")}</span>
                <ArrowRight className="size-3.5" />
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <span className="mb-2 block font-mono text-[10.5px] font-semibold uppercase tracking-wider text-navy">
                  {tr("Request Type")}
                </span>
                <div className="grid grid-cols-2 gap-1.5 rounded-xl border border-divider bg-surface p-1">
                  {(["Exchange Size or Material", "Return for Refund"] as const).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setRequestType(type)}
                      className={`rounded-lg py-2 text-center text-caption-m font-semibold transition-all ${
                        requestType === type ? "bg-navy text-white shadow-xs" : "text-mid hover:text-navy"
                      }`}
                    >
                      {tr(type)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block font-mono text-[10.5px] font-semibold uppercase text-navy">{tr("Order Number *")}</label>
                  <input
                    type="text"
                    required
                    value={orderRef}
                    onChange={(e) => setOrderRef(e.target.value)}
                    placeholder="AMT-84920"
                    className="w-full rounded-xl border border-divider px-3.5 py-2.5 font-mono text-small text-navy uppercase focus:border-navy focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block font-mono text-[10.5px] font-semibold uppercase text-navy">{tr("Order Email *")}</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="traveler@example.com"
                    className="w-full rounded-xl border border-divider px-3.5 py-2.5 text-small text-navy focus:border-navy focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-[10.5px] font-semibold uppercase text-navy">
                  {requestType === "Exchange Size or Material"
                    ? tr("Desired Replacement (Size, Finish, or Material)")
                    : tr("Reason for Return (Optional)")}
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={tr("Optional specifications...")}
                  className="w-full rounded-xl border border-divider px-3.5 py-2.5 text-small text-navy focus:border-navy focus:outline-none"
                />
              </div>

              <label className="flex items-start gap-2.5 text-caption text-mid cursor-pointer">
                <input
                  type="checkbox"
                  required
                  checked={unpairedConfirmed}
                  onChange={(e) => setUnpairedConfirmed(e.target.checked)}
                  className="mt-1 size-4 accent-navy"
                />
                <span>{tr("I confirm the suitcase is unused and unpaired from any AMORTRAV account.")}</span>
              </label>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 rounded-full bg-navy px-7 py-2.5 text-caption font-semibold text-white transition-colors hover:bg-navy-deep disabled:opacity-50"
              >
                <span>{submitting ? tr("Generating Label...") : tr("Request Prepaid Pickup Label")}</span>
                <ArrowRight className="size-3.5" />
              </button>
            </form>
          )}
        </div>
      </div>
    </article>
  );
}
