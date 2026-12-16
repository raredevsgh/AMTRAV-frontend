import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Careers",
  description: "Careers and future opportunities at AMORTRAV.",
  alternates: { canonical: "/careers" },
};

export default function CareersPage() {
  return (
    <article className="flex w-full flex-col gap-8 rounded-3xl bg-white px-6 py-8 shadow-card sm:px-10 sm:py-12 xl:rounded-[32px] xl:px-14 xl:py-14">
      <Link href="/" className="inline-flex w-fit items-center gap-2 rounded-full border border-divider bg-surface px-4 py-1.5 text-caption font-semibold text-navy hover:bg-blue-pale hover:text-brand"><ArrowLeft className="size-4" />Back to Home</Link>
      <header className="max-w-3xl space-y-3"><span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">Careers</span><h1 className="text-display-m font-bold tracking-tight text-navy sm:text-h1">Help shape a more confident journey.</h1><p className="text-body-m leading-relaxed text-mid sm:text-body">AMORTRAV is developing its travel technology and product ecosystem. There are no confirmed vacancies published at this time.</p></header>
      <section className="rounded-2xl border border-divider bg-surface/60 p-6 sm:p-8"><h2 className="text-h3-m font-bold text-navy">Future opportunities</h2><p className="mt-2 max-w-2xl text-small leading-relaxed text-mid">We will list roles here when they are approved, with verified locations, employment terms and a working application process. No office locations or open positions are being represented by this page.</p></section>
      <Link href="/about" className="inline-flex w-fit items-center gap-2 text-caption font-semibold text-navy underline underline-offset-4 hover:text-brand">Learn about our work<ArrowRight className="size-4" /></Link>
    </article>
  );
}
