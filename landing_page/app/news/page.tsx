"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { useI18n } from "@/lib/i18n/context";

interface NewsArticle {
  id: string;
  category: string;
  date: string;
  title: string;
  excerpt: string;
  image: string;
  content: string[];
}

const ARTICLES: NewsArticle[] = [
  {
    id: "material-choice-2026",
    category: "Collection Update",
    date: "November 2026",
    title: "Material Selection Across Pro, Executive & Flagship",
    excerpt:
      "Essential stays crafted strictly in virgin polycarbonate, while Pro, Executive, and Flagship clients choose between Aerospace Aluminium and Polycarbonate.",
    image: "/images/trace/hero-pair.jpg",
    content: [
      "Frequent travellers have distinct priorities across long-haul itineraries: some prize the patinated strength of grooved 6063-T5 aerospace aluminium, while others prefer the ultra-light flex of resilient polycarbonate.",
      "Across Pro, Executive, and Flagship collections inside AMTRAV Shop and UNIQUE Studio, clients can now toggle seamlessly between Aerospace Aluminium and High-Impact Polycarbonate with live 3D inspection.",
      "Our Essential collection continues exclusively in 100% Virgin Resilient Polycarbonate as our lightweight everyday benchmark.",
    ],
  },
  {
    id: "oslo-flagship-atelier",
    category: "Flagship",
    date: "October 2026",
    title: "Permanent Oslo Karl Johans Flagship & Repair Atelier",
    excerpt:
      "Combining a bespoke 3D configurator salon with an on-site craftsman repair workshop offering same-day Multiwheel, lock, and monogram service.",
    image: "/img/tile-dropoff.png",
    content: [
      "Located at Karl Johans gate 22 in central Oslo, our newest flagship serves as both an editorial gallery and an open architectural repair workshop.",
      "Visitors can inspect cross-sections of TRACE Smart Core hardware, book private bespoke consultations, or drop off a bag for complimentary lifetime guarantee service.",
    ],
  },
  {
    id: "trace-v2-flight-safe",
    category: "Engineering",
    date: "September 2026",
    title: "TRACE Smart Core v2 Certified for Cabin & Hold",
    excerpt:
      "Dual barometric and accelerometer gating suspends cellular radios before takeoff and resumes location verification upon landing.",
    image: "/images/trace/smart-core.jpg",
    content: [
      "Airline cabin compliance is engineered directly into silicon. TRACE Smart Core v2 couples ultra-low-energy BLE 5.3 proximity sensing with automated IATA Flight-Safe Mode radio suspension.",
      "Travellers receive exact time-stamped handling impact alerts, strain-gauge luggage weight checks, and private custody records inside the AMORTRAV companion app.",
    ],
  },
];

export default function NewsPage() {
  const { tr } = useI18n();
  const [selected, setSelected] = useState<NewsArticle | null>(null);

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
          <span className="font-semibold text-navy">{tr("News & Dispatches")}</span>
        </div>
      </div>

      <header className="flex flex-col justify-between gap-4 border-b border-divider pb-8 md:flex-row md:items-end">
        <div className="max-w-2xl space-y-2">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-mid">
            {tr("Press & Journal")}
          </span>
          <h1 className="text-display-m font-bold tracking-tight text-navy sm:text-h1">
            {tr("AMORTRAV Newsroom")}
          </h1>
          <p className="text-body-m text-mid sm:text-body">
            {tr("Collection briefings, flagship openings, engineering updates, and press correspondence.")}
          </p>
        </div>
        <a
          href="mailto:hello@amortrav.com?subject=Press%20Inquiry"
          className="text-caption font-semibold text-navy underline underline-offset-4 hover:text-brand shrink-0"
        >
          {tr("Press Desk")}: hello@amortrav.com
        </a>
      </header>

      <section className="grid grid-cols-1 gap-8 md:grid-cols-3">
        {ARTICLES.map((article) => (
          <div key={article.id} className="group flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-surface">
                <Image
                  src={article.image}
                  alt={tr(article.title)}
                  fill
                  sizes="(min-width: 768px) 380px, 95vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-103"
                />
              </div>
              <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-mid">
                {tr(article.category)} · {tr(article.date)}
              </p>
              <h2 className="text-h3-m font-bold text-navy leading-snug">{tr(article.title)}</h2>
              <p className="text-small text-mid leading-relaxed">{tr(article.excerpt)}</p>
            </div>
            <div>
              <button
                type="button"
                onClick={() => setSelected(article)}
                className="inline-flex items-center gap-1.5 text-caption font-semibold text-navy underline underline-offset-4 hover:text-brand"
              >
                <span>{tr("Read Dispatch")}</span>
                <ArrowRight className="size-3.5" />
              </button>
            </div>
          </div>
        ))}
      </section>

      <footer
        id="community"
        className="flex flex-wrap items-center justify-between gap-4 border-t border-divider pt-8"
      >
        <div className="space-y-0.5">
          <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-mid">
            {tr("Official Channels")} · @amortrav
          </span>
          <p className="text-small text-navy font-medium">
            {tr("Media kits, editorial loans, and brand collaborations.")}
          </p>
        </div>
        <Link
          href="/for-brands"
          className="inline-flex items-center gap-2 rounded-full border border-divider px-5 py-2.5 text-caption font-semibold text-navy hover:bg-surface"
        >
          <span>{tr("For Brands & Partners")}</span>
          <ArrowRight className="size-3.5" />
        </Link>
      </footer>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-deep/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label={tr("Close article")}
              className="absolute top-5 right-5 z-10 rounded-full bg-surface p-2 text-navy hover:bg-navy hover:text-white"
            >
              <X className="size-5" />
            </button>
            <div className="space-y-4">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-mid">
                {tr(selected.category)} · {tr(selected.date)}
              </p>
              <h2 className="text-h2-m font-bold text-navy pr-8">{tr(selected.title)}</h2>
              <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-surface">
                <Image src={selected.image} alt={tr(selected.title)} fill className="object-cover" />
              </div>
              <div className="space-y-3 pt-2">
                {selected.content.map((p, idx) => (
                  <p key={idx} className="text-body-m text-mid leading-relaxed">
                    {tr(p)}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}
