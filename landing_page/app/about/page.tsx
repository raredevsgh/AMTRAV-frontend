import type { Metadata } from "next";
import AboutContent from "./AboutContent";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Meet AMORTRAV founder Bernard Senior Ansah and learn about the company's developing vision for thoughtful travel technology.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return <AboutContent />;
}
