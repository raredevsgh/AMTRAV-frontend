import type { Metadata } from "next";
import ForBrandsContent from "./ForBrandsContent";

export const metadata: Metadata = {
  title: "For brands",
  description:
    "We're developing AMORTRAV TRACE to bring location intelligence, security features and connected services to compatible luggage and travel accessories.",
  alternates: {
    canonical: "/for-brands",
  },
  openGraph: {
    title: "For brands · AMORTRAV",
    description:
      "We're developing AMORTRAV TRACE to bring location intelligence, security features and connected services to compatible luggage and travel accessories.",
    url: "/for-brands",
  },
};

export default function ForBrandsPage() {
  return <ForBrandsContent />;
}
