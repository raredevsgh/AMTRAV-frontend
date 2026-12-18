import type { Metadata } from "next";
import { privacyPolicy } from "@/lib/legal";
import LegalView from "../_components/LegalView";

export const metadata: Metadata = {
  title: "Privacy information · pending review",
  description: "AMORTRAV privacy information is being prepared for review before publication.",
  robots: { index: false, follow: true },
};

export default function PrivacyPage() {
  return <LegalView doc={privacyPolicy} />;
}
