"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import StoryFilmPlayer from "./StoryFilmPlayer";
import { useI18n } from "@/lib/i18n/context";

const PILLARS = [
  {
    index: "01",
    title: "Design for the journey",
    body: "AMORTRAV explores thoughtful luggage design, considered materials and a more confident travel experience.",
  },
  {
    index: "02",
    title: "Technology with purpose",
    body: "AMORTRAV TRACE™ is the vision for connected travel. Location, security and journey information are areas of development.",
  },
  {
    index: "03",
    title: "A wider travel ecosystem",
    body: "The ambition reaches beyond luggage to services that make travel feel clearer and more connected.",
  },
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
          {tr("AMORTRAV was co-founded by twin brothers, including Bernard Senior Ansah, with a shared vision for travel that feels more confident, comfortable and connected.")}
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
            {tr("Our founder")}
          </span>
          <h2 className="mt-2 text-h3-m font-bold text-navy sm:text-h3">
            {tr("A shared vision for better journeys.")}
          </h2>
        </div>
        <div className="space-y-4 text-body-m leading-relaxed text-mid sm:text-body md:col-span-8">
          <p>
            {tr("Bernard Senior Ansah and his twin brother co-founded AMORTRAV to address the everyday uncertainty travellers face, from lost luggage and theft to baggage charges and limited visibility.")}
          </p>
          <p>
            {tr("Their vision brings together thoughtful luggage design and connected technology to give travellers a stronger sense of control. AMORTRAV is developing that ambition through research, responsible engineering, prototyping and collaboration.")}
          </p>
        </div>
      </section>

      <section className="grid gap-5 border-t border-divider pt-10 md:grid-cols-2">
        <div className="rounded-3xl bg-blue-pale/45 p-6 sm:p-8">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">{tr("Our mission")}</span>
          <h2 className="mt-3 text-h3-m font-bold text-navy">{tr("Make travel feel more confident.")}</h2>
          <p className="mt-3 text-small leading-relaxed text-mid">{tr("To develop intelligent, secure and beautifully considered travel solutions that respond to real challenges and put the traveller first.")}</p>
        </div>
        <div className="rounded-3xl bg-navy p-6 text-white sm:p-8">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-blue-pale">{tr("Our vision")}</span>
          <h2 className="mt-3 text-h3-m font-bold">{tr("Beyond luggage. Beyond boundaries.")}</h2>
          <p className="mt-3 text-small leading-relaxed text-blue-pale">{tr("A future where technology accompanies each journey, security feels intuitive and travellers remain connected to what matters most.")}</p>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-8 border-t border-divider pt-10 md:grid-cols-3">
        {PILLARS.map((pillar) => (
          <div key={pillar.index} className="space-y-2.5">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
              {pillar.index}
            </span>
            <h3 className="text-h3-m font-bold text-navy">{tr(pillar.title)}</h3>
            <p className="text-small leading-relaxed text-mid">{tr(pillar.body)}</p>
          </div>
        ))}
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
