import type { Metadata } from "next";
import AboutContent from "./AboutContent";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Learn how twin co-founders, including Bernard Senior Ansah, are developing AMORTRAV's vision for intelligent travel technology and premium luggage.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return <AboutContent />;
}
