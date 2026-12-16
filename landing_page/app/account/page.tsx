import type { Metadata } from "next";
import LaunchNotice from "../services/LaunchNotice";

export const metadata: Metadata = {
  title: "Account services in development",
  description: "AMORTRAV account and companion app services are in development.",
  robots: { index: false, follow: true },
};

export default function AccountPage() {
  return <LaunchNotice title="Account and companion app" description="An AMORTRAV account, product registration and companion app are not available yet. We will publish verified details when these services are ready." />;
}
