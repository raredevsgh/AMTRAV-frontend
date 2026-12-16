import type { Metadata } from "next";
import LaunchNotice from "../services/LaunchNotice";

export const metadata: Metadata = {
  title: "Client support in development",
  description: "AMORTRAV support channels are being prepared and are not yet available.",
  robots: { index: false, follow: true },
};

export default function ClientServicePage() {
  return <LaunchNotice title="Client support" description="AMORTRAV is preparing its support channels. Product, order and repair enquiries cannot yet be handled through this website." />;
}
