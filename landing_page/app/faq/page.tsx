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
    question: "Is AMORTRAV TRACE™ available now?",
    answer:
      "No. AMORTRAV TRACE™ is in development. Its capabilities and availability depend on product and launch-market confirmation.",
  },
  {
    category: "Smart Core & App",
    question: "Will location updates be continuous?",
    answer:
      "Continuous tracking is not promised. Any future location feature may depend on device configuration, connectivity, battery and location permissions. An update could be delayed, approximate or unavailable.",
  },
  {
    category: "Smart Core & App",
    question: "What features are planned?",
    answer:
      "The development vision includes exploring location, security, weight and journey information, notifications and app connectivity. These are not confirmed as live capabilities.",
  },
  {
    category: "Airline & Locks",
    question: "Will the luggage fit every airline's cabin allowance?",
    answer:
      "No universal fit is promised. Airline size and weight allowances vary and can change. Check the operating airline's current rules before travelling; verified product dimensions will be published when confirmed.",
  },
  {
    category: "Airline & Locks",
    question: "Can I buy or reserve a product today?",
    answer:
      "You can explore the proposed range and ask about availability. The displayed prices are indicative; no purchase or reservation is completed on this site.",
  },
  {
    category: "Materials & Care",
    question: "What is the model hierarchy?",
    answer:
      "The proposed range shows Essential, Pro, AMORTRAV One, Executive, Flagship and Family bundles. The final line-up and hierarchy are being confirmed.",
  },
  {
    category: "Materials & Care",
    question: "What warranty or repair service is offered?",
    answer:
      "No commercial warranty or repair commitment has been confirmed. Final terms will be published before products are offered for sale.",
  },
  {
    category: "Orders & Returns",
    question: "Where can I visit an AMORTRAV store?",
    answer:
      "No retail locations have been confirmed as open. Planned locations will be listed here only after operational details are verified.",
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
            {tr("Clear answers about product development, planned capabilities and launch readiness.")}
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
        <span>{tr("Questions about a design? Send an availability enquiry and we’ll reply when the team can confirm the details.")}</span>
        <Link href="/client-service" className="font-semibold text-navy underline underline-offset-4 hover:text-brand">
          {tr("Contact Client Service →")}
        </Link>
      </footer>
    </article>
  );
}
