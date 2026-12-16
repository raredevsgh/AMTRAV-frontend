import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "How the concept is being developed",
  description: "Learn about the AMORTRAV travel ecosystem concept and its development status.",
  alternates: { canonical: "/how-it-works" },
};

const stages = [
  ["01", "Design", "Developing luggage and travel technology concepts around confidence, comfort and discovery."],
  ["02", "Engineering", "Exploring connected capabilities. No app, tracking or security feature is currently available."],
  ["03", "Validation", "Product specifications, safety, compatibility, certifications and commercial readiness require verification before launch."],
];

export default function HowItWorksPage() {
  return <article className="overflow-hidden rounded-3xl bg-white shadow-card xl:rounded-[32px]"><header className="max-w-4xl space-y-4 px-6 py-10 sm:px-10 sm:py-14 xl:px-14"><span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">AMORTRAV · In development</span><h1 className="text-display-m font-bold tracking-tight text-navy sm:text-h1">A travel ecosystem, taking shape.</h1><p className="max-w-3xl text-body-m leading-relaxed text-mid sm:text-body">AMORTRAV is developing a luggage and connected travel ecosystem. These are the stages of the work, not instructions for using a product that is already on sale.</p></header><section className="grid gap-4 border-t border-divider px-6 py-8 sm:px-10 xl:grid-cols-3 xl:px-14 xl:py-12">{stages.map(([number, title, description]) => <div key={number} className="rounded-2xl border border-divider bg-surface/40 p-5 sm:p-6"><span className="font-mono text-small font-semibold text-brand">{number}</span><h2 className="mt-4 text-h3-m font-bold text-navy">{title}</h2><p className="mt-2 text-small leading-relaxed text-mid">{description}</p></div>)}</section><footer className="flex flex-wrap items-center gap-5 border-t border-divider px-6 py-6 sm:px-10 xl:px-14"><Link href="/shop" className="inline-flex items-center gap-2 rounded-full bg-navy px-5 py-3 text-caption font-semibold text-white hover:bg-navy-deep">Explore concept collections<ArrowRight aria-hidden="true" className="size-4" /></Link><Link href="/about" className="text-caption font-semibold text-navy underline underline-offset-4 hover:text-brand">About AMORTRAV</Link></footer></article>;
}
