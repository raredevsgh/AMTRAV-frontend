import type { Metadata } from "next";
import SustainabilityContent from "./SustainabilityContent";

export const metadata: Metadata = {
  title: "Sustainability at AMORTRAV",
  description:
    "AMORTRAV's developing approach to repairability, material selection and environmental impact.",
  alternates: { canonical: "/sustainability" },
};

export default function SustainabilityPage() {
  return <SustainabilityContent />;
}
