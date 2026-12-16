"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useI18n } from "@/lib/i18n/context";

const PILLARS = [
  {
    title: "Thoughtful travel",
    body: "We want travel to feel more like freedom, confidence, comfort and discovery—and less like uncertainty about the things you carry.",
  },
  {
    title: "Technology with purpose",
    body: "AMORTRAV TRACE™ is a developing platform. Location, security, weight and journey information are ambitions under development, not features we currently promise as available.",
  },
  {
    title: "A wider travel ecosystem",
    body: "Our ambition reaches beyond luggage to connected services designed around travellers. Product specifications and availability will be shared when they are confirmed.",
  },
];

export default function AboutContent() {
  const { tr } = useI18n();

  return (
    <article className="flex w-full flex-col gap-10 rounded-3xl bg-white px-6 py-8 shadow-card sm:px-10 sm:py-12 xl:rounded-[32px] xl:px-14 xl:py-14">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-divider pb-5">
        <Link href="/" className="inline-flex items-center gap-2 rounded-full border border-divider bg-surface px-4 py-1.5 text-caption font-semibold text-navy transition-colors hover:bg-blue-pale hover:text-brand">
          <ArrowLeft className="size-4" /><span>{tr("Back to Home")}</span>
        </Link>
        <div className="flex items-center gap-2 text-caption text-mid"><Link href="/" className="hover:text-navy">{tr("Home")}</Link><span>/</span><span className="font-semibold text-navy">{tr("About AMORTRAV")}</span></div>
      </div>

      <header className="max-w-3xl space-y-3">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">{tr("Our purpose")}</span>
        <h1 className="text-display-m font-bold tracking-tight text-navy sm:text-h1">{tr("Redefining the way the world travels.")}</h1>
        <p className="text-body-m leading-relaxed text-mid sm:text-body">{tr("At AMORTRAV, we believe travel should feel like freedom, confidence, comfort and discovery. We are exploring premium travel technology that can help make journeys feel less uncertain.")}</p>
      </header>

      <section className="grid grid-cols-1 gap-6 border-t border-divider pt-10 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-4"><span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-mid">{tr("Our founder")}</span><h2 className="mt-2 text-h3-m font-bold text-navy sm:text-h3">{tr("A clearer view of the journey ahead.")}</h2></div>
        <div className="space-y-4 text-body-m leading-relaxed text-mid sm:text-body md:col-span-8">
          <p>{tr("AMORTRAV was founded by Bernard Senior Ansah, whose vision grew from the challenges travellers face when belongings leave their hands. Lost luggage, unexpected baggage charges and limited visibility can turn a journey into a source of uncertainty.")}</p>
          <p>{tr("That experience inspired a wider ambition: to rethink what luggage and travel technology could offer. The work brings together software development, hardware engineering, product design, prototyping, testing and manufacturing collaboration.")}</p>
          <p>{tr("The company’s founding date, founding location and legal operating entity are being confirmed. We will publish those details when they have been verified.")}</p>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-8 border-t border-divider pt-10 md:grid-cols-3">
        {PILLARS.map((pillar, index) => <div key={pillar.title} className="space-y-2.5"><span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">0{index + 1}</span><h3 className="text-h3-m font-bold text-navy">{tr(pillar.title)}</h3><p className="text-small leading-relaxed text-mid">{tr(pillar.body)}</p></div>)}
      </section>

      <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-divider pt-8">
        <span className="max-w-2xl text-small text-mid">{tr("Our products and services are in development. We will share confirmed specifications, availability and launch information as they are ready.")}</span>
        <div className="flex flex-wrap items-center gap-4">
          <Link href="/sustainability" className="text-caption font-semibold text-navy underline underline-offset-4 hover:text-brand">{tr("Our approach")}</Link>
          <Link href="/shop" className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-2.5 text-caption font-semibold text-white transition-colors hover:bg-navy-deep"><span>{tr("Explore the collection concepts")}</span><ArrowRight className="size-3.5" /></Link>
        </div>
      </footer>
    </article>
  );
}
