"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Search } from "lucide-react";
import FaqList from "../_components/FaqList";
import { useI18n } from "@/lib/i18n/context";

interface FaqEntry {
  category: "Smart Core & App" | "Airline & Locks" | "Orders & Returns" | "Materials & Care";
  question: string;
  answer: string;
}

const FAQS: FaqEntry[] = [
  {
    category: "Smart Core & App",
    question: "How do I pair my AMORTRAV bag to my phone?",
    answer:
      "Inside your box is a tamper-sealed TRACE QR Claim Card. Open the AMORTRAV iOS or Android app, tap Pair Bag, and scan the card once. Pairing completes in seconds without manual Bluetooth menus.",
  },
  {
    category: "Smart Core & App",
    question: "Does it work while the plane is in the air?",
    answer:
      "No active cellular transmission happens in flight. Dual pressure and motion detection triggers Flight-Safe Mode upon takeoff, suspending radios automatically and checking in upon landing.",
  },
  {
    category: "Smart Core & App",
    question: "Who can see my bag's location and receipts?",
    answer:
      "Only the authenticated AMORTRAV account linked to that bag's serial number. Receipts, warranty files, and GPS telemetry remain private to you.",
  },
  {
    category: "Airline & Locks",
    question: "Are Cabin 55 dimensions compliant with international airlines?",
    answer:
      "Yes. Cabin 55 measures 55 × 40 × 23 cm (35L), engineered to fit standard IATA overhead bins across 50+ international carriers.",
  },
  {
    category: "Airline & Locks",
    question: "How do I set or reset my 3-digit TSA combination lock?",
    answer:
      "Factory default is 0-0-0. Slide the release latch, hold the recessed reset pin until it clicks, dial your new 3-digit code, and release. Visit our interactive TSA Lock Tutorial (/services/lock-tutorial) for a guided walkthrough.",
  },
  {
    category: "Materials & Care",
    question: "What is the difference between Essential, Pro, Executive, and Flagship materials?",
    answer:
      "AMTRAV Essential is crafted strictly in ultra-light, high-impact virgin polycarbonate. Across Pro, Executive, and Flagship, you can freely choose between Aerospace Aluminium 6063-T5 Alloy or High-Impact Resilient Polycarbonate.",
  },
  {
    category: "Materials & Care",
    question: "What does the Unconditional Lifetime Functional Guarantee cover?",
    answer:
      "Every Multiwheel assembly, telescopic handle, TSA latch, perimeter zipper, shell frame, and TRACE Core module is covered for free parts and craftsmanship repair for all years of ownership.",
  },
  {
    category: "Orders & Returns",
    question: "What is your return and exchange window?",
    answer:
      "Unused standard catalog bags may be returned or exchanged within 30 calendar days of delivery with complimentary insured DHL Express collection once unpaired in the AMORTRAV app.",
  },
];

const CATEGORIES = ["All", "Smart Core & App", "Airline & Locks", "Materials & Care", "Orders & Returns"] as const;

export default function FaqPage() {
  const { tr } = useI18n();
  const [category, setCategory] = useState<string>("All");
  const [query, setQuery] = useState("");

  const filtered = FAQS.filter((item) => {
    const matchesCat = category === "All" || item.category === category;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      tr(item.question).toLowerCase().includes(q) ||
      tr(item.answer).toLowerCase().includes(q) ||
      item.question.toLowerCase().includes(q) ||
      item.answer.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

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
          <span className="font-semibold text-navy">{tr("FAQ")}</span>
        </div>
      </div>

      <header className="flex flex-col justify-between gap-6 border-b border-divider pb-8 lg:flex-row lg:items-end">
        <div className="max-w-2xl space-y-2">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-mid">
            {tr("Knowledge Base")}
          </span>
          <h1 className="text-display-m font-bold tracking-tight text-navy sm:text-h1">
            {tr("Frequently Asked Questions")}
          </h1>
          <p className="text-body-m text-mid sm:text-body">
            {tr("Clear answers on TRACE smart telemetry, airline compliance, shell materials, locks, and global shipping.")}
          </p>
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-mid" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={tr("Search questions...")}
            className="w-full rounded-full border border-divider bg-white py-2.5 pr-4 pl-10 text-small text-navy placeholder:text-mid focus:border-navy focus:outline-none"
          />
        </div>
      </header>

      <div className="space-y-6">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full px-4 py-1.5 text-caption-m font-semibold transition-all ${
                category === cat
                  ? "bg-navy text-white"
                  : "border border-divider bg-white text-mid hover:text-navy"
              }`}
            >
              {tr(cat)}
            </button>
          ))}
        </div>

        {filtered.length > 0 ? (
          <FaqList items={filtered} initialOpen={0} className="w-full max-w-4xl" />
        ) : (
          <p className="py-6 text-small text-mid">
            {tr("No questions matched your search. Clear your filter or")}{" "}
            <Link href="/client-service" className="text-navy underline">{tr("contact Client Service")}</Link>.
          </p>
        )}
      </div>

      <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-divider pt-8 text-small text-mid">
        <span>{tr("Need direct assistance? Call +47 22 41 80 00 or reach our concierge desk.")}</span>
        <Link href="/client-service" className="font-semibold text-navy underline underline-offset-4 hover:text-brand">
          {tr("Contact Client Service →")}
        </Link>
      </footer>
    </article>
  );
}
