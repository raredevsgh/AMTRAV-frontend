import type { Metadata } from "next";
import SustainabilityContent from "./SustainabilityContent";

export const metadata: Metadata = {
  title: "Sustainability at AMORTRAV",
  description:
    "How AMORTRAV combats disposable travel gear through modular repairability, lifetime coverage, and recyclable aerospace materials.",
  alternates: { canonical: "/sustainability" },
};

export default function SustainabilityPage() {
  return <SustainabilityContent />;
}
