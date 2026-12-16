import type { Metadata } from "next";
import ForBrandsContent from "./ForBrandsContent";

export const metadata: Metadata = {
  title: "For brands",
  description:
    "AMORTRAV TRACE™ is in development. Partnership and integration capabilities have not been confirmed.",
  alternates: {
    canonical: "/for-brands",
  },
  openGraph: {
    title: "For brands · AMORTRAV",
    description:
      "AMORTRAV TRACE™ is in development. Partnership and integration capabilities have not been confirmed.",
    url: "/for-brands",
  },
};

export default function ForBrandsPage() {
  return <ForBrandsContent />;
}
