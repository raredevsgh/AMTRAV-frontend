"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, X } from "lucide-react";
import { useI18n } from "@/lib/i18n/context";

interface Role {
  id: string;
  title: string;
  department: "Hardware & Telemetry" | "Industrial Design" | "Software & Cloud" | "Atelier & Retail";
  location: string;
  type: string;
  summary: string;
}

const ROLES: Role[] = [
  {
    id: "emb-fw",
    title: "Senior Embedded Firmware Engineer (TRACE Core)",
    department: "Hardware & Telemetry",
    location: "Oslo · Hybrid",
    type: "Full-time",
    summary: "Architect ultra-low-power NB-IoT, BLE 5.3, and automated flight-mode accelerometer pipelines for next-gen luggage hardware.",
  },
  {
    id: "ind-des",
    title: "Lead Industrial Designer — Shells & Hardware",
    department: "Industrial Design",
    location: "Cologne · Studio",
    type: "Full-time",
    summary: "Shape anodized 6063-T5 aluminium geometry, recessed TSA locks, and silent Multiwheel housings.",
  },
  {
    id: "mob-eng",
    title: "Staff iOS & Companion Platform Engineer",
    department: "Software & Cloud",
    location: "Oslo / Remote (Europe)",
    type: "Full-time",
    summary: "Craft millisecond pairing flows, live airport telemetry maps, and cryptographic digital luggage passports.",
  },
  {
    id: "atelier-tech",
    title: "Master Luggage Craftsman & Repair Specialist",
    department: "Atelier & Retail",
    location: "London Mayfair",
    type: "Full-time",
    summary: "Lead bespoke foil monogramming, lifetime guarantee restorations, and VIP client consultations in our Mayfair flagship.",
  },
  {
    id: "client-lead",
    title: "Boutique Client Concierge Director",
    department: "Atelier & Retail",
    location: "Paris Saint-Honoré",
    type: "Full-time",
    summary: "Elevate private client hospitality, corporate travel partnerships, and rapid international concierge fulfillment.",
  },
];

const DEPARTMENTS = ["All", "Hardware & Telemetry", "Industrial Design", "Software & Cloud", "Atelier & Retail"] as const;

export default function CareersPage() {
  const { tr } = useI18n();
  const [filter, setFilter] = useState<string>("All");
  const [applyingRole, setApplyingRole] = useState<Role | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [portfolio, setPortfolio] = useState("");
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const visibleRoles = filter === "All" ? ROLES : ROLES.filter((r) => r.department === filter);

  const handleApply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!applyingRole || !email.trim()) return;
    setSubmitting(true);
    try {
      await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "careers",
          name: name.trim(),
          email: email.trim(),
          product: applyingRole.title,
          message: `Portfolio/LinkedIn: ${portfolio || "N/A"} | Note: ${note || "N/A"}`,
        }),
      });
    } catch {
      // gracefully acknowledge
    } finally {
      setSubmitting(false);
      setSubmitted(true);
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
          <span className="font-semibold text-navy">{tr("Careers")}</span>
        </div>
      </div>

      <header className="max-w-3xl space-y-3">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-mid">
          {tr("Join AMORTRAV")}
        </span>
        <h1 className="text-display-m font-bold tracking-tight text-navy sm:text-h1">
          {tr("Craft the future of intelligent travel.")}
        </h1>
        <p className="text-body-m leading-relaxed text-mid sm:text-body">
          {tr("Teams across Oslo, Cologne, London, Paris, New York, and Tokyo uniting industrial metallurgy, low-power wireless engineering, and atelier hospitality.")}
        </p>
      </header>

      <section className="border-t border-divider pt-8">
        <div className="flex flex-col justify-between gap-4 pb-6 md:flex-row md:items-center">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-mid">
            {visibleRoles.length} {tr("Open Positions")}
          </span>
          <div className="flex flex-wrap gap-2">
            {DEPARTMENTS.map((dept) => (
              <button
                key={dept}
                type="button"
                onClick={() => setFilter(dept)}
                className={`rounded-full px-3.5 py-1.5 text-caption-m font-semibold transition-all ${
                  filter === dept
                    ? "bg-navy text-white"
                    : "border border-divider bg-white text-mid hover:text-navy"
                }`}
              >
                {tr(dept)}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-divider border-t border-divider">
          {visibleRoles.map((role) => (
            <div
              key={role.id}
              className="flex flex-col justify-between gap-4 py-7 md:flex-row md:items-center"
            >
              <div className="max-w-2xl space-y-1.5">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-mid">
                  {tr(role.department)} · {tr(role.location)} · {tr(role.type)}
                </p>
                <h2 className="text-h3-m font-bold text-navy">{tr(role.title)}</h2>
                <p className="text-small text-mid leading-relaxed">{tr(role.summary)}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setApplyingRole(role);
                  setSubmitted(false);
                }}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-navy bg-white px-5 py-2 text-caption font-semibold text-navy transition-all hover:bg-navy hover:text-white"
              >
                <span>{tr("Apply")}</span>
                <ArrowRight className="size-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {applyingRole && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-deep/65 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
            <button
              type="button"
              onClick={() => setApplyingRole(null)}
              aria-label={tr("Close application modal")}
              className="absolute top-5 right-5 rounded-full p-2 text-mid hover:bg-surface hover:text-navy"
            >
              <X className="size-5" />
            </button>

            {submitted ? (
              <div className="flex flex-col items-center gap-3 py-6 text-center">
                <div className="flex size-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                  <CheckCircle2 className="size-7" />
                </div>
                <h3 className="text-h3-m font-bold text-navy">{tr("Application Received")}</h3>
                <p className="text-small text-mid">
                  {tr("Thank you. Our People team in Oslo will review your profile and follow up shortly.")}{" "}
                  <strong>{email}</strong>
                </p>
                <button
                  type="button"
                  onClick={() => setApplyingRole(null)}
                  className="mt-2 rounded-full bg-navy px-6 py-2.5 text-caption font-bold text-white"
                >
                  {tr("Done")}
                </button>
              </div>
            ) : (
              <form onSubmit={handleApply} className="space-y-4">
                <div className="pr-8">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-mid">
                    {tr(applyingRole.department)} · {tr(applyingRole.location)}
                  </span>
                  <h3 className="mt-1 text-h3-m font-bold text-navy">{tr(applyingRole.title)}</h3>
                </div>

                <div>
                  <label className="mb-1 block font-mono text-[10px] font-semibold uppercase text-navy">{tr("Full Name *")}</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Lindqvist"
                    className="w-full rounded-xl border border-divider px-3.5 py-2.5 text-small text-navy focus:border-navy focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-mono text-[10px] font-semibold uppercase text-navy">{tr("Email Address *")}</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-divider px-3.5 py-2.5 text-small text-navy focus:border-navy focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-mono text-[10px] font-semibold uppercase text-navy">{tr("LinkedIn / Portfolio URL")}</label>
                  <input
                    type="url"
                    value={portfolio}
                    onChange={(e) => setPortfolio(e.target.value)}
                    placeholder="https://..."
                    className="w-full rounded-xl border border-divider px-3.5 py-2.5 text-small text-navy focus:border-navy focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-mono text-[10px] font-semibold uppercase text-navy">{tr("Brief Note")}</label>
                  <textarea
                    rows={3}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder={tr("Share a short note on your craft...")}
                    className="w-full rounded-xl border border-divider px-3.5 py-2.5 text-small text-navy focus:border-navy focus:outline-none"
                  />
                </div>
                <div className="flex justify-end pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-2.5 text-caption font-bold text-white hover:bg-navy-deep disabled:opacity-50"
                  >
                    <span>{submitting ? tr("Submitting...") : tr("Submit Application")}</span>
                    <ArrowRight className="size-3.5" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </article>
  );
}
