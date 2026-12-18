"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useI18n } from "@/lib/i18n/context";

export default function PaymentContent() {
  const { tr } = useI18n();
  return (
    <article className="flex w-full flex-col gap-8 rounded-3xl bg-white px-6 py-8 shadow-card sm:px-10 sm:py-12 xl:rounded-[32px] xl:px-14 xl:py-14">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-divider pb-5"><Link href="/" className="inline-flex items-center gap-2 rounded-full border border-divider bg-surface px-4 py-1.5 text-caption font-semibold text-navy hover:bg-blue-pale hover:text-brand"><ArrowLeft className="size-4" />{tr("Back to Home")}</Link><div className="flex items-center gap-2 text-caption text-mid"><Link href="/" className="hover:text-navy">{tr("Home")}</Link><span>/</span><span className="font-semibold text-navy">{tr("Payment information")}</span></div></div>
      <header className="max-w-3xl space-y-3"><span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">{tr("Before launch")}</span><h1 className="text-display-m font-bold tracking-tight text-navy sm:text-h1">{tr("Payment information")}</h1><p className="text-body-m leading-relaxed text-mid sm:text-body">{tr("AMORTRAV is not currently accepting product orders or reservations through this website. Payment providers, supported markets, currency settlement, taxes and delivery charges will be confirmed before checkout opens.")}</p></header>
      <section className="max-w-3xl rounded-2xl border border-divider bg-surface/60 p-6 sm:p-8"><h2 className="text-h3-m font-bold text-navy">{tr("No checkout is available")}</h2><p className="mt-2 text-small leading-relaxed text-mid">{tr("Displayed product concepts and prices are not offers for sale. No payment details should be submitted here. Launch updates will include verified ordering and payment information.")}</p></section>
      <Link href="/shop" className="inline-flex w-fit items-center gap-2 text-caption font-semibold text-navy underline underline-offset-4 hover:text-brand">{tr("Explore collection concepts")}<ArrowRight className="size-4" /></Link>
    </article>
  );
}
