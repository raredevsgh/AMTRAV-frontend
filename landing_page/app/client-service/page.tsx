import type { Metadata } from "next";
import ClientServiceForm from "./ClientServiceForm";

export const metadata: Metadata = {
  title: "Ask about AMORTRAV",
  description: "Send a product or availability enquiry to AMORTRAV. No order or reservation is placed.",
  robots: { index: false, follow: true },
};

export default function ClientServicePage() {
  return <ClientServiceForm />;
}
