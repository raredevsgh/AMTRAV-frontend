export interface LegalSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface LegalDocument {
  title: string;
  intro: string;
  sections: LegalSection[];
}

const publicationNotice = (title: string, intro: string): LegalDocument => ({
  title,
  intro,
  sections: [
    {
      heading: "Publication pending review",
      paragraphs: [
        "This page is being prepared for launch. The responsible data controller, legal seller, applicable markets, data flows, retention periods and contact details must be confirmed before this information can be published as a final notice.",
        "Do not use this draft as a statement of the final service terms. Nothing here limits rights that apply under local law.",
      ],
    },
  ],
});

export const privacyPolicy = publicationNotice(
  "Privacy information",
  "AMORTRAV is preparing privacy information for the website, launch updates and any future connected products.",
);

export const termsOfUse = publicationNotice(
  "Terms of use",
  "The website terms and product service terms are being prepared for the confirmed operator and launch markets.",
);
