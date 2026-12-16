"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useI18n } from "@/lib/i18n/context";

const PRINCIPLES = [
  ["Design for repair", "We are exploring product designs and service approaches that could make repair easier. No repair network or repair commitment is currently confirmed."],
  ["Choose materials with care", "Material selection and sourcing are being assessed. We will publish verified material and environmental information with the relevant product specifications."],
  ["Build responsibly", "Our product development includes research, prototyping, testing and manufacturing collaboration. Quantified environmental claims will only be published when independently supported."],
] as const;

export default function SustainabilityContent() {
  const { tr } = useI18n();
  return (
    <article className="flex w-full flex-col gap-10 rounded-3xl bg-white px-6 py-8 shadow-card sm:px-10 sm:py-12 xl:rounded-[32px] xl:px-14 xl:py-14">
      <Link href="/" className="inline-flex w-fit items-center gap-2 rounded-full border border-divider bg-surface px-4 py-1.5 text-caption font-semibold text-navy hover:bg-blue-pale hover:text-brand"><ArrowLeft className="size-4" />{tr("Back to Home")}</Link>
      <header className="max-w-3xl space-y-3"><span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">{tr("Our approach")}</span><h1 className="text-display-m font-bold tracking-tight text-navy sm:text-h1">{tr("A more considered journey.")}</h1><p className="text-body-m leading-relaxed text-mid sm:text-body">{tr("We want to make thoughtful choices throughout product development. Our environmental and repair plans are still being assessed, so we are not publishing unverified performance or impact figures.")}</p></header>
      <section className="grid gap-6 border-t border-divider pt-8 md:grid-cols-3">{PRINCIPLES.map(([title, description], index) => <div key={title} className="space-y-3 rounded-2xl border border-divider bg-surface/50 p-6"><span className="font-mono text-caption font-semibold text-brand">0{index + 1}</span><h2 className="text-h3-m font-bold text-navy">{tr(title)}</h2><p className="text-small leading-relaxed text-mid">{tr(description)}</p></div>)}</section>
      <p className="border-t border-divider pt-6 text-small leading-relaxed text-mid">{tr("Repairability, recycled content, recyclability, certifications, packaging and product lifespan claims require supporting evidence before publication.")}</p>
      <Link href="/about" className="inline-flex w-fit items-center gap-2 text-caption font-semibold text-navy underline underline-offset-4 hover:text-brand">{tr("Read about AMORTRAV")}<ArrowRight className="size-4" /></Link>
    </article>
  );
}
