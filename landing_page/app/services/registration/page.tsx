import type { Metadata } from "next";
import LaunchNotice from "../LaunchNotice";

export const metadata: Metadata = { title: "Luggage registration", description: "Product registration details pending launch confirmation.", robots: { index: false, follow: true } };

export default function RegistrationPage() {
  return <LaunchNotice title="Luggage registration" description="Product registration, account pairing and any associated benefits are not available yet. Registration will not be presented as a condition of statutory consumer rights." />;
}
