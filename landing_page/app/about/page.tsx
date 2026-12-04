import type { Metadata } from "next";
import AboutContent from "./AboutContent";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Discover the story of AMORTRAV: Nordic clarity meets aerospace shell engineering and silent TRACE telemetry.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return <AboutContent />;
}
