"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useState } from "react";
import { useI18n } from "@/lib/i18n/context";
import AppStoreBadges from "./AppStoreBadges";

type FooterLink = { label: string; href: string };
type FooterGroup = { title: string; links: readonly FooterLink[] };

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";
const EASE = "duration-300 ease-out-soft motion-reduce:transition-none";

function FooterLinks({
  links,
  shown = true,
}: {
  links: readonly FooterLink[];
  shown?: boolean;
}) {
  return (
    <ul className="flex flex-col gap-0.5">
      {links.map(({ label, href }, i) => (
        <li
          key={label}
          style={{ transitionDelay: shown ? `${35 + i * 25}ms` : "0ms" }}
          className={`transition-[opacity,translate] duration-400 ease-out-soft motion-reduce:transition-none ${
            shown ? "translate-y-0 opacity-100" : "-translate-y-1 opacity-0"
          }`}
        >
          <Link
            href={href}
            className={`group/link inline-flex min-h-[26px] items-center rounded-sm text-left text-[12.5px] leading-snug text-navy/85 transition-colors ${EASE} hover:text-brand ${FOCUS}`}
          >
            <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-[position:0_100%] bg-no-repeat pb-[1px] transition-[background-size] duration-300 ease-out-soft group-hover/link:bg-[length:100%_1px] motion-reduce:transition-none">
              {label}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function FooterAccordion({ groups }: { groups: readonly FooterGroup[] }) {
  const [open, setOpen] = useState<string | null>(null);
  const id = useId();
  return (
    <div data-reveal className="border-t border-divider xl:hidden">
      {groups.map(({ title, links }, i) => {
        const isOpen = open === title;
        return (
          <div key={title} className="border-b border-divider">
            <h2>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`${id}-${i}`}
                onClick={() => setOpen(isOpen ? null : title)}
                className={`flex min-h-[50px] w-full items-center justify-between gap-4 rounded-sm text-left font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-navy ${FOCUS}`}
              >
                {title}
                <span
                  aria-hidden="true"
                  className={`flex size-6 items-center justify-center rounded-full transition-[background-color,color,rotate] ${EASE} ${
                    isOpen ? "rotate-180 bg-navy text-white" : "bg-surface text-mid"
                  }`}
                >
                  <svg width="10" height="6" viewBox="0 0 16 10" fill="none">
                    <path d="m2 2 6 6 6-6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </button>
            </h2>
            <div
              id={`${id}-${i}`}
              inert={!isOpen}
              className={`grid transition-[grid-template-rows] duration-350 ease-out-soft motion-reduce:transition-none ${
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <nav aria-label={`Footer ${title}`} className="overflow-hidden">
                <div className="pb-4">
                  <FooterLinks links={links} shown={isOpen} />
                </div>
              </nav>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function Footer() {
  const { t } = useI18n();

  const groups: readonly FooterGroup[] = [
    {
      title: t("footer.aboutGroup", "ABOUT AMORTRAV"),
      links: [
        { label: t("footer.ourStory", "Our Story"), href: "/about" },
        { label: t("footer.allProducts", "Collection concepts"), href: "/shop" },
        { label: t("footer.sustainability", "Sustainability at AMORTRAV"), href: "/sustainability" },
        { label: t("footer.careers", "Careers"), href: "/careers" },
        { label: t("footer.news", "News"), href: "/news" },
        { label: t("footer.sitemap", "Sitemap"), href: "/site-map" },
      ],
    },
    {
      title: t("footer.supportGroup", "SUPPORT"),
      links: [
        { label: t("footer.clientService", "Client Service"), href: "/client-service" },
        { label: t("footer.faq", "FAQ"), href: "/faq" },
        { label: t("footer.payment", "Payment"), href: "/payment" },
        { label: t("footer.shippingDelivery", "Shipping & Delivery"), href: "/shipping-returns" },
        { label: t("footer.returnExchange", "Return & Exchange"), href: "/returns-exchange" },
      ],
    },
    {
      title: t("footer.servicesGroup", "SERVICES"),
      links: [
        { label: t("footer.storeLocator", "Retail locations · pending"), href: "/services/stores" },
        { label: t("footer.repairRequest", "Repairs · pending"), href: "/services/repairs" },
        { label: t("footer.trackOrder", "Order tracking · launch pending"), href: "/services/tracking" },
      ],
    },
    {
      title: t("footer.legalGroup", "LEGAL"),
      links: [
        { label: t("footer.privacyPolicy", "Privacy Policy"), href: "/privacy" },
        { label: t("footer.termsConditions", "Terms & Conditions"), href: "/terms" },
        { label: t("footer.returnPolicy", "Return Policy"), href: "/return-policy" },
        { label: t("footer.cookiePolicy", "Cookie Policy"), href: "/cookies" },
        { label: t("footer.cookieManagement", "Cookie Management"), href: "/cookie-management" },
        { label: t("footer.imprint", "Imprint"), href: "/imprint" },
        { label: t("footer.withdrawalRight", "Withdrawal Right"), href: "/withdrawal-right" },
        { label: t("footer.legalGuarantee", "Your legal guarantee rights"), href: "/legal-guarantee" },
      ],
    },
  ];

  return (
    <>
      <footer className="relative overflow-clip rounded-2xl bg-white px-5 pt-7 shadow-card xl:rounded-[28px] xl:px-12 xl:pt-9">
        <div
          data-stagger
          className="flex flex-col gap-6 xl:grid xl:grid-cols-[minmax(220px,1.15fr)_repeat(4,minmax(120px,1fr))] xl:gap-x-8"
        >
          {/* Brand identity */}
          <div data-reveal className="flex flex-col items-start gap-4">
            <Link href="/" className={`inline-block rounded-sm ${FOCUS}`}>
              <Image
                src="/img/logo.png"
                alt="AMORTRAV"
                width={116}
                height={24}
                className="h-auto w-[116px]"
              />
            </Link>
            <p className="max-w-[220px] text-[12px] leading-relaxed text-mid">Travel technology, shaped around the journey ahead.</p>
            <AppStoreBadges variant="light" size="sm" className="max-w-[230px]" />
          </div>

          {/* Desktop 4 Compact Editorial Columns */}
          {groups.map(({ title, links }) => (
            <nav key={title} data-reveal aria-label={`Footer ${title}`} className="hidden xl:block">
              <h2 className="mb-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-navy">
                {title}
              </h2>
              <FooterLinks links={links} />
            </nav>
          ))}

          {/* Mobile Accordion */}
          <FooterAccordion groups={groups} />
        </div>

        {/* Compact Bottom Utility Bar */}
        <div className="mt-7 flex flex-col gap-3 border-t border-divider pt-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11.5px] text-mid">
          <span>{t("footer.rights", "© {year} AMORTRAV. All rights reserved.", { year: new Date().getFullYear(), company: "AMORTRAV" })}</span>
            <span className="text-divider">·</span>
            <Link href="/site-map" className="hover:text-navy">{t("footer.sitemap", "Sitemap")}</Link>
            <span className="text-divider">·</span>
            <Link href="/imprint" className="hover:text-navy">{t("footer.london", "London · development vision")}</Link>
          </div>
        </div>

        {/* Oversized wordmark, cropped cleanly by the card's bottom edge */}
        <p
          aria-hidden="true"
          className="pointer-events-none mt-5 -mb-[0.2em] bg-linear-to-b from-blue-pale to-white bg-clip-text text-center text-[clamp(48px,13vw,190px)] leading-none font-bold tracking-[-0.05em] whitespace-nowrap text-transparent select-none xl:mt-8"
        >
          AMORTRAV
        </p>
      </footer>
    </>
  );
}
