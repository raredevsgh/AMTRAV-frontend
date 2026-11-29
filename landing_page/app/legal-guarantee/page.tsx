import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { legalGuaranteeDoc } from "@/lib/policies";
import LegalView from "../_components/LegalView";

export const metadata: Metadata = {
  title: "Your Legal Guarantee Rights",
  description: "Your statutory consumer warranty rights under EU and Norwegian law alongside the AMORTRAV Lifetime Functional Guarantee.",
  alternates: { canonical: "/legal-guarantee" },
};

export default function LegalGuaranteePage() {
  return (
    <div className="flex flex-col gap-5">
      <LegalView doc={legalGuaranteeDoc} />

      <section className="flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-white px-6 py-7 shadow-card sm:px-10 xl:rounded-[32px] xl:px-14">
        <p className="text-small text-mid">
          Review complete Lifetime Functional Guarantee terms or initiate a free atelier repair.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <Link href="/warranty" className="text-caption font-semibold text-navy underline underline-offset-4 hover:text-brand">
            Lifetime Guarantee Terms
          </Link>
          <Link
            href="/services/repairs"
            className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-2.5 text-caption font-semibold text-white hover:bg-navy-deep transition-colors"
          >
            <span>Repair Request Portal</span>
            <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
