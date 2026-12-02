import type { Metadata } from "next";
import PaymentContent from "./PaymentContent";

export const metadata: Metadata = {
  title: "Payment Methods & Security",
  description:
    "Accepted payment methods, Stripe 256-bit PCI Level-1 encryption, multi-currency settlements, and tax/VAT transparency at AMORTRAV.",
  alternates: { canonical: "/payment" },
};

export default function PaymentPage() {
  return <PaymentContent />;
}
