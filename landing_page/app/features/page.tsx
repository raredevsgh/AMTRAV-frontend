import type { Metadata } from "next";
import FeaturesContent from "./FeaturesContent";

export const metadata: Metadata = {
  title: "Features",
  description:
    "Discover AMORTRAV smart luggage features: one-time claim card security, flight-safe wireless controls, receipts and document storage, and manufacturer warranty tracking.",
  alternates: { canonical: "/features" },
  openGraph: {
    title: "Features · AMORTRAV",
    description: "One-time claim codes, flight-safe wireless mode, bag receipts, and warranty alerts.",
    url: "/features",
  },
};

export default function FeaturesPage() {
  return <FeaturesContent />;
}
