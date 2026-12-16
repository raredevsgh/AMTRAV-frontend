import type { Metadata } from "next";
import FeaturesContent from "./FeaturesContent";

export const metadata: Metadata = {
  title: "Features",
  description:
    "Explore the developing AMORTRAV TRACE™ travel technology concept and its planned capabilities.",
  alternates: { canonical: "/features" },
  openGraph: {
    title: "Features · AMORTRAV",
    description: "Explore the AMORTRAV TRACE™ travel technology concept, which is in development.",
    url: "/features",
  },
};

export default function FeaturesPage() {
  return <FeaturesContent />;
}
