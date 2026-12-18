import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "News and journal",
  description: "Updates on AMORTRAV's product development and launch.",
  alternates: { canonical: "/news" },
};

export default function NewsPage() {
  return (
    <article className="flex w-full flex-col gap-10 rounded-3xl bg-white px-6 py-8 shadow-card sm:px-10 sm:py-12 xl:rounded-[32px] xl:px-14 xl:py-14">
      <Link href="/" className="inline-flex w-fit items-center gap-2 rounded-full border border-divider bg-surface px-4 py-1.5 text-caption font-semibold text-navy hover:bg-blue-pale hover:text-brand"><ArrowLeft className="size-4" />Back to Home</Link>
      <header className="max-w-3xl space-y-3"><span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">Company journal</span><h1 className="text-display-m font-bold tracking-tight text-navy sm:text-h1">A considered journey takes time.</h1><p className="text-body-m leading-relaxed text-mid sm:text-body">AMORTRAV is developing its product and connected travel experience. We will publish dated updates when milestones, product specifications and availability can be verified.</p></header>
      <section className="max-w-4xl rounded-2xl border border-divider bg-surface/60 p-6 sm:p-8"><p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-brand">In development</p><h2 className="mt-2 text-h3-m font-bold text-navy">From an idea to a travel ecosystem</h2><p className="mt-3 text-small leading-relaxed text-mid">The work spans software development, hardware engineering, product design, prototyping, testing and manufacturing collaboration. No certification, retail opening or product launch date is being announced here.</p></section>
      <Link href="/about" className="inline-flex w-fit items-center gap-2 text-caption font-semibold text-navy underline underline-offset-4 hover:text-brand">Read our story<ArrowRight className="size-4" /></Link>
    </article>
  );
}
