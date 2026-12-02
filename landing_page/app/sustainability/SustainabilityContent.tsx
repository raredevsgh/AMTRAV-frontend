"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useI18n } from "@/lib/i18n/context";

const METRICS = [
  { value: "Lifetime", label: "Unconditional repair coverage across every shell, lock, handle, and wheel." },
  { value: "94%", label: "Modular replaceable hardware servicing in under 15 minutes at our ateliers." },
  { value: "100%", label: "Recyclable 6063-T5 aerospace aluminium & halogen-free virgin polycarbonate." },
];

const INITIATIVES = [
  {
    title: "Built to Be Repaired, Never Replaced",
    description:
      "Mechanical fasteners instead of permanent glues mean our workshops in Oslo, Berlin, London, Paris, New York, and Tokyo can swap Multiwheels, handles, or latches while you wait.",
  },
  {
    title: "Circular Metals & Virgin Polycarbonate",
    description:
      "Grooved aluminium frames include post-industrial aerospace scrap alloy and stay infinitely recyclable. Polycarbonate shells use pure unblended resin with zero toxic composite laminates.",
  },
  {
    title: "Serviceable TRACE Core Bay",
    description:
      "The low-power TRACE Smart Core sits inside an accessible internal bay, letting battery cells and telemetry modules be serviced cleanly without retiring the suitcase shell.",
  },
  {
    title: "Plastic-Free Protective Packaging",
    description:
      "Orders arrive in unbleached FSC-certified corrugated cartons accompanied by heavy organic cotton dust bags tailored for long-term storage.",
  },
];

export default function SustainabilityContent() {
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
          <span className="font-semibold text-navy">{tr("Sustainability")}</span>
        </div>
      </div>

      <header className="max-w-3xl space-y-3">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-mid">
          {tr("Circular Engineering")}
        </span>
        <h1 className="text-display-m font-bold tracking-tight text-navy sm:text-h1">
          {tr("Longevity is the purest form of sustainability.")}
        </h1>
        <p className="text-body-m leading-relaxed text-mid sm:text-body">
          {tr("A suitcase that endures twenty years of air transit generates a fraction of the waste of disposable luggage. Every rivet, wheel axle, and sensor module is built for perpetual repair.")}
        </p>
      </header>

      <section className="grid grid-cols-1 gap-8 border-t border-divider pt-10 md:grid-cols-3">
        {METRICS.map((m) => (
          <div key={m.value} className="space-y-2">
            <p className="text-h1 font-bold tracking-tight text-navy">{tr(m.value)}</p>
            <p className="text-small leading-relaxed text-mid">{tr(m.label)}</p>
          </div>
        ))}
      </section>

      <section className="divide-y divide-divider border-t border-divider">
        {INITIATIVES.map((item) => (
          <div key={item.title} className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:gap-12">
            <h2 className="text-h3-m font-bold text-navy md:col-span-4">{tr(item.title)}</h2>
            <p className="text-body-m leading-relaxed text-mid sm:text-body md:col-span-8">
              {tr(item.description)}
            </p>
          </div>
        ))}
      </section>

      <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-divider pt-8">
        <span className="text-small text-mid">
          {tr("Already own an AMORTRAV case in need of care?")}
        </span>
        <div className="flex flex-wrap items-center gap-4">
          <Link href="/warranty" className="text-caption font-semibold text-navy underline underline-offset-4 hover:text-brand">
            {tr("Read Guarantee Terms")}
          </Link>
          <Link
            href="/services/repairs"
            className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-2.5 text-caption font-semibold text-white transition-colors hover:bg-navy-deep"
          >
            <span>{tr("Request Free Repair")}</span>
            <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </footer>
    </article>
  );
}
