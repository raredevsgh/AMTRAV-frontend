// The website's own policies: cookies, shipping and returns, and the warranty. The numbers
// that matter (return window, warranty length) are set once here. Have them confirmed before
// launch: they're promises to customers.
import { PRIVACY_CONTACT, RETURNS_CONTACT, SUPPORT_CONTACT, type LegalDocument } from "./legal";

export const POLICIES_UPDATED = "3 November 2026";
/** Days after delivery in which an unused bag can be returned. */
export const RETURN_DAYS = 30;
/** Warranty coverage: Unconditional Lifetime Functional Guarantee (All Years, never expires). */
export const WARRANTY_DURATION = "Lifetime (All Years · Never Expires)";
export const WARRANTY_YEARS = "Lifetime";

export const cookiePolicy: LegalDocument = {
  title: "Cookies",
  intro:
    "Amortrav’s website stores only what it needs to work. There are no advertising, analytics or tracking cookies, so there’s nothing to accept or decline.",
  sections: [
    {
      heading: "Cookies we set",
      bullets: [
        "amortrav_access and amortrav_refresh: keep staff signed in to the console. Set only when you sign in, readable only by our server (HttpOnly), and removed when you sign out.",
        "amortrav_mfa: holds a sign-in in progress between your password and your second step, for a few minutes.",
      ],
    },
    {
      heading: "Other storage in your browser",
      bullets: [
        "Checkout: a random key for the order you’re placing, kept in this tab’s session storage, so pressing Pay twice or retrying after a network error never places a second order. It’s gone when you close the tab.",
        "Console: an offline copy of the devices and records you’ve opened, so the console still works on a weak connection, and a service worker that keeps the console’s pages available offline. Signing out clears the copy.",
      ],
    },
    {
      heading: "Other sites",
      paragraphs: [
        "When you pay, you’re on Stripe’s payment page, which sets its own cookies to process the payment and prevent fraud; Stripe’s cookie policy applies there. Maps in the console come from Mapbox, which receives the map area being displayed.",
      ],
    },
    {
      heading: "Your choices",
      paragraphs: [
        "You can clear cookies and site data in your browser settings at any time. The public pages and the shop work without the console cookies; clearing them signs you out of the console.",
      ],
    },
  ],
};

export const shippingPolicy: LegalDocument = {
  title: "Shipping & returns",
  intro: "How your order reaches you, and what to do if a bag isn’t right.",
  sections: [
    {
      heading: "Shipping",
      bullets: [
        "We ship to the countries listed at checkout. Shipping costs and any import duties are shown before you pay.",
        "Your bags are held for you from the moment you start checkout, and packed once payment is confirmed.",
        "When your order leaves us, we email you its tracking. Your order page, linked from your receipt, shows its status at any time.",
      ],
    },
    {
      heading: "When it arrives",
      paragraphs: [
        "Inside the box is the bag’s QR code. Scan it in the Amortrav app to add the bag to your account; until then, nobody can claim it. Keep the packaging until you’ve added the bag.",
      ],
    },
    {
      heading: "Returns",
      bullets: [
        `You can return an unused bag within ${RETURN_DAYS} days of delivery for a full refund of the price you paid.`,
        "If you’ve already added the bag in the app, remove it from your account first (Bag → More → Remove from my bags) so it can be reset.",
        "Return it in its original packaging, with the QR code card. We refund to the payment method you used once it reaches us.",
        "Arrived damaged or not what you ordered? Tell us within 7 days of delivery and we’ll cover the return shipping and send a replacement.",
      ],
    },
    {
      heading: "Start a return",
      paragraphs: [`Email ${RETURNS_CONTACT} with your order number (it starts with AMT-) and we’ll send you a return label and instructions.`],
    },
  ],
};

export const warrantyPolicy: LegalDocument = {
  title: "Unconditional Lifetime Guarantee",
  intro:
    "Every AMORTRAV suitcase is protected by our unconditional Lifetime Functional Guarantee for all years — with no end date and no expiration. Free repairs, certified servicing, and genuine replacement parts are provided free of charge anytime throughout the life of your bag.",
  sections: [
    {
      heading: "What’s covered for all years",
      bullets: [
        "The aerospace shell, Hinomoto 360° Multiwheel® system, telescopic pull handle, perimeter zippers, and TSA locks — covered for life.",
        "The TRACE Smart Core: sensors, battery management, wireless telemetry, and charging hardware.",
        "100% free parts, professional craftsmanship repairs, or full replacement bag if repair is not viable — with zero service fees anytime.",
        "Complimentary prepaid insured courier shipping or immediate drop-off at any of our global boutique ateliers.",
      ],
    },
    {
      heading: "What isn’t",
      bullets: [
        "Purely cosmetic surface patina, scratches, and character scuffs acquired through travels that do not impede mechanical function.",
        "Third-party modifications or repairs attempted outside AMTRAV certified ateliers.",
        "Loss or theft of the bag.",
      ],
    },
    {
      heading: "Your registration",
      paragraphs: [
        "Your lifetime guarantee is active the moment your suitcase is crafted or paired in the AMTRAV app. There are no receipts to keep and no renewal deadlines — your luggage serial number holds your permanent lifetime service record.",
      ],
    },
    {
      heading: "Requesting free service anytime",
      paragraphs: [
        `Submit a repair request anytime via our Repair Request Portal (/services/repairs), visit any AMTRAV Boutique Atelier worldwide, or email ${SUPPORT_CONTACT} with your bag's serial number. Our certified technicians will handle everything with white-glove priority.`,
        "This lifetime guarantee is in addition to your statutory consumer rights, which remain fully protected.",
      ],
    },
  ],
};

export const returnPolicyDoc: LegalDocument = {
  title: "Return Policy",
  intro:
    "Unused AMORTRAV luggage and travel accessories purchased online may be returned within 30 calendar days of delivery for a full refund or direct exchange.",
  sections: [
    {
      heading: "Eligibility & Condition",
      bullets: [
        `Returns must be initiated within ${RETURN_DAYS} days from the date of courier delivery confirmation.`,
        "Items must be unused, unmarred, and returned in their original protective dust bag, box, and packaging with the TRACE QR Claim Card intact.",
        "Personalized leather luggage tags with custom foil debossing and custom RAL-painted bespoke shells are crafted to order and cannot be returned unless faulty upon arrival.",
      ],
    },
    {
      heading: "Smart Core Unpairing Requirement",
      paragraphs: [
        "For your privacy and security, if you have already paired your suitcase in the AMORTRAV companion app, please unpair it (Bag → Settings → Remove from my bags) before dispatching the return. Bags still linked to an active account cannot be restocked until released.",
      ],
    },
    {
      heading: "Refund Timing & Method",
      bullets: [
        "All approved returns receive complimentary insured DHL Express return collection from your home or office.",
        "Refunds are inspected at our Cologne or Oslo atelier within 48 hours of receipt and credited back to the original payment method (Stripe card, Apple Pay, Google Pay, or Klarna).",
        "Depending on your issuing bank, funds clear within 3–5 business days after approval.",
      ],
    },
    {
      heading: "Damaged or Incorrect Items",
      paragraphs: [
        `If an item arrives with transit damage or differs from your order confirmation, contact ${RETURNS_CONTACT} within 7 days of delivery with photographs and your order reference (AMT-...) for immediate priority replacement.`,
      ],
    },
  ],
};

export const imprintDoc: LegalDocument = {
  title: "Imprint & Legal Notice",
  intro:
    "Corporate identification, regulatory disclosures, and official correspondence details for AMORTRAV in accordance with European and Norwegian e-commerce law.",
  sections: [
    {
      heading: "Corporate Entity",
      bullets: [
        "Company Name: Amortrav AS",
        "Legal Form: Aksjeselskap (Private Limited Company registered in Norway)",
        "Headquarters & Flagship Atelier: Karl Johans gate 22, 0159 Oslo, Norway",
        "European Engineering & Quality Center: Cologne / Munich Logistics Hub, Germany",
      ],
    },
    {
      heading: "Management & Representation",
      bullets: [
        "Board of Directors & Executive Leadership: Amortrav AS Management",
        "Commercial Register: Brønnøysundregistrene (Norway)",
        "VAT Identification: Registered for Norwegian MVA & EU OSS Cross-Border Commerce",
      ],
    },
    {
      heading: "Official Contact Channels",
      bullets: [
        "Client Concierge Telephone: +47 22 41 80 00 (Mon–Sat, 09:00–19:00 CET)",
        `General Inquiries: hello@amortrav.com`,
        `Data Protection & Compliance: ${PRIVACY_CONTACT}`,
        `Customer Care & Warranty: ${SUPPORT_CONTACT}`,
        `Logistics & Returns: ${RETURNS_CONTACT}`,
      ],
    },
    {
      heading: "Alternative Dispute Resolution",
      paragraphs: [
        "The European Commission provides an Online Dispute Resolution (ODR) platform at https://ec.europa.eu/consumers/odr. Amortrav AS is committed to resolving every client matter directly and amicably via our Client Service Concierge prior to formal mediation.",
      ],
    },
  ],
};

export const withdrawalRightDoc: LegalDocument = {
  title: "Right of Withdrawal",
  intro:
    "If you are purchasing as a consumer within the European Economic Area (EEA), the United Kingdom, America, Canada, Australia, or Asia, you hold the right to withdraw from or return your eligible online purchase contract without giving any reason.",
  sections: [
    {
      heading: "Statutory & Policy Withdrawal Period",
      paragraphs: [
        "For purchases delivered across the European Economic Area (EEA), the United Kingdom, America, Canada, Australia, and Asia, you have 14 days from the day you (or a third party indicated by you, other than the carrier) acquire physical possession of the goods to exercise your withdrawal right where applicable. AMORTRAV voluntarily extends this return window to 30 calendar days for unused standard catalog purchases.",
      ],
    },
    {
      heading: "How to Exercise Withdrawal",
      bullets: [
        `Send a clear statement of your decision to withdraw by email to ${RETURNS_CONTACT} or via our online Return & Exchange portal (/returns-exchange).`,
        "Include your full name, order reference (e.g. AMT-...), delivery address, and the date you received the goods.",
        "To meet the deadline, it is sufficient to send your withdrawal notice before the period expires.",
      ],
    },
    {
      heading: "Effects of Withdrawal",
      bullets: [
        "We will reimburse all payments received from you, including standard outbound delivery costs (excluding supplementary costs if you opted for bespoke courier express upgrades), without undue delay and no later than 14 days from receiving notice—subject to receipt or proof of dispatch of the returned luggage.",
        "We cover return shipping via our prepaid insured DHL Express return label when initiated through our portal.",
        "Reimbursement uses the same payment method you used for the original transaction, with zero withdrawal fees charged.",
      ],
    },
    {
      heading: "Statutory Exceptions",
      paragraphs: [
        "In accordance with Article 16(c) of Directive 2011/83/EU, the statutory right of withdrawal does not apply to goods made to the consumer's specifications or clearly personalized — including custom-debossed leather monogram tags and bespoke custom RAL shell builds ordered via AMTRAV UNIQUE Studio — unless the item arrives defective.",
      ],
    },
  ],
};

export const legalGuaranteeDoc: LegalDocument = {
  title: "Your Legal Guarantee Rights",
  intro:
    "Every AMORTRAV suitcase is backed by two layers of protection: your mandatory statutory consumer warranty under local law and AMORTRAV's Unconditional Lifetime Functional Guarantee.",
  sections: [
    {
      heading: "1. Statutory Consumer Guarantee (Legal Rights)",
      bullets: [
        "Under EU/EEA Directive (EU) 2019/771, you are entitled to a minimum 2-year legal guarantee of conformity from the date of delivery for all products purchased from AMORTRAV.",
        "For orders delivered across America, Canada, Australia, the United Kingdom, and Asia, mandatory statutory consumer protections and implied merchantability guarantees under your local jurisdiction apply in full alongside our global coverage.",
        "If a product lacks conformity at delivery, you are entitled free of charge to repair, replacement, an appropriate price reduction, or contract rescission under statutory rules.",
      ],
    },
    {
      heading: "2. AMORTRAV Unconditional Lifetime Guarantee",
      bullets: [
        "In addition to — and without limiting — your statutory rights, AMORTRAV provides an Unconditional Lifetime Functional Guarantee covering structural shells, Multiwheels®, telescopic handles, TSA locks, and TRACE Smart Core telemetry for all years of ownership.",
        "Commercial guarantees never restrict your mandatory legal rights. You may always choose to rely on either your statutory consumer guarantee or our lifetime service program.",
      ],
    },
    {
      heading: "How to Make a Guarantee Claim",
      paragraphs: [
        `Present your luggage serial number or order reference at any AMTRAV Boutique Atelier (/services/stores), submit a claim online via our Repair Request Portal (/services/repairs), or email ${SUPPORT_CONTACT}. Complimentary courier collection is available in all supported regions.`,
      ],
    },
  ],
};
