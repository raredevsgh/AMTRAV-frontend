import type { Metadata } from "next";
import LaunchNotice from "../LaunchNotice";

export const metadata: Metadata = { title: "Order tracking", description: "Order tracking details pending launch confirmation.", robots: { index: false, follow: true } };

export default function TrackingPage() {
  return <LaunchNotice title="Order tracking" description="AMORTRAV is not accepting product orders, so live order tracking is not available. This page does not return example shipment milestones or claim that an order is in transit." />;
}
