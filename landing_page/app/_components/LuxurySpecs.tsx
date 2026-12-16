"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useI18n } from "@/lib/i18n/context";

const MODELS = [
  { name: "Essential", image: "/images/trace/range-essential.png", status: "Collection concept" },
  { name: "Flagship", image: "/images/trace/range-flagship.png", status: "Collection concept" },
  { name: "Pro", image: "/images/trace/range-pro.png", status: "Collection concept" },
  { name: "Executive", image: "/images/trace/range-executive.png", status: "Collection concept" },
  { name: "AMORTRAV One", image: "/images/trace/range-essential.png", status: "Name and model scope to be confirmed" },
  { name: "Family collection", image: "/images/trace/hero-pair.jpg", status: "Planned set concept" },
] as const;
const SIZES = ["Cabin", "Check-In", "Both"] as const;

export default function LuxurySpecs() {
  const { t, tr } = useI18n();
  const [modelIndex, setModelIndex] = useState(0);
  const [sizeIndex, setSizeIndex] = useState(0);
  const model = MODELS[modelIndex];

  return (
    <section className="flex flex-col gap-8 overflow-hidden rounded-3xl bg-surface px-5 py-10 xl:rounded-[32px] xl:px-14 xl:py-16">
      <div data-reveal className="flex flex-col items-center gap-3 text-center">
        <p className="text-caption-m font-semibold uppercase tracking-wider text-brand xl:text-caption">{t("landing.luxuryEyebrow", "COLLECTION PREVIEW")}</p>
        <h2 className="text-h1-m font-bold text-navy xl:text-h1">{t("landing.luxuryTitle", "A collection taking shape.")}</h2>
        <p className="max-w-2xl text-body-m text-mid xl:text-body">{t("landing.luxurySubhead", "Explore the planned model hierarchy. Product specifications, materials, pricing and availability are not yet confirmed.")}</p>
      </div>

      <div data-reveal className="overflow-hidden rounded-3xl border border-divider bg-white p-5 shadow-card sm:p-7 xl:p-10">
        <div className="flex flex-col gap-3 border-b border-divider pb-5">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-brand">{t("landing.sizingTitle", "Planned collections")}</span>
          <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]" role="group" aria-label={tr("Choose a collection concept")}>
            {MODELS.map((option, index) => <button key={option.name} type="button" aria-pressed={modelIndex === index} onClick={() => setModelIndex(index)} className={`shrink-0 rounded-full px-4 py-2 text-caption font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-brand ${modelIndex === index ? "bg-navy text-white" : "bg-surface text-mid hover:text-navy"}`}>{tr(option.name)}</button>)}
          </div>
          <p className="text-caption text-mid">{tr("The proposed hierarchy is Essential, Flagship, Pro and Executive. AMORTRAV One and the family collection are shown as unconfirmed concepts.")}</p>
        </div>

        <div className="grid grid-cols-1 items-center gap-6 pt-6 lg:grid-cols-12 lg:gap-10">
          <div className="relative flex min-h-[280px] items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-b from-blue-pale/40 to-surface p-5 lg:col-span-5">
            <div className="relative h-64 w-52 sm:h-72 sm:w-56"><Image src={model.image} alt={tr(`${model.name} collection concept`)} fill sizes="(max-width: 768px) 224px, 240px" className="object-contain drop-shadow-xl" /></div>
            <span className="absolute left-4 top-4 rounded-full border border-divider bg-white/90 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-navy">{tr("Development concept")}</span>
          </div>
          <div className="flex flex-col gap-5 lg:col-span-7">
            <div><span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-brand">{tr(model.status)}</span><h3 className="mt-1 text-h2-m font-bold text-navy xl:text-h2">{tr(model.name)}</h3><p className="mt-2 text-body-m leading-relaxed text-mid">{tr("This interactive preview shows a direction under consideration. Final product scope and specifications will be published after product review.")}</p></div>
            <div><p className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-mid">{tr("Luggage type · concept")}</p><div className="flex flex-wrap gap-2" role="group" aria-label={tr("Choose a luggage type concept")}>{SIZES.map((size, index) => <button key={size} type="button" aria-pressed={sizeIndex === index} onClick={() => setSizeIndex(index)} className={`rounded-full px-4 py-2 text-caption font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-brand ${sizeIndex === index ? "bg-navy text-white" : "border border-divider bg-white text-mid hover:text-navy"}`}>{tr(size === "Both" ? "Both (family set concept)" : size)}</button>)}</div><p className="mt-2 text-small text-mid">{tr(`The ${SIZES[sizeIndex].toLowerCase()} format is a concept. Dimensions, capacity and airline compatibility are not confirmed.`)}</p></div>
            <div className="rounded-2xl border border-divider bg-surface/60 p-4"><p className="font-semibold text-navy">{tr("In development")}</p><p className="mt-1 text-small leading-relaxed text-mid">{tr("AMORTRAV TRACE™ is a developing platform. Planned capabilities are not presented as available product features.")}</p></div>
            <Link href="/shop" className="inline-flex w-fit items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-caption font-semibold text-white hover:bg-navy-deep">{tr("Explore collection concepts")}<ArrowRight className="size-4" /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
