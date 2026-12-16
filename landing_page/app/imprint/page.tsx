import type { Metadata } from "next";
import { imprintDoc } from "@/lib/policies";
import LegalView from "../_components/LegalView";

export const metadata: Metadata = {
  title: "Imprint & Legal Notice",
  description: "Official corporate registration, London headquarters details, and regulatory compliance information for Amortrav AS.",
  alternates: { canonical: "/imprint" },
};

export default function ImprintPage() {
  return <LegalView doc={imprintDoc} />;
}
