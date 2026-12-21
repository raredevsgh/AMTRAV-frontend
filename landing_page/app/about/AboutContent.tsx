"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import StoryFilmPlayer from "./StoryFilmPlayer";
import { useI18n } from "@/lib/i18n/context";

const CORE_VALUES = [
  {
    index: "01",
    title: "Innovation with Purpose",
    body: "We innovate because travellers deserve better solutions to real problems.",
  },
  {
    index: "02",
    title: "Uncompromising Quality",
    body: "Quality guides our choices, from materials to the way technology is integrated.",
  },
  {
    index: "03",
    title: "Security and Trust",
    body: "Protecting belongings, information and privacy calls for responsible innovation.",
  },
  { index: "04", title: "Customer-Centred Excellence", body: "We begin with the needs, expectations and challenges of travellers." },
  { index: "05", title: "Distinctive Craftsmanship", body: "Intelligent technology should complement elegance and timeless design." },
  { index: "06", title: "Integrity and Accountability", body: "We are committed to transparency, responsibility and respect." },
  { index: "07", title: "Continuous Evolution", body: "We keep learning, improving and challenging conventional boundaries." },
];

const DEVELOPING_CAPABILITIES = [
  "Intelligent luggage tracking and location monitoring",
  "Security and anti-theft protection",
  "Digital weight measurement",
  "Impact and mishandling detection",
  "Journey logging",
  "Notifications and travel insights",
  "Mobile application connectivity",
  "Family and multi-luggage management",
];

export default function AboutContent() {
  const { tr } = useI18n();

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
          <span className="font-semibold text-navy">{tr("Our Story")}</span>
        </div>
      </div>

      <header className="max-w-3xl space-y-3">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-mid">
          {tr("Our story")}
        </span>
        <h1 className="text-display-m font-bold tracking-tight text-navy sm:text-h1">
          {tr("Redefining the way the world travels.")}
        </h1>
        <p className="text-body-m leading-relaxed text-mid sm:text-body">
          {tr("Travel should be an experience of freedom, confidence, comfort and discovery. AMORTRAV brings together intelligent engineering, sophisticated design, security and innovation around the traveller.")}
        </p>
      </header>

      <section className="space-y-3">
        <StoryFilmPlayer />
        <div className="flex flex-wrap items-center justify-between gap-2 text-caption-m font-mono text-mid">
          <span>{tr("AMORTRAV Concept & Origin Film")}</span>
          <span>{tr("The vision behind AMORTRAV")}</span>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-6 border-t border-divider pt-10 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-4">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-mid">
            {tr("Our story")}
          </span>
          <h2 className="mt-2 text-h3-m font-bold text-navy sm:text-h3">
            {tr("A shared vision for better journeys.")}
          </h2>
        </div>
        <div className="space-y-4 text-body-m leading-relaxed text-mid sm:text-body md:col-span-8">
          <p>
            {tr("AMORTRAV was co-founded by twin brothers, including Bernard Senior Ansah, to address the uncertainty behind many journeys: lost luggage, theft, unexpected baggage charges, mishandling and security concerns.")}
          </p>
          <p>
            {tr("Their ambition grew from solving real problems in aviation and travel into a vision for a globally recognised brand where technology, luxury, functionality and security work together. They believe travellers deserve an intelligent companion, not simply a container for their belongings.")}
          </p>
        </div>
      </section>

      <section className="grid gap-5 border-t border-divider pt-10 md:grid-cols-2">
        <div className="rounded-3xl bg-blue-pale/45 p-6 sm:p-8">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">{tr("Our mission")}</span>
          <h2 className="mt-3 text-h3-m font-bold text-navy">{tr("Confidence in every journey.")}</h2>
          <p className="mt-3 text-small leading-relaxed text-mid">{tr("To transform the global travel experience through intelligent, secure, innovative and beautifully engineered travel solutions that address real-world challenges and empower people to travel with greater confidence.")}</p>
        </div>
        <div className="rounded-3xl bg-navy p-6 text-white sm:p-8">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-blue-pale">{tr("Our vision")}</span>
          <h2 className="mt-3 text-h3-m font-bold">{tr("Beyond luggage. Beyond boundaries.")}</h2>
          <p className="mt-3 text-small leading-relaxed text-blue-pale">{tr("To become a globally recognised leader in intelligent travel technology, establishing a new standard for luggage innovation, travel security, premium craftsmanship and connected travel experiences.")}</p>
        </div>
      </section>

      <section className="grid gap-8 border-t border-divider pt-10 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-4">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">{tr("Beyond conventional luggage")}</span>
          <h2 className="mt-2 text-h3-m font-bold text-navy sm:text-h3">{tr("Innovation with a purpose.")}</h2>
          <p className="mt-3 text-small leading-relaxed text-mid">{tr("AMORTRAV combines premium materials, distinctive craftsmanship and intelligent technology. These capabilities are development goals, not available product features.")}</p>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2 md:col-span-8">
          {DEVELOPING_CAPABILITIES.map((capability) => (
            <li key={capability} className="rounded-2xl border border-divider bg-surface px-4 py-3 text-small font-medium text-navy">{tr(capability)}</li>
          ))}
        </ul>
      </section>

      <section className="rounded-3xl bg-navy px-6 py-8 text-white sm:px-8">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-sky">{tr("Powered by AMORTRAV TRACE™")}</span>
        <h2 className="mt-3 text-h3-m font-bold sm:text-h3">{tr("A vision for connected travel security.")}</h2>
        <p className="mt-3 max-w-3xl text-small leading-relaxed text-blue-pale">{tr("AMORTRAV TRACE™ is a developing technology platform intended to give travellers greater visibility, awareness and control over their belongings. Location intelligence, movement detection, security alerts and connected product management are part of that ambition.")}</p>
      </section>

      <section className="border-t border-divider pt-10">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">{tr("Our core values")}</span>
        <div className="mt-5 grid grid-cols-1 gap-8 md:grid-cols-3">
        {CORE_VALUES.map((pillar) => (
          <div key={pillar.index} className="space-y-2.5">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
              {pillar.index}
            </span>
            <h3 className="text-h3-m font-bold text-navy">{tr(pillar.title)}</h3>
            <p className="text-small leading-relaxed text-mid">{tr(pillar.body)}</p>
          </div>
        ))}
        </div>
      </section>

      <section className="grid gap-5 border-t border-divider pt-10 md:grid-cols-3">
        <div className="rounded-3xl bg-blue-pale/45 p-6">
          <h2 className="text-h3-m font-bold text-navy">{tr("Designed for every journey")}</h2>
          <p className="mt-3 text-small leading-relaxed text-mid">{tr("From business professionals and explorers to families and individuals, AMORTRAV is developing a premium range for different lifestyles and travel needs.")}</p>
        </div>
        <div className="rounded-3xl bg-blue-pale/45 p-6">
          <h2 className="text-h3-m font-bold text-navy">{tr("A global ambition")}</h2>
          <p className="mt-3 text-small leading-relaxed text-mid">{tr("AMORTRAV INC. is built with an international vision. Partnerships, product development, responsible manufacturing and customer-focused distribution are part of its ambitions for the future.")}</p>
        </div>
        <div className="rounded-3xl bg-blue-pale/45 p-6">
          <h2 className="text-h3-m font-bold text-navy">{tr("Our commitment to the future")}</h2>
          <p className="mt-3 text-small leading-relaxed text-mid">{tr("Research, collaboration, responsible engineering and rigorous testing guide the work ahead. AMORTRAV aims to create lasting value rather than follow temporary trends.")}</p>
        </div>
      </section>

      <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-divider pt-8">
        <span className="text-small text-mid">
          {tr("Explore the AMORTRAV collection and the ideas taking shape behind it.")}
        </span>
        <div className="flex flex-wrap items-center gap-4">
          <Link
            href="/sustainability"
            className="text-caption font-semibold text-navy underline underline-offset-4 hover:text-brand"
          >
            {tr("Sustainability Commitment")}
          </Link>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-2.5 text-caption font-semibold text-white transition-colors hover:bg-navy-deep"
          >
            <span>{tr("Explore Collections")}</span>
            <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </footer>
    </article>
  );
}
