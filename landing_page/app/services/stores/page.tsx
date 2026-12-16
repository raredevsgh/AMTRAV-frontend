import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "Retail locations",
  description: "Updates about planned AMORTRAV retail locations.",
  alternates: { canonical: "/services/stores" },
};

export default function StoresPage() {
  return (
    <article className="mx-auto flex w-full max-w-6xl flex-col gap-8 rounded-3xl bg-white px-6 py-8 shadow-card sm:px-10 sm:py-12 xl:rounded-[32px] xl:px-14 xl:py-14">
      <div className="flex flex-wrap items-center gap-2 text-caption text-mid"><Link href="/" className="hover:text-navy">Home</Link><span>/</span><Link href="/services" className="hover:text-navy">Services</Link><span>/</span><span className="font-semibold text-navy">Retail locations</span></div>
      <header className="max-w-3xl space-y-3"><span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">AMORTRAV · London design destination</span><h1 className="text-display-m font-bold tracking-tight text-navy sm:text-h1">Retail locations are being planned.</h1><p className="text-body-m leading-relaxed text-mid sm:text-body">We have not confirmed any AMORTRAV boutiques or service centres as open. London is a brand design destination, not a confirmed shop, office or service centre. Addresses, opening hours, phone numbers, appointments and repair services will appear here only after they are verified.</p></header>
      <section className="flex flex-col gap-4 rounded-2xl border border-divider bg-surface/60 p-6 sm:flex-row sm:items-start sm:p-8"><div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand"><MapPin className="size-5" /></div><div><h2 className="text-h3-m font-bold text-navy">London and other markets</h2><p className="mt-2 max-w-2xl text-small leading-relaxed text-mid">London is an intended brand destination, not a confirmed shop or registered office. We will share locations and market availability when operational plans are approved.</p></div></section>
      <Link href="/" className="inline-flex w-fit items-center gap-2 text-caption font-semibold text-navy underline underline-offset-4 hover:text-brand">Back to AMORTRAV<ArrowRight className="size-4" /></Link>
    </article>
  );
}
