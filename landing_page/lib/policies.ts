import type { LegalDocument } from "./legal";

/** These remain only for compatibility with older components. No commercial terms are approved. */
export const POLICIES_UPDATED = "Publication pending legal review";
export const RETURN_DAYS = undefined;
export const WARRANTY_DURATION = "Not yet confirmed";
export const WARRANTY_YEARS = "Not yet confirmed";

const pending = (title: string, intro: string, sections: LegalDocument["sections"] = []): LegalDocument => ({
  title,
  intro,
  sections: [
    { heading: "Before publication", paragraphs: ["AMORTRAV is preparing this information for launch. The responsible legal entity, market availability and applicable terms have not yet been confirmed. This page is not a sales offer or a substitute for consumer rights under applicable law."] },
    ...sections,
  ],
});

export const cookiePolicy = pending("Cookie information", "Cookie and browser-storage information is being reviewed against the website's actual technologies and consent requirements.", [
  { heading: "Your choices", paragraphs: ["The cookie inventory, analytics and diagnostics, consent controls and third-party services must be verified before this notice is published as a final policy."] },
]);

export const shippingPolicy = pending("Shipping and delivery", "Delivery destinations, carriers, delivery estimates, shipping charges, taxes and import costs have not been confirmed for launch.");

export const warrantyPolicy = pending("Product warranty", "Warranty length, coverage, exclusions, service locations, repair costs and shipping arrangements are not confirmed.", [
  { heading: "Product status", paragraphs: ["AMORTRAV TRACE™ and the luggage concepts shown on this website are in development. No commercial warranty or repair commitment is currently offered through this page."] },
]);

export const returnPolicyDoc = pending("Returns and exchanges", "Return periods, eligibility, refund timing, exchange options and return-shipping arrangements require legal and operational approval before orders open.");

export const imprintDoc = pending("Company information", "The legal seller, website operator, registered office, company registration details, tax identifiers and official contact channels have not been confirmed for publication.", [
  { heading: "Corporate identity", paragraphs: ["The source material refers to both AMORTRAV INC and Amortrav AS. Their relationship to the brand, website operator and any future seller must be confirmed. No address or registration number is represented here as verified."] },
  { heading: "London", paragraphs: ["London is a requested brand destination. It is not represented here as a registered office, headquarters, engineering site, shop or service centre."] },
]);

export const withdrawalRightDoc = pending("Withdrawal and cancellation", "The seller, markets, consumer-facing purchase terms and applicable withdrawal process have not been confirmed. No purchase or withdrawal submission is enabled by this notice.");

export const legalGuaranteeDoc = pending("Consumer rights and legal guarantees", "Consumer notices must be reviewed for the confirmed seller and launch markets. Nothing on this draft page limits rights that apply under local law.");
