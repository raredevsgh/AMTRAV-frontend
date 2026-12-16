import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const planned = [
  ["Location and journey information", "Exploratory direction only. Availability, accuracy, connectivity and supported markets are not confirmed."],
  ["Security and notifications", "Possible future capabilities remain under development and are not presented as live product features."],
  ["Weight and impact information", "These ideas require product engineering and validation before any performance claims can be made."],
  ["App and family features", "An app, multi-bag experience and family tools are concepts; no app is currently available."],
];

export default function FeaturesContent() {
  return (
    <article className="overflow-hidden rounded-3xl bg-white shadow-card xl:rounded-[32px]">
      <header className="grid items-center gap-8 px-6 py-10 sm:px-10 sm:py-14 xl:grid-cols-[1fr_0.8fr] xl:px-14">
        <div className="max-w-2xl space-y-4"><span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">AMORTRAV TRACE™ · In development</span><h1 className="text-display-m font-bold tracking-tight text-navy sm:text-h1">A more connected way to travel.</h1><p className="text-body-m leading-relaxed text-mid sm:text-body">AMORTRAV TRACE™ is being developed as part of a wider travel ecosystem. The ideas below describe areas of exploration, not features available today.</p><Link href="/about" className="inline-flex items-center gap-2 pt-2 text-caption font-semibold text-navy underline underline-offset-4 hover:text-brand">Read about the vision<ArrowRight aria-hidden="true" className="size-4" /></Link></div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-surface"><Image src="/img/page-header-media.png" alt="AMORTRAV luggage concept" fill sizes="(min-width: 1280px) 40vw, 100vw" className="object-cover" /></div>
      </header>
      <section className="border-t border-divider px-6 py-8 sm:px-10 xl:px-14 xl:py-12"><h2 className="text-h2-m font-bold text-navy sm:text-h2">Areas being explored</h2><ul className="mt-6 grid gap-4 sm:grid-cols-2">{planned.map(([title, text]) => <li key={title} className="rounded-2xl border border-divider bg-surface/40 p-5"><span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-brand">Planned concept</span><h3 className="mt-2 font-semibold text-navy">{title}</h3><p className="mt-2 text-small leading-relaxed text-mid">{text}</p></li>)}</ul><p className="mt-6 text-caption leading-relaxed text-mid">No launch date, compatibility, certification, warranty or service coverage is confirmed. Final product details will be published after validation.</p></section>
    </article>
  );
}
