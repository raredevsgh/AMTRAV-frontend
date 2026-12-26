"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import StoryFilmPlayer from "./StoryFilmPlayer";
import { useI18n } from "@/lib/i18n/context";

const CORE_VALUES = [
  {
    index: "01",
    title: "Innovation with Purpose",
    body: "We innovate not simply because technology allows us to, but because travellers deserve better solutions.",
  },
  {
    index: "02",
    title: "Uncompromising Quality",
    body: "From material selection to technological integration, quality remains central to our product development philosophy.",
  },
  {
    index: "03",
    title: "Security and Trust",
    body: "We recognise the importance of protecting personal belongings, information and privacy. Trust must be earned through responsible innovation.",
  },
  { index: "04", title: "Customer-Centred Excellence", body: "Every decision begins with understanding the needs, expectations and challenges of the people who travel with us." },
  { index: "05", title: "Distinctive Craftsmanship", body: "We believe intelligent technology should complement elegance, sophistication and timeless design." },
  { index: "06", title: "Integrity and Accountability", body: "We are committed to conducting our business with transparency, responsibility and respect across every market in which we operate." },
  { index: "07", title: "Continuous Evolution", body: "The world never stops moving, and neither should innovation. We remain committed to learning, improving and challenging conventional boundaries." },
];

const DEVELOPING_CAPABILITIES = [
  "Intelligent luggage tracking and location monitoring.",
  "Advanced security and anti-theft protection.",
  "Integrated digital weight measurement.",
  "Impact and luggage mishandling detection.",
  "Intelligent journey logging.",
  "Real-time notifications and travel insights.",
  "Seamless mobile application connectivity.",
  "Family and multi-luggage management.",
];

export default function AboutContent() {
  const { tr } = useI18n();

  return (
    <article className="flex w-full flex-col gap-10 rounded-3xl bg-white px-6 py-8 shadow-card sm:px-10 sm:py-12 xl:rounded-[32px] xl:px-14 xl:py-14">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-divider pb-5">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-divider bg-surface px-4 py-1.5 text-caption font-semibold text-navy transition-colors hover:bg-blue-pale hover:text-brand"
        >
          <ArrowLeft className="size-4" />
          <span>{tr("Back to Home")}</span>
        </Link>
        <div className="flex items-center gap-2 text-caption text-mid">
          <Link href="/" className="hover:text-navy">{tr("Home")}</Link>
          <span>/</span>
          <span className="font-semibold text-navy">{tr("Our Story")}</span>
        </div>
      </div>

      <header className="max-w-3xl space-y-3">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-mid">
          {tr("ABOUT US")}
        </span>
        <h1 className="text-display-m font-bold tracking-tight text-navy sm:text-h1">
          {tr("Redefining the Way the World Travels.")}
        </h1>
        <p className="text-body-m leading-relaxed text-mid sm:text-body">
          {tr("At AMORTRAV, we believe travel should be an experience of freedom, confidence, comfort and discovery - not uncertainty.")}
        </p>
        <p className="text-body-m leading-relaxed text-mid sm:text-body">{tr("Born from a vision to address the everyday challenges faced by travellers across the world, AMORTRAV is a premium travel technology company bringing together intelligent engineering, sophisticated design, advanced security and modern innovation to redefine the future of travel.")}</p>
        <p className="text-body-m leading-relaxed text-mid sm:text-body">{tr("We are not simply creating luggage. We are building an intelligent travel ecosystem designed around the traveller.")}</p>
      </header>

      <section className="space-y-3">
        <StoryFilmPlayer />
      </section>

      <section className="grid grid-cols-1 gap-6 border-t border-divider pt-10 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-4">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-mid">
            {tr("AMORTRAV")}
          </span>
          <h2 className="mt-2 text-h3-m font-bold text-navy sm:text-h3">
            {tr("Our Story")}
          </h2>
        </div>
        <div className="space-y-4 text-body-m leading-relaxed text-mid sm:text-body md:col-span-8">
          <p>
            {tr("Every journey tells a story. However, behind millions of journeys are recurring challenges - lost luggage, theft, unexpected baggage charges, mishandling, security concerns and the uncertainty of knowing whether our belongings are safe.")}
          </p>
          <p>
            {tr("AMORTRAV was co-founded by twin brothers with a shared determination to challenge these realities and transform the conventional travel experience.")}
          </p>
          <p>{tr("What began as an ambition to solve real-world problems within the aviation and travel industries has evolved into a vision to create a globally recognised brand where technology, luxury, functionality and security coexist without compromise.")}</p>
          <p>{tr("We believe that travellers deserve more than a container for their belongings. They deserve an intelligent companion that provides reassurance, convenience and confidence throughout their journey.")}</p>
        </div>
      </section>

      <section className="grid gap-5 border-t border-divider pt-10 md:grid-cols-2">
        <div className="rounded-3xl bg-blue-pale/45 p-6 sm:p-8">
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">{tr("Our Mission")}</h2>
          <p className="mt-3 text-small leading-relaxed text-mid">{tr("To transform the global travel experience through intelligent, secure, innovative and beautifully engineered travel solutions that address real-world challenges and empower people to travel with greater confidence.")}</p>
        </div>
        <div className="rounded-3xl bg-navy p-6 text-white sm:p-8">
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-blue-pale">{tr("Our Vision")}</h2>
          <p className="mt-3 text-small leading-relaxed text-blue-pale">{tr("To become a globally recognised leader in intelligent travel technology, establishing a new standard for luggage innovation, travel security, premium craftsmanship and connected travel experiences.")}</p>
          <p className="mt-3 text-small leading-relaxed text-blue-pale">{tr("We envision a future where technology accompanies every journey, security becomes intuitive and travellers remain connected to what matters most, wherever life takes them.")}</p>
        </div>
      </section>

      <section className="grid gap-8 border-t border-divider pt-10 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-4">
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">{tr("Beyond Conventional Luggage")}</h2>
          <p className="mt-3 text-small leading-relaxed text-mid">{tr("At the heart of AMORTRAV is our commitment to meaningful innovation. Our approach combines premium materials, distinctive craftsmanship and intelligent technology to develop products that respond to the evolving needs of modern travellers.")}</p>
          <p className="mt-3 text-small leading-relaxed text-mid">{tr("Through our developing technology ecosystem, we aim to introduce capabilities such as:")}</p>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2 md:col-span-8">
          {DEVELOPING_CAPABILITIES.map((capability) => (
            <li key={capability} className="rounded-2xl border border-divider bg-surface px-4 py-3 text-small font-medium text-navy">{tr(capability)}</li>
          ))}
        </ul>
      </section>

      <section className="rounded-3xl bg-navy px-6 py-8 text-white sm:px-8">
        <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-sky">{tr("Powered by AMORTRAV TRACE™")}</h2>
        <p className="mt-3 max-w-3xl text-small leading-relaxed text-blue-pale">{tr("AMORTRAV TRACE™ represents our vision for the next generation of connected travel security.")}</p>
        <p className="mt-3 max-w-3xl text-small leading-relaxed text-blue-pale">{tr("Designed as an intelligent technology platform extending beyond conventional luggage, AMORTRAV TRACE™ aims to provide travellers with greater visibility, awareness and control over their personal belongings.")}</p>
        <p className="mt-3 max-w-3xl text-small leading-relaxed text-blue-pale">{tr("From location intelligence and movement detection to advanced security alerts and connected product management, our ambition is to make uncertainty an increasingly unnecessary part of travelling.")}</p>
        <p className="mt-3 text-small leading-relaxed text-blue-pale">{tr("Because knowing where your belongings are should never be a luxury.")}</p>
      </section>

      <section className="border-t border-divider pt-10">
        <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">{tr("Our Core Values")}</h2>
        <div className="mt-5 grid grid-cols-1 gap-8 md:grid-cols-3">
        {CORE_VALUES.map((pillar) => (
          <div key={pillar.index} className="space-y-2.5">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
              {pillar.index}
            </span>
            <h3 className="text-h3-m font-bold text-navy">{tr(pillar.title)}</h3>
            <p className="text-small leading-relaxed text-mid">{tr(pillar.body)}</p>
          </div>
        ))}
        </div>
      </section>

      <section className="grid gap-5 border-t border-divider pt-10 md:grid-cols-3">
        <div className="rounded-3xl bg-blue-pale/45 p-6">
          <h2 className="text-h3-m font-bold text-navy">{tr("Designed for Every Journey")}</h2>
          <p className="mt-3 text-small leading-relaxed text-mid">{tr("From the ambitious business professional to the adventurous explorer, from families creating unforgettable memories to individuals discovering new destinations, AMORTRAV is being developed for a world in motion.")}</p>
          <p className="mt-3 text-small leading-relaxed text-mid">{tr("Our ambition is to create an inclusive range of premium travel products that accommodates different lifestyles, destinations and travel requirements without compromising intelligence, quality or identity.")}</p>
        </div>
        <div className="rounded-3xl bg-blue-pale/45 p-6">
          <h2 className="text-h3-m font-bold text-navy">{tr("A Global Ambition")}</h2>
          <p className="mt-3 text-small leading-relaxed text-mid">{tr("AMORTRAV INC. is built with an international vision.")}</p>
          <p className="mt-3 text-small leading-relaxed text-mid">{tr("Our ambition extends across continents, cultures and communities, bringing intelligent travel solutions to customers around the world.")}</p>
          <p className="mt-3 text-small leading-relaxed text-mid">{tr("Through strategic partnerships, advanced product development, responsible manufacturing and customer-focused distribution, we aim to establish a lasting global presence and contribute meaningfully to the evolution of the travel industry.")}</p>
        </div>
        <div className="rounded-3xl bg-blue-pale/45 p-6">
          <h2 className="text-h3-m font-bold text-navy">{tr("Our Commitment to the Future")}</h2>
          <p className="mt-3 text-small leading-relaxed text-mid">{tr("We understand that building the future of travel requires more than ambition. It requires research, collaboration, responsible engineering, rigorous testing and an unwavering commitment to excellence.")}</p>
          <p className="mt-3 text-small leading-relaxed text-mid">{tr("As we develop our products and technology, we remain focused on creating lasting value rather than following temporary trends.")}</p>
          <p className="mt-3 text-small leading-relaxed text-mid">{tr("AMORTRAV is more than a brand. It is a commitment to progress, a belief in better journeys and a determination to change what travellers can expect from their belongings.")}</p>
          <p className="mt-3 text-small leading-relaxed text-mid">{tr("We are building for today, innovating for tomorrow and reimagining the possibilities of travel for generations to come.")}</p>
        </div>
      </section>

      <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-divider pt-8">
        <span className="text-small text-mid">
          {tr("Beyond Luggage. Beyond Boundaries. The Future of Intelligent Travel.")}
        </span>
        <div className="flex flex-wrap items-center gap-4">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-2.5 text-caption font-semibold text-white transition-colors hover:bg-navy-deep"
          >
            <span>{tr("Explore Collections")}</span>
            <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </footer>
    </article>
  );
}
