import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Payment Methods & Security",
  description:
    "Accepted payment methods, Stripe 256-bit PCI Level-1 encryption, multi-currency settlements, and tax/VAT transparency at AMORTRAV.",
  alternates: { canonical: "/payment" },
};

const ROWS = [
  {
    heading: "Major Cards",
    detail: "Visa, Mastercard, American Express, and Diners Club authorized instantaneously over encrypted Stripe rails.",
  },
  {
    heading: "Express Digital Wallets",
    detail: "One-tap biometric checkout with Apple Pay and Google Pay across mobile and desktop browsers.",
  },
  {
    heading: "Nordic & European Rails",
    detail: "Vipps (Norway), Klarna flexible installments (EEA & UK), and SEPA Direct for European clients.",
  },
  {
    heading: "Multi-Currency & VAT",
    detail: "Settle transparently in NOK, EUR, USD, or GBP. Applicable VAT and import duties are itemized prior to checkout with zero surprise courier bills.",
  },
  {
    heading: "30-Minute Inventory Hold",
    detail: "Starting checkout holds serialized bags for 30 minutes alongside an idempotent session key so duplicate charges cannot occur.",
  },
];

export default function PaymentPage() {
  return (
    <article className="flex w-full flex-col gap-10 rounded-3xl bg-white px-6 py-8 shadow-card sm:px-10 sm:py-12 xl:rounded-[32px] xl:px-14 xl:py-14">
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
          <span className="font-semibold text-navy">Payment</span>
        </div>
      </div>

      <header className="max-w-3xl space-y-3">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-mid">
          Checkout &amp; Settlement
        </span>
        <h1 className="text-display-m font-bold tracking-tight text-navy sm:text-h1">
          Payment &amp; Security
        </h1>
        <p className="text-body-m leading-relaxed text-mid sm:text-body">
          Every transaction uses TLS encryption and PCI-DSS Level 1 processing via Stripe. Payment card numbers never touch AMORTRAV servers.
        </p>
      </header>

      <div className="divide-y divide-divider border-t border-divider">
        {ROWS.map((row) => (
          <div key={row.heading} className="grid grid-cols-1 gap-4 py-7 md:grid-cols-12 md:gap-12">
            <h2 className="text-h3-m font-bold text-navy md:col-span-4">{row.heading}</h2>
            <p className="text-body-m leading-relaxed text-mid sm:text-body md:col-span-8">
              {row.detail}
            </p>
          </div>
        ))}
      </div>

      <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-divider pt-8">
        <span className="text-small text-mid">Zero-risk atelier reservations also available in UNIQUE Studio.</span>
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-2.5 text-caption font-semibold text-white hover:bg-navy-deep transition-colors"
        >
          <span>Explore Shop</span>
          <ArrowRight className="size-3.5" />
        </Link>
      </footer>
    </article>
  );
}
