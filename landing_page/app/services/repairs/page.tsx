import type { Metadata } from "next";
import LaunchNotice from "../LaunchNotice";

export const metadata: Metadata = { title: "Repairs and care", description: "Repair and care service details pending confirmation.", robots: { index: false, follow: true } };

export default function RepairsPage() {
  return <LaunchNotice title="Repairs and care" description="No repair network, repair terms, service cost, collection service or response time has been confirmed. The previous service locations and complimentary repair promises have been removed." />;
}
