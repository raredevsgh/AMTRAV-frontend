import type { Metadata } from "next";
import { shippingPolicy } from "@/lib/policies";
import LegalView from "../_components/LegalView";

export const metadata: Metadata = {
  title: "Shipping & Returns",
  description: "Shipping and delivery details pending confirmation before launch.",
  robots: { index: false, follow: true },
};

export default function ShippingReturnsPage() {
  return <LegalView doc={shippingPolicy} />;
}
