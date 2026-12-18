"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, Plane } from "lucide-react";
import FaqList from "../_components/FaqList";
import { AppleAppStoreBadge, GooglePlayBadge } from "../_components/AppStoreBadges";
import { useI18n } from "@/lib/i18n";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "I lost the claim card. Now what?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Contact the brand you bought from. They can issue a fresh claim code for your serial from their console.",
      },
    },
    {
      "@type": "Question",
      name: "Can I pair one bag to two phones?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "One owner per bag. Sign in with the same Google account on both phones and you're set.",
      },
    },
    {
      "@type": "Question",
      name: "I bought it secondhand.",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The previous owner needs to release it first. Transfers inside the app are coming soon.",
      },
    },
    {
      "@type": "Question",
      name: "Does it work without the app?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It's still a great bag. The app just adds pairing, docs and alerts.",
      },
    },
  ],
};

const FAQ = [
  {
    question: "I lost the claim card. Now what?",
    answer: "The proposed ownership flow includes a way to recover access. The final support process will be published when the app is ready.",
  },
  {
    question: "Can I pair one bag to two phones?",
    answer: "The design is for one owner to access their bag from their account. Supported sign-in methods and devices are still being finalised.",
  },
  {
    question: "I bought it secondhand.",
    answer: "A transfer flow is planned. The steps and availability have not yet been confirmed.",
  },
  {
    question: "Does it work without the app?",
    answer: "The luggage design stands on its own. Connected features shown on this page are under development.",
  },
] as const;

function HowItWorksHero() {
  const { tr } = useI18n();
  return (
    <section className="relative overflow-clip rounded-3xl bg-white border border-divider p-6 sm:p-10 xl:p-14 shadow-xs">
      <div className="grid grid-cols-1 items-center gap-8 xl:grid-cols-2 xl:gap-14">
        {/* Left Column: Breadcrumb, Copy & Actions */}
        <div className="flex flex-col items-start gap-4 sm:gap-6">
          <nav aria-label={tr("Breadcrumb")} className="flex items-center gap-2 text-caption text-mid">
            <Link href="/" className="hover:text-brand transition-colors">
              {tr("Home")}
            </Link>
            <span className="text-line" aria-hidden>
              /
            </span>
            <span className="text-navy font-semibold" aria-current="page">
              {tr("How it works")}
            </span>
          </nav>

          <h1 className="text-3xl font-bold tracking-tight text-[#0B1B3D] sm:text-5xl xl:text-[54px] xl:leading-[1.08]">
            {tr("Box to boarding in three simple steps.")}
          </h1>

          <p className="max-w-lg text-base font-normal leading-relaxed text-[#4A5266] sm:text-lg">
            {tr("Explore the proposed journey from unboxing to pairing and travel. The app and connected features shown here are design previews, with final availability to be confirmed.")}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2 w-full sm:w-auto">
            {/* Authentic App Store & Play Store Badges */}
            <AppleAppStoreBadge variant="dark" size="md" />
            <GooglePlayBadge variant="dark" size="md" />

            {/* Secondary Action Link */}
            <a
              href="#steps"
              className="inline-flex h-12 items-center gap-2 rounded-xl border border-divider bg-white px-5 text-[14px] font-bold text-navy shadow-xs hover:bg-surface hover:text-[#0047AD] active:scale-95 transition-all group"
            >
              <span>{tr("See the steps")}</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-y-0.5"
              >
                <path d="M12 5v14M6 13l6 6 6-6" />
              </svg>
            </a>
          </div>
        </div>

        {/* Right Column: Visual Mockup with Precision Box Sizing & Proportions */}
        <div className="relative mx-auto w-full flex items-center justify-center">
          <div
            role="img"
            aria-label={tr("An Amortrav claim card next to a phone showing the Pair Luggage screen")}
            className="relative mx-auto aspect-[540/460] w-full max-w-[420px] sm:max-w-[480px] xl:max-w-[500px]"
          >
            {/* Subtle Ambient Flight Path SVG */}
            <svg viewBox="0 0 540 460" aria-hidden="true" className="absolute inset-0 size-full overflow-hidden pointer-events-none opacity-70">
              <path
                d="M-20 330 C 90 280, 170 130, 300 82 S 500 20, 560 -6"
                fill="none"
                stroke="#B3C8EE"
                strokeWidth="2"
                strokeDasharray="2 9"
                strokeLinecap="round"
              />
              <g>
                <path
                  d="M12 0 C12 -1.5 10.5 -2 9 -2 L3 -2 L-4 -10 L-7 -10 L-3 -2 L-8 -2 L-10 -5 L-12 -5 L-11 0 L-12 5 L-10 5 L-8 2 L-3 2 L-7 10 L-4 10 L3 2 L9 2 C10.5 2 12 1.5 12 0 Z"
                  fill="#0B1B3D"
                />
                <animateMotion
                  dur="8s"
                  repeatCount="indefinite"
                  rotate="auto"
                  path="M-20 330 C 90 280, 170 130, 300 82 S 500 20, 560 -6"
                />
              </g>
            </svg>

            {/* Precision Phone Frame */}
            <div className="absolute top-0 right-[4%] aspect-[9/18] w-[48%] sm:w-[46%] overflow-hidden rounded-[26px] sm:rounded-[34px] border-[5px] sm:border-[6px] border-[#0B1B3D] bg-[#F6F7F9] shadow-[0_30px_60px_-36px_rgba(11,27,61,0.45)] flex flex-col justify-between p-3 sm:p-4 pt-2 sm:pt-2.5 z-0">
              {/* Speaker Slit */}
              <div className="mx-auto h-1 w-12 rounded-full bg-[#0B1B3D]/30" />

              {/* Screen UI Matching Photo */}
              <div className="flex flex-1 flex-col justify-between pt-1">
                {/* Header */}
                <div className="flex items-center justify-between border-b border-[#E8ECF2] pb-1.5">
                  <span className="text-[11px] sm:text-xs font-bold tracking-tight text-[#0B1B3D]">
                    {tr("Pair Luggage")}
                  </span>
                  <span className="max-w-[46%] rounded-full bg-[#2A4BD7]/10 px-2 py-0.5 text-center text-[8px] sm:text-[9.5px] font-bold leading-tight text-[#2A4BD7] whitespace-normal [overflow-wrap:anywhere]">
                    {tr("Step 2 of 3")}
                  </span>
                </div>

                {/* Form Fields */}
                <div className="flex flex-col gap-2 my-auto">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[8.5px] sm:text-[9.5px] font-mono font-bold tracking-wider text-[#4A5266] uppercase">
                      {tr("Case Serial Number")}
                    </span>
                    <div className="rounded-lg border border-[#DCE1EA] bg-white px-2.5 py-1.5 font-mono text-[10px] sm:text-[11px] font-bold [overflow-wrap:anywhere] text-[#0B1B3D]">
                      AMT-C055-80F3A1
                    </div>
                  </div>

                  <div className="flex flex-col gap-0.5">
                    <span className="text-[8.5px] sm:text-[9.5px] font-mono font-bold tracking-wider text-[#4A5266] uppercase">
                      {tr("Encrypted Claim Code")}
                    </span>
                    <div className="rounded-lg border border-[#0B1B3D] bg-white px-2.5 py-1.5 font-mono text-[10px] sm:text-[11px] font-bold tracking-widest text-[#0B1B3D]">
                      7KQ2-••••••••
                    </div>
                  </div>

                  {/* Cryptographic Verification Badge */}
                  <div className="flex items-center gap-1 text-[8px] sm:text-[9px] font-medium text-[#2A4BD7]">
                    <svg className="size-2.5 shrink-0" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 1a4.5 4.5 0 00-4.5 4.5V9H5a2 2 0 00-2 2v6a2 2 0 002 2h10a2 2 0 002-2v-6a2 2 0 00-2-2h-.5V5.5A4.5 4.5 0 0010 1zm3 8V5.5a3 3 0 10-6 0V9h6z" clipRule="evenodd" />
                    </svg>
                    <span className="[overflow-wrap:anywhere] uppercase font-mono font-semibold text-[8px]">
                      {tr("Cryptographically verified")}
                    </span>
                  </div>
                </div>

                {/* Action Button */}
                <button
                  type="button"
                  className="w-full rounded-lg bg-[#0B1B3D] px-2 py-2 text-center text-[10px] sm:text-[11px] font-bold leading-tight whitespace-normal [overflow-wrap:anywhere] text-white shadow-xs hover:bg-[#0047AD] transition-colors"
                >
                  {tr("Add to My Account")}
                </button>
              </div>

              {/* Home Indicator */}
              <div className="mt-1 mx-auto h-1 w-10 sm:w-12 rounded-full bg-[#0B1B3D]/30" />
            </div>

            {/* 3D Floating Metal Claim Card */}
            <div className="animate-float absolute bottom-[2%] left-0 flex aspect-[1.586] w-[52%] sm:w-[50%] -rotate-6 flex-col justify-between rounded-xl sm:rounded-2xl bg-gradient-to-br from-[#0B1B3D] via-[#102754] to-[#061229] p-3 sm:p-4 text-white shadow-[0_25px_50px_-15px_rgba(11,27,61,0.65)] border border-white/20 z-10 backdrop-blur-md">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <Image
                    src="/img/cta-mark.png"
                    alt="AMORTRAV"
                    width={20}
                    height={18}
                    className="h-3.5 sm:h-4 w-auto object-contain brightness-0 invert"
                  />
                  <span className="font-mono text-[8.5px] sm:text-[9.5px] font-bold tracking-wider text-white uppercase">
                    AMORTRAV
                  </span>
                </div>
                <span className="text-[8px] sm:text-[9px] font-mono font-medium text-[#A9B6D3] uppercase tracking-wider">
                  {tr("Claim Card")}
                </span>
              </div>

              <div className="flex flex-col gap-0.5">
                <span className="text-[7.5px] sm:text-[8.5px] font-mono text-[#A9B6D3] uppercase tracking-wider">
                  {tr("Unique Serial")}
                </span>
                <span className="font-mono text-[10px] sm:text-xs font-bold tracking-wider text-white">
                  AMT-C055-80F3A1
                </span>
                <div className="mt-1 h-3 sm:h-3.5 rounded bg-[repeating-linear-gradient(135deg,#2B4479_0_6px,#1A2F60_6px_12px)] shadow-inner border border-white/10" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Half-phone mockup emerging from the bottom edge.
function HalfPhoneMockup({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative flex h-[280px] sm:h-[310px] w-[260px] sm:w-[285px] max-w-[85vw] shrink-0 flex-col overflow-hidden rounded-t-[34px] sm:rounded-t-[40px] border-[5px] border-b-0 border-[#0B1B3D] bg-white p-4 pt-2.5 sm:p-5 sm:pt-3 shadow-[0_-16px_40px_-16px_rgba(11,27,61,0.22)] ${className}`}
    >
      {/* Sleek speaker slit */}
      <div className="mx-auto mb-3 sm:mb-4 h-1 sm:h-1.5 w-12 sm:w-14 rounded-full bg-[#0B1B3D]/20" />

      {/* Screen Content */}
      <div className="flex flex-1 flex-col">{children}</div>
    </div>
  );
}

function Steps() {
  const [flightSafe, setFlightSafe] = useState(true);
  const { tr } = useI18n();

  return (
    <section id="steps" className="scroll-mt-24 flex flex-col gap-8 pt-8 pb-16 xl:gap-10 xl:py-20 border-t border-divider">
      <div className="flex flex-col gap-3">
        <span className="flex items-center gap-3 text-xs font-semibold tracking-wider text-[#2A4BD7] uppercase">
          <span aria-hidden="true" className="h-[2px] w-6 bg-[#2A4BD7]" />
          {tr("The steps")}
        </span>
        <h2 className="text-3xl font-semibold tracking-tight text-[#0B1B3D] sm:text-4xl xl:text-[42px]">
          {tr("From the box to the airport.")}
        </h2>
        <p className="max-w-lg text-base text-[#4A5266]">
          {tr("A preview of the proposed ownership journey. Final app features and certification are pending.")}
        </p>
      </div>

      <div className="flex flex-col gap-8 xl:gap-10">
        {/* Step 1: Unbox */}
        <article className="flex min-h-[380px] flex-col justify-between overflow-hidden rounded-3xl border border-divider bg-white p-6 sm:p-8 xl:min-h-[360px] xl:flex-row xl:items-center xl:gap-16 xl:p-12 shadow-sm transition-all hover:shadow-md">
          <div className="flex flex-col gap-3 xl:max-w-[480px]">
            <span className="font-mono text-xs font-bold tracking-wider text-[#2A4BD7]">01</span>
            <div className="flex items-center gap-3">
              <h3 className="text-2xl font-bold tracking-tight text-[#0B1B3D] sm:text-3xl xl:text-4xl">{tr("Unbox")}</h3>
            </div>
            <p className="text-base leading-relaxed text-[#4A5266] sm:text-lg">
              {tr("The proposed packaging includes a claim card with a serial number and a private setup code. Final packaging is to be confirmed.")}
            </p>
          </div>

          <div className="flex flex-1 items-center justify-center py-6 xl:py-0">
            <div className="animate-float flex h-[150px] w-[230px] sm:h-[164px] sm:w-[260px] -rotate-3 flex-col justify-between rounded-2xl bg-[#0B1B3D] p-4 sm:p-5 text-white shadow-xl border border-white/10">
              <div className="flex items-center justify-between">
                <Image
                  src="/img/cta-mark.png"
                  alt="AMORTRAV"
                  width={28}
                  height={23}
                  className="h-4.5 sm:h-5 w-auto object-contain brightness-0 invert"
                />
                <span className="text-[10px] sm:text-[11px] font-mono font-medium text-[#A9B6D3]">{tr("Claim card")}</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[9px] font-mono text-[#A9B6D3] uppercase">{tr("Serial")}</span>
                <span className="font-mono text-xs sm:text-sm tracking-wide text-white">AMT-C055-00F3A1</span>
                <div className="mt-1.5 sm:mt-2 h-4 sm:h-5 rounded bg-[repeating-linear-gradient(135deg,#2B4479_0_6px,#1A2F60_6px_12px)] shadow-inner" />
              </div>
            </div>
          </div>
        </article>

        {/* Step 2: Pair */}
        <article className="flex min-h-[420px] flex-col justify-between overflow-hidden rounded-3xl border border-divider bg-white p-6 sm:p-8 xl:min-h-[380px] xl:flex-row xl:items-end xl:gap-16 xl:p-12 shadow-sm transition-all hover:shadow-md">
          <div className="flex flex-col gap-3 xl:max-w-[480px] xl:pb-8">
            <span className="font-mono text-xs font-bold tracking-wider text-[#2A4BD7]">02</span>
            <div className="flex items-center gap-3">
              <h3 className="text-2xl font-bold tracking-tight text-[#0B1B3D] sm:text-3xl xl:text-4xl">{tr("Pair")}</h3>
            </div>
            <p className="text-base leading-relaxed text-[#4A5266] sm:text-lg">
              {tr("The app concept lets an owner enter the serial and setup code to link a bag to their account. The final security flow remains in development.")}
            </p>
          </div>

          <div className="flex flex-1 items-end justify-center pt-6 xl:pt-0">
            <HalfPhoneMockup>
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between border-b border-[#E4E7EE] pb-2.5">
                  <span className="text-sm font-bold tracking-tight text-[#0B1B3D]">{tr("Claim a bag")}</span>
                  <span className="rounded-full bg-[#EEF2FB] px-2.5 py-0.5 text-[11px] font-semibold text-[#2A4BD7]">
                    {tr("Pairing")}
                  </span>
                </div>
                <div className="flex flex-col gap-1 pt-0.5">
                  <span className="text-[11px] font-medium text-[#5A6377]">{tr("Serial number")}</span>
                  <span className="rounded-xl border border-[#DCE1EA] bg-[#F6F7F9] px-3.5 py-2 font-mono text-xs font-medium text-[#0B1B3D]">
                    AMT-C055-00F3A1
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[11px] font-medium text-[#5A6377]">{tr("Claim code")}</span>
                  <span className="rounded-xl border border-[#DCE1EA] bg-[#F6F7F9] px-3.5 py-2 font-mono text-xs font-medium tracking-wider text-[#0B1B3D]">
                    7KQ2-9XHM-4RTA
                  </span>
                </div>
                <div className="mt-1 flex items-center">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E3F5EA] px-3 py-1.5 text-xs font-semibold text-[#11683B]">
                    <Check className="size-3.5 stroke-[3]" />
                    {tr("Paired to you")}
                  </span>
                </div>
              </div>
            </HalfPhoneMockup>
          </div>
        </article>

        {/* Step 3: Fly */}
        <article className="flex min-h-[420px] flex-col justify-between overflow-hidden rounded-3xl border border-divider bg-white p-6 sm:p-8 xl:min-h-[380px] xl:flex-row xl:items-end xl:gap-16 xl:p-12 shadow-sm transition-all hover:shadow-md">
          <div className="flex flex-col gap-3 xl:max-w-[480px] xl:pb-8">
            <span className="font-mono text-xs font-bold tracking-wider text-[#2A4BD7]">03</span>
            <div className="flex items-center gap-3">
              <h3 className="text-2xl font-bold tracking-tight text-[#0B1B3D] sm:text-3xl xl:text-4xl">{tr("Fly")}</h3>
              <span className="rounded-full bg-blue-pale px-3 py-0.5 text-xs font-semibold text-brand">
                {tr("Flight-Safe")}
              </span>
            </div>
            <p className="text-base leading-relaxed text-[#4A5266] sm:text-lg">
              {tr("Flight-safe mode is a proposed control for connected features. Airline and regulatory compliance require confirmation before launch.")}
            </p>
          </div>

          <div className="flex flex-1 items-end justify-center pt-6 xl:pt-0">
            <HalfPhoneMockup>
              <div className="flex flex-col gap-3.5">
                <div className="flex items-center justify-between border-b border-[#E4E7EE] pb-2.5">
                  <span className="text-sm font-bold tracking-tight text-[#0B1B3D]">Cabin 55</span>
                  <span className={`flex items-center gap-1.5 text-[11px] font-semibold ${flightSafe ? "text-[#11683B]" : "text-mid"}`}>
                    <span className={`size-2 rounded-full ${flightSafe ? "bg-[#11683B] animate-pulse" : "bg-mid/40"}`} />
                    {flightSafe ? tr("Flight-Safe On") : tr("Standby Active")}
                  </span>
                </div>

                {/* Interactive Flight-Safe Toggle Card */}
                <div className="flex flex-col gap-2 rounded-2xl bg-[#0B1B3D] p-4 text-white shadow-md">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-white/10">
                        <Plane className="size-4 text-white" />
                      </span>
                      <span className="text-sm font-bold text-white">{tr("Flight-safe")}</span>
                    </div>

                    {/* Interactive Switch */}
                    <button
                      type="button"
                      role="switch"
                      aria-checked={flightSafe}
                      aria-label={tr("Toggle flight-safe mode")}
                      onClick={() => setFlightSafe(!flightSafe)}
                      className={`relative h-6 w-11 rounded-full p-0.5 transition-colors focus-visible:outline-2 focus-visible:outline-sky ${
                        flightSafe ? "bg-[#4a91f2]" : "bg-white/20"
                      }`}
                    >
                      <span
                        className={`block size-5 rounded-full bg-white shadow-md transition-transform duration-200 ${
                          flightSafe ? "translate-x-5" : "translate-x-0"
                        }`}
                      />
                    </button>
                  </div>
                  <span className="text-[11px] text-[#A9B6D3]">
                    {flightSafe ? tr("Concept preview: flight-safe selected.") : tr("Concept preview: standby selected.")}
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-xl bg-[#F6F7F9] px-3.5 py-2 text-xs text-[#5A6377]">
                  <span>{tr("Status")}</span>
                  <span className="font-semibold text-[#11683B]">{tr("Certification pending")}</span>
                </div>
              </div>
            </HalfPhoneMockup>
          </div>
        </article>
      </div>
    </section>
  );
}

const HOOD_POINTS = [
  {
    title: "One code, one owner",
    text: "A one-time claim code is the proposed way to link a bag to its owner.",
    icon: (
      <>
        <circle cx="8" cy="15" r="4" />
        <path d="M11 12l9-9M16.5 6.5l3 3M14 9l2 2" />
      </>
    ),
  },
  {
    title: "Every change is logged",
    text: "An audit trail is planned for account and ownership changes.",
    icon: (
      <>
        <path d="M9 6h11M9 12h11M9 18h11" />
        <circle cx="4.5" cy="6" r="1" />
        <circle cx="4.5" cy="12" r="1" />
        <circle cx="4.5" cy="18" r="1" />
      </>
    ),
  },
  {
    title: "Files stay private",
    text: "Private document storage is part of the app design; final controls are being reviewed.",
    icon: (
      <>
        <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
        <path d="M14 3v5h5" />
        <rect x="9" y="13" width="6" height="4.5" rx="1" />
        <path d="M10.5 13v-1.2a1.5 1.5 0 0 1 3 0V13" />
      </>
    ),
  },
  {
    title: "Revoked means revoked",
    text: "A revocation process is proposed, with final rules to be documented.",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M5.6 5.6l12.8 12.8" />
      </>
    ),
  },
];

function UnderTheHood() {
  const { tr } = useI18n();
  return (
    <section className="flex flex-col gap-8 border-t border-divider py-12 xl:py-20">
      <div className="flex flex-col gap-3">
        <span className="flex items-center gap-3 text-xs font-semibold tracking-wider text-[#2A4BD7] uppercase">
          <span aria-hidden="true" className="h-[2px] w-6 bg-[#2A4BD7]" />
          {tr("Under the hood")}
        </span>
        <h2 className="text-3xl font-semibold tracking-tight text-[#0B1B3D] sm:text-4xl xl:text-[42px]">
          {tr("Built so the bag stays yours.")}
        </h2>
        <p className="max-w-lg text-base text-[#4A5266]">
          {tr("Privacy and security are part of the design work. Final controls and technical details will be documented before launch.")}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 pt-4 md:grid-cols-2 lg:gap-8">
        {HOOD_POINTS.map((pt) => (
          <div
            key={pt.title}
            className="flex flex-col gap-3 rounded-2xl border border-divider bg-white p-6 sm:p-7 shadow-xs hover:border-[#2A4BD7]/40 transition-colors"
          >
            <div className="flex size-10 items-center justify-center rounded-xl bg-blue-pale text-[#2A4BD7]">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                {pt.icon}
              </svg>
            </div>
            <h3 className="text-lg font-bold tracking-tight text-[#0B1B3D]">{tr(pt.title)}</h3>
            <p className="text-base font-normal leading-relaxed text-[#4A5266]">{tr(pt.text)}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Faq() {
  const { tr } = useI18n();
  return (
    <section className="flex flex-col gap-6 overflow-clip rounded-3xl bg-white border border-divider p-6 sm:p-10 xl:flex-row xl:items-start xl:gap-12 xl:p-14 shadow-sm mb-12">
      <div className="flex flex-col gap-2 xl:w-[400px] xl:shrink-0">
        <span className="text-xs font-mono font-bold tracking-wider text-[#2A4BD7] uppercase">{tr("Support & Questions")}</span>
        <h2 className="text-2xl font-bold tracking-tight text-[#0B1B3D] sm:text-3xl xl:text-4xl">
          {tr("Questions people actually ask")}
        </h2>
        <p className="text-sm text-[#4A5266] mt-1">
          {tr("Answers about the proposed claim card, pairing and transfer experience.")}
        </p>
      </div>
      <FaqList items={FAQ} initialOpen={0} className="xl:min-w-0 xl:flex-1" />
    </section>
  );
}

export default function HowItWorksPage() {
  return (
    <div className="flex flex-col gap-4 xl:gap-5 w-full">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <HowItWorksHero />
      <Steps />
      <UnderTheHood />
      <Faq />
    </div>
  );
}
