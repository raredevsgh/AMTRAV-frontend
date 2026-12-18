import type { Metadata } from "next";
import LaunchNotice from "../LaunchNotice";

export const metadata: Metadata = { title: "Product guides", description: "Product guides will be published with confirmed specifications.", robots: { index: false, follow: true } };

export default function LockTutorialPage() {
  return <LaunchNotice title="Product guides" description="Lock models, product instructions and safety information have not been confirmed. We will publish guidance with the verified product hardware." />;
}
