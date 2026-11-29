import type { Metadata } from "next";
import { returnPolicyDoc } from "@/lib/policies";
import LegalView from "../_components/LegalView";

export const metadata: Metadata = {
  title: "Return Policy",
  description: "30-day unused return policy, Smart Core unpairing requirements, and complimentary insured collection.",
  alternates: { canonical: "/return-policy" },
};

export default function ReturnPolicyPage() {
  return <LegalView doc={returnPolicyDoc} />;
}
