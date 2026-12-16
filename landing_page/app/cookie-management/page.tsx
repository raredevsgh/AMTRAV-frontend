import type { Metadata } from "next";
import { cookiePolicy } from "@/lib/policies";
import LegalView from "../_components/LegalView";

export const metadata: Metadata = {
  title: "Cookie and storage information",
  description: "Cookie, local storage and privacy preference information is under review.",
  robots: { index: false, follow: true },
};

export default function CookieManagementPage() {
  return <LegalView doc={cookiePolicy} />;
}
