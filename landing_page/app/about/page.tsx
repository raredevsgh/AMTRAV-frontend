import type { Metadata } from "next";
import AboutContent from "./AboutContent";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "AMORTRAV is a premium travel technology company bringing together intelligent engineering, sophisticated design, advanced security and modern innovation to redefine the future of travel.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return <AboutContent />;
}
