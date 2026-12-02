import type { Metadata } from "next";
import LegalGuaranteeContent from "./LegalGuaranteeContent";

export const metadata: Metadata = {
  title: "Your Legal Guarantee Rights",
  description: "Your statutory consumer warranty rights alongside the AMORTRAV Lifetime Functional Guarantee across EEA, UK, America, Canada, Australia, and Asia.",
  alternates: { canonical: "/legal-guarantee" },
};

export default function LegalGuaranteePage() {
  return <LegalGuaranteeContent />;
}
