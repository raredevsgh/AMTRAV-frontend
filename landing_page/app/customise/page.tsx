import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Luggage design concepts",
  description: "Explore AMORTRAV luggage concepts. Materials, finishes and customisation options are not yet confirmed.",
  alternates: { canonical: "/customise" },
};

export default function CustomisePage() {
  return <article className="flex flex-col gap-6 rounded-3xl bg-white p-6 shadow-card sm:p-10 xl:rounded-[32px] xl:p-14"><header className="max-w-3xl space-y-3"><span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">AMORTRAV · Design exploration</span><h1 className="text-display-m font-bold tracking-tight text-navy sm:text-h1">Personalisation is being explored.</h1><p className="text-body-m leading-relaxed text-mid sm:text-body">The custom studio is not accepting configurations or reservations. Final materials, finishes, options and prices have not been confirmed.</p></header><Link href="/shop" className="inline-flex w-fit items-center gap-2 rounded-full bg-navy px-5 py-3 text-caption font-semibold text-white hover:bg-navy-deep">Browse concept collections<ArrowRight aria-hidden="true" className="size-4" /></Link></article>;
}
