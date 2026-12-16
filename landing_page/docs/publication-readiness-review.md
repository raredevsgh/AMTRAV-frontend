# AMORTRAV website content and publication review

**Review date:** 16 December 2026  
**Scope:** `landing_page` website and its customer-facing API routes  
**Source material:** AMORTRAV Website UX Writing & Content Review, AMORTRAV About Us, and the supplied annotated screenshots.

## Publication decision

The website is now presented as a development-stage brand and product concept. It does not offer checkout, reservations, account registration, product registration, repairs, shipment tracking, customer support submissions, or in-person store visits. The concept catalogue remains interactive for exploring model families, luggage formats, materials and colours, but it does not represent confirmed products, specifications, availability or prices.

**Publication remains blocked** until the identity, product, operations, legal and privacy facts below are confirmed by the people responsible for them. This review deliberately does not choose between conflicting company identities or invent a London presence.

## Material corrections

- **Corporate identity and history:** About Us now names Bernard Senior Ansah as founder, without repeating the unverified twin-brother account. It identifies the founding date, founding location and legal operating entity as awaiting confirmation. The supplied materials conflict between AMORTRAV INC and Amortrav AS; neither is represented as the confirmed website operator or seller.
- **London references:** London is used as the requested brand destination and design direction. It is not presented as an office, headquarters, engineering location, shop, service centre, or operating base. Unsupported Oslo/Cologne origin copy and fabricated London addresses and opening hours were removed from active pages.
- **Product readiness and naming:** Active copy consistently uses AMORTRAV. Product and TRACE™ capabilities are described as concepts under development. The concept hierarchy includes Essential, Flagship, Pro, Executive, AMORTRAV One and Family; the last two remain unconfirmed concepts rather than launch commitments.
- **Commercial claims:** Active catalogue and customisation pages no longer show prices, stock status, reservation or purchase controls, warranty promises, airline compatibility, certifications, material specifications, or delivery claims. Support, payment, shipping, return, registration, repair and tracking pages disclose that those services are not available and/or that terms remain drafts.
- **Locations, service and news:** Store and support pages no longer list unverified boutiques, addresses, hours, a 100+ centre network, or operating response times. Unsupported launch, certification and retail-opening announcements were removed.
- **Brand and language:** Active page metadata, navigation, footer, structured data and customer copy use AMORTRAV consistently. The interface defaults to English (UK) and GBP while translation bundles are not enabled for customer use.
- **Accessibility and discoverability:** Existing premium component layouts and motion treatments are retained where practical. Draft legal and unconfirmed commercial pages are marked `noindex`; site metadata and language metadata have been aligned with the development-stage status.
- **Functional safeguards:** Checkout and product-order endpoints return service-unavailable responses; the support lead endpoint no longer reports success when no support service is configured. Product-service API routes report that those services are not available.

## Publication blockers and owners

| Priority | Confirmation required | Owner |
| --- | --- | --- |
| Critical | Confirm the legal entity that owns the AMORTRAV brand, operates the website and would sell products; provide verified registered address and registration details. Resolve the AMORTRAV INC / Amortrav AS conflict. | Legal and company leadership |
| Critical | Confirm founder biography, founding date and place, and the accurate account of the company’s origins. | Founder and company leadership |
| Critical | Confirm which products and model names will launch, and substantiate materials, dimensions, weights, capacity, airline compatibility, TRACE™ features, safety and certification claims. | Product and engineering |
| Critical | Confirm launch markets, prices, currency/tax presentation, stock, ordering, delivery, returns, warranty, repair coverage, customer support channels and operational service levels. | Commercial and operations |
| Critical | Confirm whether any retail or service locations are operational. Supply verified addresses, hours and booking details before adding them. | Retail and operations |
| High | Complete privacy, cookie, terms, withdrawal, imprint and consumer-rights text against the confirmed controller, actual data flows, vendors and launch jurisdictions. | Privacy counsel and legal |
| High | Review every translation against approved English source copy before re-enabling any additional locale. | Content and localisation |
| High | Confirm company-controlled social profile URLs before restoring social links. | Brand and communications |

The `/imprint`, `/privacy`, `/terms`, `/cookies`, warranty and consumer-rights pages are drafts or placeholders, not reviewed legal advice. The English (UK)/GBP defaults describe the requested London-oriented design and do not establish UK incorporation, a UK seller, UK tax treatment, or UK market availability.

## Verification record

The following checks were run in the workspace:

- `pnpm install --frozen-lockfile` — passed for all three workspace projects.
- `pnpm lint:landing` — passed with 0 errors and 5 existing warnings in legacy files (`ARProjectionModal.tsx`, `BagViewer.tsx`, `InteractiveBagHeroSimulation.tsx`, and `postcss.config.mjs`).
- `pnpm lint:admin` — passed.
- `pnpm test:all` — passed, 309 tests.
- `pnpm sprint:test` — passed, 15 tests.
- `pnpm build:admin` — passed.
- `pnpm --filter landing_page exec next build --webpack` — passed; TypeScript and static generation completed for 43 routes.
- `pnpm build:landing` using the default Turbopack builder — blocked by the environment’s port/process permission error (`Operation not permitted`). The webpack production build completed successfully as a fallback.
- Local HTTP/browser smoke test — not completed because the sandbox denied binding the development server to a local port (`EPERM`).

This evidence covers local lint, tests and production compilation. It does not establish hosted deployment success, legal readiness, commercial readiness, or correctness of any product claims awaiting confirmation.

## Dormant legacy material

The repository still contains old, currently unmounted commerce/configurator components and translation catalogues with pre-review copy. The active routes, locale selection and ordering endpoints have been gated so those claims are not presented through the current site. Do not re-enable the legacy components, commerce flows or additional locales until their copy and functionality have been reviewed against the confirmations above. The old support form with fictional regional phone numbers and response times was removed rather than retained as dormant code.
