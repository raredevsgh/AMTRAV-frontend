import type { Metadata } from "next";
import { termsOfUse } from "@/lib/legal";
import LegalView from "../_components/LegalView";

export const metadata: Metadata = {
  title: "Terms of use · pending review",
  description: "Website and product terms are being prepared for the confirmed operator and launch markets.",
  robots: { index: false, follow: true },
};

export default function TermsPage() {
  return <LegalView doc={termsOfUse} />;
}
