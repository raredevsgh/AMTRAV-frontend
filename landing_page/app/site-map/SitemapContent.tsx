"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useI18n } from "@/lib/i18n/context";

const SECTIONS = [
  {
    title: "Collections & Studio",
    links: [
      { label: "Home Overview", href: "/" },
      { label: "All Products", href: "/shop" },
      { label: "AMTRAV UNIQUE Studio", href: "/customise" },
      { label: "Features & Smart Core", href: "/features" },
      { label: "How It Works", href: "/how-it-works" },
      { label: "For Brands", href: "/for-brands" },
    ],
  },
  {
    title: "About AMORTRAV",
    links: [
      { label: "Our Story", href: "/about" },
      { label: "Sustainability at AMORTRAV", href: "/sustainability" },
      { label: "Careers", href: "/careers" },
      { label: "News", href: "/news" },
    ],
  },
  {
    title: "Client Support",
    links: [
      { label: "Client Service", href: "/client-service" },
      { label: "Frequently Asked Questions", href: "/faq" },
      { label: "Payment", href: "/payment" },
      { label: "Shipping & Delivery", href: "/shipping-returns" },
      { label: "Return & Exchange", href: "/returns-exchange" },
      { label: "Create an Account", href: "/account" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Services Directory", href: "/services" },
      { label: "Store Locator", href: "/services/stores" },
      { label: "Repair Request", href: "/services/repairs" },
      { label: "Order updates · in development", href: "/services/tracking" },
      { label: "Product registration · in development", href: "/services/registration" },
      { label: "How Do I Set My Lock?", href: "/services/lock-tutorial" },
      { label: "Product registration · in development", href: "/services/registration" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms & Conditions", href: "/terms" },
      { label: "Return Policy", href: "/return-policy" },
      { label: "Cookie Policy", href: "/cookies" },
      { label: "Cookie Management", href: "/cookie-management" },
      { label: "Imprint", href: "/imprint" },
      { label: "Withdrawal Right", href: "/withdrawal-right" },
      { label: "Warranty information · pending confirmation", href: "/warranty" },
      { label: "Your Legal Guarantee Rights", href: "/legal-guarantee" },
    ],
  },
];

export default function SitemapContent() {
  const { tr } = useI18n();

  return (
    <article className="flex w-full flex-col gap-10 rounded-3xl bg-white px-6 py-8 shadow-card sm:px-10 sm:py-12 xl:rounded-[32px] xl:px-14 xl:py-14">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-divider pb-5">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-divider bg-surface px-4 py-1.5 text-caption font-semibold text-navy transition-colors hover:bg-blue-pale hover:text-brand"
        >
          <ArrowLeft className="size-4" />
          <span>{tr("Back to Home")}</span>
        </Link>
        <div className="flex items-center gap-2 text-caption text-mid">
          <Link href="/" className="hover:text-navy">{tr("Home")}</Link>
          <span>/</span>
          <span className="font-semibold text-navy">{tr("Sitemap")}</span>
        </div>
      </div>

      <header className="max-w-3xl space-y-2">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-mid">
          {tr("Directory")}
        </span>
        <h1 className="text-display-m font-bold tracking-tight text-navy sm:text-h1">{tr("Sitemap")}</h1>
        <p className="text-body-m text-mid sm:text-body">
          {tr("A complete index of AMORTRAV collections, services, and legal notices.")}
        </p>
      </header>

      <div className="grid grid-cols-1 gap-10 border-t border-divider pt-10 sm:grid-cols-2 lg:grid-cols-5">
        {SECTIONS.map((section) => (
          <div key={section.title} className="space-y-3">
            <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-navy">
              {tr(section.title)}
            </h2>
            <ul className="space-y-2">
              {section.links.map((item) => (
                <li key={item.href + item.label}>
                  <Link
                    href={item.href}
                    className="text-[13.5px] text-mid hover:text-navy hover:underline underline-offset-4 transition-colors"
                  >
                    {tr(item.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </article>
  );
}
