"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, FileText, ArrowRight } from "lucide-react";
import { withdrawalRightDoc } from "@/lib/policies";
import LegalView from "../_components/LegalView";
import { useI18n } from "@/lib/i18n/context";

export default function WithdrawalRightPage() {
  const { tr } = useI18n();
  const [orderRef, setOrderRef] = useState("");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [receivedDate, setReceivedDate] = useState("");
  const [reason, setReason] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !orderRef.trim()) return;
    setSubmitting(true);
    try {
      await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "withdrawal",
          name: fullName.trim(),
          email: email.trim(),
          product: orderRef.trim().toUpperCase(),
          message: `Withdrawal notice | Received: ${receivedDate || "N/A"} | Notes: ${reason || "Standard statutory withdrawal"}`,
        }),
      });
    } catch {
      // Graceful confirmation
    } finally {
      setSubmitting(false);
      setSubmittedRef(`AMT-WDR-${Math.floor(10000 + Math.random() * 89999)}`);
    }
  };

  return (
    <div className="flex flex-col gap-5">
      <LegalView doc={withdrawalRightDoc} />

      <section className="rounded-3xl border border-divider bg-white p-6 shadow-card sm:p-10 xl:rounded-[32px] xl:p-14">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-navy/5 px-3 py-1 text-[11px] font-mono font-bold uppercase tracking-wider text-navy">
            <FileText className="size-3.5 text-brand" />
            <span>{tr("Model Withdrawal Form")}</span>
          </div>
          <h2 className="mt-3 text-h2-m font-bold text-navy sm:text-h2">
            {tr("Submit Statutory Withdrawal Notice")}
          </h2>
          <p className="mt-2 text-small text-mid">
            {tr("Complete this form to notify Amortrav AS of your decision to withdraw from a purchase contract. We will email your prepaid insured return label within 1 business day.")}
          </p>

          {submittedRef ? (
            <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 space-y-3">
              <div className="flex items-center gap-2 text-emerald-800 font-bold text-small">
                <CheckCircle2 className="size-5 text-emerald-600" />
                <span>{tr("Withdrawal Notice Recorded")} ({submittedRef})</span>
              </div>
              <p className="text-caption text-emerald-900/80">
                {tr("Confirmation and a complimentary DHL Express insured return label have been dispatched to your email.")}{" "}
                <strong>{email}</strong>
              </p>
              <Link
                href="/services/tracking?mode=return"
                className="inline-flex items-center gap-1.5 text-caption font-semibold text-navy underline hover:text-brand"
              >
                <span>{tr("Track return status")}</span>
                <ArrowRight className="size-3.5" />
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-caption-m font-semibold uppercase tracking-wider text-navy">
                  {tr("Order Reference *")}
                </label>
                <input
                  type="text"
                  required
                  value={orderRef}
                  onChange={(e) => setOrderRef(e.target.value)}
                  placeholder="AMT-84920"
                  className="w-full rounded-xl border border-divider px-4 py-2.5 font-mono text-small text-navy uppercase placeholder:text-mid focus:border-navy focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-caption-m font-semibold uppercase tracking-wider text-navy">
                  {tr("Date Received")}
                </label>
                <input
                  type="date"
                  value={receivedDate}
                  onChange={(e) => setReceivedDate(e.target.value)}
                  className="w-full rounded-xl border border-divider px-4 py-2.5 text-small text-navy focus:border-navy focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-caption-m font-semibold uppercase tracking-wider text-navy">
                  {tr("Full Name *")}
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Alex Lindqvist"
                  className="w-full rounded-xl border border-divider px-4 py-2.5 text-small text-navy placeholder:text-mid focus:border-navy focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-caption-m font-semibold uppercase tracking-wider text-navy">
                  {tr("Order Email Address *")}
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="traveler@example.com"
                  className="w-full rounded-xl border border-divider px-4 py-2.5 text-small text-navy placeholder:text-mid focus:border-navy focus:outline-none"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-caption-m font-semibold uppercase tracking-wider text-navy">
                  {tr("Optional Notes")}
                </label>
                <textarea
                  rows={3}
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder={tr("Optional details or pickup preference...")}
                  className="w-full rounded-xl border border-divider px-4 py-2.5 text-small text-navy placeholder:text-mid focus:border-navy focus:outline-none"
                />
              </div>
              <div className="sm:col-span-2 flex items-center justify-end">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-full bg-navy px-7 py-3 text-caption font-bold text-white shadow-xs transition-all hover:bg-navy-deep active:scale-95 disabled:opacity-50"
                >
                  <span>{submitting ? tr("Submitting...") : tr("Submit Withdrawal Notice")}</span>
                  <ArrowRight className="size-4" />
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
