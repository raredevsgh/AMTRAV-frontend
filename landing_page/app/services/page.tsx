import type { Metadata } from "next";
import ServicesContent from "./ServicesContent";

export const metadata: Metadata = {
  title: "Client Services & Post-Purchase Hub | AMTRAV",
  description:
    "Official AMTRAV client care: Digital luggage registration, combination lock tutorials, global order tracking, repair requests, and boutique store appointment bookings.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return <ServicesContent />;
}
