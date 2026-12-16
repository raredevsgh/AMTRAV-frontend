import Link from "next/link";
import { ArrowRight } from "lucide-react";

const areas = [
  ["Luggage integration", "The product and technical scope for integrating with other brands has not been confirmed."],
  ["Connected travel", "AMORTRAV TRACE™ is in development. Location, security and travel record capabilities remain exploratory."],
  ["Partnerships", "No partnership programme, commercial terms or integration commitments are currently available."],
];

export default function ForBrandsContent() {
  return <article className="overflow-hidden rounded-3xl bg-white shadow-card xl:rounded-[32px]"><header className="max-w-4xl space-y-4 px-6 py-10 sm:px-10 sm:py-14 xl:px-14"><span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">For brands · In development</span><h1 className="text-display-m font-bold tracking-tight text-navy sm:text-h1">Exploring a more connected journey.</h1><p className="max-w-3xl text-body-m leading-relaxed text-mid sm:text-body">AMORTRAV is exploring a travel ecosystem that may extend beyond its own luggage concepts. Capabilities, integration and partnership availability have not been confirmed.</p></header><section className="grid gap-4 border-t border-divider px-6 py-8 sm:px-10 xl:grid-cols-3 xl:px-14 xl:py-12">{areas.map(([title, description]) => <div key={title} className="rounded-2xl border border-divider bg-surface/40 p-5 sm:p-6"><span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-brand">Under exploration</span><h2 className="mt-3 text-h3-m font-bold text-navy">{title}</h2><p className="mt-2 text-small leading-relaxed text-mid">{description}</p></div>)}</section><footer className="border-t border-divider px-6 py-6 text-caption text-mid sm:px-10 xl:px-14">We will publish verified partnership information when the programme and contact channels are approved. <Link className="ml-1 inline-flex items-center gap-1 font-semibold text-navy underline underline-offset-4 hover:text-brand" href="/about">About AMORTRAV<ArrowRight aria-hidden="true" className="size-3.5" /></Link></footer></article>;
}
