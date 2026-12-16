import type { Metadata } from "next";
import { returnPolicyDoc } from "@/lib/policies";
import LegalView from "../_components/LegalView";

export const metadata: Metadata = {
  title: "Returns and exchanges",
  description: "Returns and exchange terms will be published before AMORTRAV products are offered for sale.",
  robots: { index: false, follow: true },
};

export default function ReturnsExchangePage() {
  return <LegalView doc={returnPolicyDoc} />;
}
