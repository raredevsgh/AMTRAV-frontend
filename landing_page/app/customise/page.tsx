import type { Metadata } from "next";
import ConfiguratorClient from "./ConfiguratorClient";

export const metadata: Metadata = {
  title: "AMORTRAV Design Studio | Luggage Configurator Preview",
  description:
    "Explore AMORTRAV luggage finishes and options in the design studio. Prices and availability are illustrative pending confirmation.",
  alternates: { canonical: "/customise" },
};

export default function CustomisePage() {
  return <ConfiguratorClient />;
}
