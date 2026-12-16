"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { useI18n } from "@/lib/i18n/context";

const COLLECTIONS = [
  { name: "Essential", image: "/images/trace/range-essential.png", note: "Proposed entry collection" },
  { name: "Flagship", image: "/images/trace/range-flagship.png", note: "Proposed premium collection" },
  { name: "Pro", image: "/images/trace/range-pro.png", note: "Proposed collection" },
  { name: "Executive", image: "/images/trace/range-executive.png", note: "Proposed top collection" },
  { name: "AMORTRAV One", image: "/images/trace/range-essential.png", note: "Name and model scope unconfirmed" },
  { name: "Family collection", image: "/images/trace/hero-pair.jpg", note: "Planned set concept" },
] as const;
const TYPES = ["Cabin", "Check-In", "Both"] as const;

export default function ShopView() {
  const { tr } = useI18n();
  const [selectedCollection, setSelectedCollection] = useState(0);
  const [selectedType, setSelectedType] = useState(0);
  const [selectedColour, setSelectedColour] = useState("Midnight Black");
  const collection = COLLECTIONS[selectedCollection];

  return (
    <main className="mx-auto flex w-full max-w-[1440px] flex-col gap-8 px-4 pb-16 pt-8 sm:px-6 xl:px-10">
      <header className="max-w-3xl space-y-3"><p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">{tr("AMORTRAV · Collection preview")}</p><h1 className="text-display-m font-bold tracking-tight text-navy sm:text-h1">{tr("Discover the collection taking shape.")}</h1><p className="text-body-m leading-relaxed text-mid sm:text-body">{tr("These are development concepts, not products offered for sale. Product specifications, materials, prices, availability and launch markets are being confirmed.")}</p></header>

      <section className="rounded-3xl border border-divider bg-white p-5 shadow-card sm:p-8 xl:p-10" aria-labelledby="collections-heading">
        <div className="flex flex-col gap-3 border-b border-divider pb-5"><div className="flex flex-wrap items-end justify-between gap-2"><div><p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-brand">{tr("Planned collection hierarchy")}</p><h2 id="collections-heading" className="mt-1 text-h2-m font-bold text-navy">{tr(collection.name)}</h2></div><span className="rounded-full border border-divider bg-surface px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-mid">{tr(collection.note)}</span></div><p className="text-small leading-relaxed text-mid">{tr("Proposed order: Essential, Flagship, Pro, Executive. AMORTRAV One and the Family collection remain unconfirmed concepts and are not included in the approved model hierarchy.")}</p></div>

        <div className="mt-5 flex gap-3 overflow-x-auto pb-2 [scrollbar-width:none]" role="group" aria-label={tr("Choose a collection concept")}>
          {COLLECTIONS.map((item, index) => <button key={item.name} type="button" aria-pressed={selectedCollection === index} onClick={() => setSelectedCollection(index)} className={`min-w-32 rounded-2xl border p-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-brand ${selectedCollection === index ? "border-navy bg-navy text-white" : "border-divider bg-surface/50 text-navy hover:bg-blue-pale"}`}><span className="block text-caption font-semibold">{tr(item.name)}</span><span className={`mt-1 block text-[10px] ${selectedCollection === index ? "text-blue-pale" : "text-mid"}`}>{tr(item.note)}</span></button>)}
        </div>

        <div className="mt-6 grid gap-6 border-t border-divider pt-6 lg:grid-cols-12 lg:gap-10">
          <div className="relative flex min-h-[300px] items-center justify-center overflow-hidden rounded-2xl bg-surface/70 p-6 lg:col-span-5"><div className="relative h-64 w-full max-w-64"><Image src={collection.image} alt={tr(`${collection.name} luggage concept`)} fill sizes="(max-width: 1024px) 80vw, 360px" className="object-contain" /></div><span className="absolute left-4 top-4 rounded-full border border-divider bg-white px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-navy">{tr("Concept image")}</span></div>
          <div className="flex flex-col gap-5 lg:col-span-7"><div><h3 className="text-h3-m font-bold text-navy">{tr(collection.name)} · {tr("development concept")}</h3><p className="mt-2 max-w-2xl text-small leading-relaxed text-mid">{tr("The silhouette, material, construction and final product specifications are under review. This page is for exploring the direction, not ordering or reserving luggage.")}</p></div>
            <fieldset><legend className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-mid">{tr("Luggage type · concept")}</legend><div className="flex flex-wrap gap-2">{TYPES.map((type, index) => <button key={type} type="button" aria-pressed={selectedType === index} onClick={() => setSelectedType(index)} className={`rounded-full px-4 py-2 text-caption font-semibold focus-visible:outline-2 focus-visible:outline-brand ${selectedType === index ? "bg-navy text-white" : "border border-divider bg-white text-mid hover:text-navy"}`}>{tr(type === "Both" ? "Both (set concept)" : type)}</button>)}</div></fieldset>
            <fieldset><legend className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-mid">{tr("Colour preview")}</legend><div className="flex flex-wrap items-center gap-3">{[["Midnight Black", "#17191d"], ["Space Grey", "#80858d"], ["Navy Blue", "#1e2d42"]].map(([name, color]) => <button key={name} type="button" aria-label={tr(`Select ${name}`)} aria-pressed={selectedColour === name} onClick={() => setSelectedColour(name)} className={`flex size-10 items-center justify-center rounded-full border-2 ${selectedColour === name ? "border-brand ring-2 ring-brand/20" : "border-white shadow"}`} style={{ backgroundColor: color }}>{selectedColour === name && <Check className="size-4 text-white" />}</button>)}<span className="text-caption text-mid">{tr(selectedColour)} · {tr("illustrative only")}</span></div></fieldset>
            <div className="rounded-2xl border border-divider bg-surface/60 p-4"><p className="font-semibold text-navy">{tr("Development status")}</p><p className="mt-1 text-small leading-relaxed text-mid">{tr("AMORTRAV TRACE™ is in development. Its planned capabilities are not presented as available features. Pricing, stock and product launch details will be published when confirmed.")}</p></div>
            <Link href="/about" className="inline-flex w-fit items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-caption font-semibold text-white hover:bg-navy-deep">{tr("Learn about the AMORTRAV vision")}<ArrowRight className="size-4" /></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
