import type { Metadata } from "next";
import LegalGuaranteeContent from "./LegalGuaranteeContent";

export const metadata: Metadata = {
  title: "Your Legal Guarantee Rights",
  description: "Consumer rights information pending legal review for confirmed launch markets.",
  alternates: { canonical: "/legal-guarantee" },
  robots: { index: false, follow: true },
};

export default function LegalGuaranteePage() {
  return <LegalGuaranteeContent />;
}
