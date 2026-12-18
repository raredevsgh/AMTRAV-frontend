import { legalGuaranteeDoc } from "@/lib/policies";
import LegalView from "../_components/LegalView";

export default function LegalGuaranteeContent() {
  return <LegalView doc={legalGuaranteeDoc} />;
}
