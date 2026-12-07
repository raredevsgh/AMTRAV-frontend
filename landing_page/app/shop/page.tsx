import type { Metadata } from "next";
import ShopView from "./ShopView";

export const metadata: Metadata = {
  title: "Shop Luxury Luggage | AMORTRAV",
  description:
    "Pick your AMORTRAV luggage. Explore cabin and check-in sizes, the Trunk 90, and matched Duo sets. Real-time 3D preview and pre-orders.",
  alternates: { canonical: "/shop" },
};

export default function ShopPage() {
  return <ShopView />;
}
