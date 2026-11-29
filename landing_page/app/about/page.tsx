import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import StoryFilmPlayer from "./StoryFilmPlayer";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Discover the story of AMORTRAV: Nordic clarity meets aerospace shell engineering and silent TRACE telemetry.",
  alternates: { canonical: "/about" },
};

const PILLARS = [
  {
    index: "01",
    title: "Aerospace Shells Built for Decades",
    body: "Whether forged from grooved 6063-T5 aluminium-magnesium alloy or high-impact virgin polycarbonate, every AMORTRAV silhouette is engineered against decades of long-haul transit.",
  },
  {
    index: "02",
    title: "Silent TRACE Smart Core",
    body: "Technology inside a suitcase should never demand attention. Integrated GNSS, cellular, weight, and impact telemetry pair with one QR scan and suspend automatically in flight-safe mode.",
  },
  {
    index: "03",
    title: "One Account, Complete Proof",
    body: "Receipts, serial certificates, impact timestamps, and repair records remain inside your private digital luggage passport—delivering clarity the moment baggage leaves your hand.",
  },
];

export default function AboutPage() {
  return (
    <article className="flex w-full flex-col gap-10 rounded-3xl bg-white px-6 py-8 shadow-card sm:px-10 sm:py-12 xl:rounded-[32px] xl:px-14 xl:py-14">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-divider pb-5">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-divider bg-surface px-4 py-1.5 text-caption font-semibold text-navy transition-colors hover:bg-blue-pale hover:text-brand"
        >
          <ArrowLeft className="size-4" />
          <span>Back to Home</span>
        </Link>
        <div className="flex items-center gap-2 text-caption text-mid">
          <Link href="/" className="hover:text-navy">Home</Link>
          <span>/</span>
          <span className="font-semibold text-navy">Our Story</span>
        </div>
      </div>

      {/* Minimalist Editorial Header */}
      <header className="max-w-3xl space-y-3">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-mid">
          House of AMORTRAV · Oslo &amp; Cologne
        </span>
        <h1 className="text-display-m font-bold tracking-tight text-navy sm:text-h1">
          Control engineered into every departure.
        </h1>
        <p className="text-body-m leading-relaxed text-mid sm:text-body">
          Founded between Oslo and Cologne, AMORTRAV builds precision luggage bridging heirloom German shell craftsmanship with verifiable travel telemetry.
        </p>
      </header>

      {/* Inline Company Story Film Player */}
      <section className="space-y-3">
        <StoryFilmPlayer />
        <div className="flex flex-wrap items-center justify-between gap-2 text-caption-m font-mono text-mid">
          <span>AMORTRAV Concept &amp; Origin Film</span>
          <span>Oslo · Cologne Engineering Ateliers</span>
        </div>
      </section>

      {/* Editorial Narrative Row */}
      <section className="grid grid-cols-1 gap-6 border-t border-divider pt-10 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-4">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-mid">
            The Founding Question
          </span>
          <h2 className="mt-2 text-h3-m font-bold text-navy sm:text-h3">
            Why surrender belongings to blind luck?
          </h2>
        </div>
        <div className="space-y-4 text-body-m leading-relaxed text-mid sm:text-body md:col-span-8">
          <p>
            AMORTRAV began after repeated long-haul connections left us standing beside silent baggage carousels with nothing more than a paper claim stub.
          </p>
          <p>
            We set out to craft a case whose mechanical frame could stand beside the finest German ateliers—while embedding flight-safe telemetry, self-weighing precision, and permanent digital proof of custody inside the frame.
          </p>
        </div>
      </section>

      {/* Clean Hairline Pillars */}
      <section className="grid grid-cols-1 gap-8 border-t border-divider pt-10 md:grid-cols-3">
        {PILLARS.map((pillar) => (
          <div key={pillar.index} className="space-y-2.5">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
              {pillar.index}
            </span>
            <h3 className="text-h3-m font-bold text-navy">{pillar.title}</h3>
            <p className="text-small leading-relaxed text-mid">{pillar.body}</p>
          </div>
        ))}
      </section>

      {/* Minimal Action Row */}
      <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-divider pt-8">
        <span className="text-small text-mid">
          Explore our global flagship ateliers in Oslo, London, Paris, Berlin, New York, and Tokyo.
        </span>
        <div className="flex flex-wrap items-center gap-4">
          <Link
            href="/sustainability"
            className="text-caption font-semibold text-navy underline underline-offset-4 hover:text-brand"
          >
            Sustainability Commitment
          </Link>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-2.5 text-caption font-semibold text-white transition-colors hover:bg-navy-deep"
          >
            <span>Explore Collections</span>
            <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </footer>
    </article>
  );
}
