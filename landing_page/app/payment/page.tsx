import type { Metadata } from "next";
import PaymentContent from "./PaymentContent";

export const metadata: Metadata = {
  title: "Payment information",
  description: "Payment methods and checkout availability pending confirmation before launch.",
  alternates: { canonical: "/payment" },
  robots: { index: false, follow: true },
};

export default function PaymentPage() {
  return <PaymentContent />;
}
