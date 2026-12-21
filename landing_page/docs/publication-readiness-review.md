# AMORTRAV website presentation and publication review

**Updated:** 21 December 2026
**Scope:** `landing_page` website and customer facing API routes
**Source material:** AMORTRAV About Us, Website UX Writing & Content Review, supplied screenshots, and the client's subsequent clarifications.

## Client decisions applied

- Restore the earlier premium layouts, motion, film, shop catalogue, model options, indicative pricing and App Store / Google Play badges. The review PDF was guidance rather than approval to remove all commercial presentation.
- The About Us document is correct about twin co-founders. The client confirmed that Bernard Senior Ansah is one of them. The other co-founder's name, founding date and legal company identity remain unconfirmed.
- London is the requested brand destination. It is not evidence of an operational office, shop, headquarters or seller entity.

## Implemented presentation and behaviour

- Restored the designed About, Shop, Features, How it works, For brands, Services, Customise and Sustainability experiences. The About film is back. The original page structure, product controls and premium visual language are retained.
- Restored Essential, Pro, AMORTRAV One, Executive, Flagship and Family bundle presentation. Luggage formats now reveal a detail panel and can lead to matching product cards or a family enquiry. Product options and prices are visible as **indicative design previews**, with taxes, delivery, availability and final specifications requiring confirmation.
- Replaced the local fake reservation confirmation with an availability enquiry. It reports success only when `/api/leads` accepts the request. If no lead service is configured, the request fails visibly. Family bundles use this same path and show price on enquiry. Accessory actions also open the enquiry rather than a local cart confirmation.
- Restored a designed Client Service enquiry page and aligned the 3D viewer, Customise studio and FAQ with the same enquiry model. Unverified regional phone lines, instant ticket numbers, included taxes and shipping, and automatic warranty claims are not shown as live services.
- Restored App Store and Google Play logo badges. Download links only activate when a valid official store URL is configured; otherwise the badges say “Coming to”.
- Added a changing hero phrase with a reduced motion fallback. Currency detection uses the request country when available and preserves a visitor's manual currency choice; the interface describes conversions as indicative.
- The hero now types complete English headlines rather than changing one adjective. Country detection uses the server country first, then the browser timezone, then the language region. In Ghana, `Africa/Accra` selects Ghana and GHS even if the browser language is `en-US`; a visitor's explicit country or currency choice still wins. The currency selector also offers “Use my current location and currency” to clear a previous manual choice. The detected country is kept for the tab session so prices remain consistent across pages. The rates endpoint requests fresh data on its first call, and a new rate now refreshes displayed prices rather than only updating an internal cache.
- Adjusted the desktop header layout so navigation has its own space beside currency, language, cart and Join controls.
- Restored concept visuals while replacing many categorical claims about shipping, certification, warranties, TRACE technology, retail support and product readiness with proposed or pending language.
- Added a dedicated page for each catalogue item and the Family bundle. The luggage pages bring together a product gallery, format selection, finish and material previews, an optional 3D studio, indicative pricing, proposed dimensions with metric and imperial units, and expandable details. The Family page lets visitors choose a proposed piece count and enquire. The shop cards link to these pages, following the interaction pattern reviewed on the RIMOWA product page without copying its content or asserting AMORTRAV production readiness.
- Extended product detail pages with explained design directions, an explicitly illustrative interior packing view, related concept links, and a leather tag finish and monogram preview for individual cases. The tag selection is carried into the availability enquiry. Charm designs and availability remain unconfirmed; the case exterior 3D viewer remains a concept preview rather than a claim of a production-ready interior model.
- Restored the navy “Ready when your flight is” signup section and app badges above the footer. Signup reports success only after the lead endpoint accepts an address. With no lead service configured, it displays an error.
- Restored the plane moving along the homepage hero orbit and the signup section's flight path. Both paths remain decorative, and the moving planes are hidden when reduced motion is requested.
- The About page uses the About Us PDF's wording for the twin co-founder origin, mission, vision, developing luggage capabilities, TRACE ambition, seven values, global ambition and future commitment. The film and existing page design remain in place. Bernard's name and all paraphrased About copy were removed from the page and metadata because they are absent from the PDF, per the client's latest instruction.

## Publication blockers

| Priority | Confirmation needed | Owner |
| --- | --- | --- |
| Critical | Confirm which legal entity owns AMORTRAV, operates the site and will sell products; resolve AMORTRAV INC versus Amortrav AS and provide registration details. | Company leadership and legal |
| Critical | Confirm the other twin co-founder's approved name and biography, founding date and place. | Founders |
| Critical | Approve model hierarchy, available variants, materials, dimensions, weights, capacities, airline compatibility, TRACE capabilities and any certifications. | Product and engineering |
| Critical | Approve actual prices, launch currencies and markets, taxes, stock, delivery, returns, warranty, support and repair operations. Indicative catalogue prices are not offers. | Commercial and operations |
| Critical | Verify store and service locations before listing them as operational. | Retail and operations |
| High | Complete legal and privacy pages against the actual controller, seller, vendors and markets. | Legal and privacy |
| High | Supply official App Store and Google Play URLs when the apps are approved and available. | Product and release |
| High | Confirm lead service integration and recipient handling before using the enquiry form as a live contact channel. | Engineering and operations |
| High | Review translations and official social links before enabling them publicly. | Content and communications |

The current site is a presentation of intended products and services. It cannot guarantee ordering, delivery, connected features or support availability. No simulated order reference is treated as a real purchase. The legal pages remain drafts.

## Verification

- `pnpm lint:landing` — passed with 0 errors and 5 pre-existing warnings in legacy viewer and PostCSS files.
- `pnpm --filter landing_page exec tsc --noEmit` — passed.
- `pnpm test:all` — passed, 313 tests, including Ghana country detection when the browser language is `en-US`.
- `pnpm sprint:test` — passed, 15 tests.
- `pnpm --filter landing_page exec next build --webpack` — passed, with TypeScript and 80 static pages generated, including 36 product paths.
- Production server HTTP smoke — the home, About, Shop, How it works, Features, For brands, Services, Sustainability and Customise routes returned 200. The country endpoint returned `GH` for the Ghana request header. The enquiry endpoint returned 503 when no lead service was configured, so the UI cannot claim a delivered enquiry.
- `git diff --check` — passed.
- Headless Chrome browser QA at 390 px confirmed the product page remains within the viewport before and after opening the 3D studio. Product finish, shell material, format navigation and measurement unit controls responded; Ghana displayed GHS. The signup endpoint returned 503 without a configured lead service. Desktop and mobile product and signup screenshots were reviewed. Headless Chrome did not render a WebGL canvas, so the 3D renderer itself still needs a manual check in a browser with WebGL support before presentation.

The earlier verified frozen lockfile and admin checks are recorded in the prior revision of this document; they were not repeated for this page focused change.

For the latest About and flight animation change, landing lint and TypeScript passed; `pnpm test:all` passed 313 tests; the webpack production build generated 80 pages; SVG XML validation and `git diff --check` passed. The default Turbopack build could not bind a local port in the sandbox, and the browser automation host was unavailable, so this iteration's animation could not be visually replayed in the browser here. The local production server started successfully and the About route served the updated copy.
