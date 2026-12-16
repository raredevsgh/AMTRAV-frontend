import type { Metadata } from "next";
import { withdrawalRightDoc } from "@/lib/policies";
import LegalView from "../_components/LegalView";

export const metadata: Metadata = {
  title: "Withdrawal rights information",
  description: "Consumer and withdrawal information is being prepared for launch and legal review.",
  robots: { index: false, follow: true },
};

export default function WithdrawalRightPage() {
  return <LegalView doc={withdrawalRightDoc} />;
}
