import type { Metadata } from "next";
import { returnPolicyDoc } from "@/lib/policies";
import LegalView from "../_components/LegalView";

export const metadata: Metadata = {
  title: "Return Policy",
  description: "Return and exchange details pending legal and operational confirmation.",
  alternates: { canonical: "/return-policy" },
  robots: { index: false, follow: true },
};

export default function ReturnPolicyPage() {
  return <LegalView doc={returnPolicyDoc} />;
}
