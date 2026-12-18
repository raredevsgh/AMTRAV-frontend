import type { Metadata } from "next";
import { imprintDoc } from "@/lib/policies";
import LegalView from "../_components/LegalView";

export const metadata: Metadata = {
  title: "Company information",
  description: "Company and seller information pending confirmation before publication.",
  alternates: { canonical: "/imprint" },
  robots: { index: false, follow: true },
};

export default function ImprintPage() {
  return <LegalView doc={imprintDoc} />;
}
