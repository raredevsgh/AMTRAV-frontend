import type { Metadata } from "next";
import ShopView from "./ShopView";

export const metadata: Metadata = {
  title: "Collection concepts",
  description:
    "Explore AMORTRAV luggage concepts and the planned model hierarchy. Product specifications, availability and pricing are pending confirmation.",
  alternates: { canonical: "/shop" },
};

export default function ShopPage() {
  return <ShopView />;
}
