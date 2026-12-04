import type { Metadata } from "next";
import SitemapContent from "./SitemapContent";

export const metadata: Metadata = {
  title: "Sitemap",
  description: "Complete directory of AMORTRAV collections, bespoke studio, client services, and legal policies.",
  alternates: { canonical: "/site-map" },
};

export default function SitemapPage() {
  return <SitemapContent />;
}
