import type { Metadata } from "next";
import { warrantyPolicy } from "@/lib/policies";
import LegalView from "../_components/LegalView";

export const metadata: Metadata = {
  title: "Product warranty",
  description: "Product warranty details pending confirmation before launch.",
  robots: { index: false, follow: true },
};

export default function WarrantyPage() {
  return <LegalView doc={warrantyPolicy} />;
}
