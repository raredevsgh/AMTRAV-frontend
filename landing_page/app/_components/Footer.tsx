"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useState } from "react";
import { createPortal } from "react-dom";
import { X, CheckCircle2, ArrowRight, Mail } from "lucide-react";
import { useI18n } from "@/lib/i18n/context";
import { AppleAppStoreBadge, GooglePlayBadge } from "./AppStoreBadges";

type FooterLink = { label: string; href: string };
type FooterGroup = { title: string; links: readonly FooterLink[] };

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";
const EASE = "duration-300 ease-out-soft motion-reduce:transition-none";

function NewsletterModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const { tr } = useI18n();
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [interests, setInterests] = useState<string[]>(["New Collections", "Special Events"]);
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen || typeof document === "undefined") return null;

  const toggleInterest = (item: string) => {
    setInterests((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      setError(tr("Please enter a valid email address."));
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "newsletter",
          name: name.trim() || undefined,
          email: email.trim(),
          message: `Newsletter topics: ${interests.join(", ") || "All updates"}`,
          website: honeypot,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok || res.status === 429) {
        setSubmitted(true);
      } else {
        setError(data.error || tr("Unable to complete subscription right now."));
      }
    } catch {
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy-deep/65 p-4 backdrop-blur-sm animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="newsletter-modal-title"
    >
      <div className="relative w-full max-w-md overflow-hidden rounded-3xl border border-divider bg-white p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label={tr("Close newsletter signup")}
          className={`absolute top-5 right-5 rounded-full p-2 text-mid transition-colors hover:bg-surface hover:text-navy ${FOCUS}`}
        >
          <X className="size-4" />
        </button>

        {submitted ? (
          <div className="flex flex-col items-center gap-3.5 py-6 text-center">
            <div className="flex size-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
              <CheckCircle2 className="size-7" />
            </div>
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-brand">
              {tr("Subscribed")}
            </span>
            <h3 id="newsletter-modal-title" className="text-h3-m font-bold text-navy">
              {tr("Welcome to AMORTRAV")}
            </h3>
            <p className="max-w-xs text-caption text-mid leading-relaxed">
              {tr("We have added your email to our private dispatch list for new collections and events.")}{" "}
              <strong className="text-navy">{email}</strong>
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setEmail("");
                setName("");
                onClose();
              }}
              className="mt-2 rounded-sm bg-navy px-6 py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] text-white transition-all hover:bg-navy-deep"
            >
              {tr("Done")}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="pr-8">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-mid">
                {tr("Newsletter Dispatch")}
              </span>
              <h3 id="newsletter-modal-title" className="mt-1.5 text-h3-m font-bold text-navy">
                {tr("Stay informed on new releases")}
              </h3>
              <p className="mt-1 text-caption text-mid">
                {tr("Sign up for early access to limited shell editions, engineering briefings, and private salon events.")}
              </p>
            </div>

            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              className="hidden"
            />

            <div className="space-y-3">
              <div>
                <label className="mb-1 block font-mono text-[10px] font-semibold uppercase tracking-wider text-navy">
                  {tr("Email Address *")}
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-mid" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="traveler@example.com"
                    className="w-full rounded-xl border border-divider py-2.5 pr-4 pl-10 text-caption text-navy placeholder:text-mid focus:border-navy focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block font-mono text-[10px] font-semibold uppercase tracking-wider text-navy">
                  {tr("Full Name (Optional)")}
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Lindqvist"
                  className="w-full rounded-xl border border-divider px-3.5 py-2.5 text-caption text-navy placeholder:text-mid focus:border-navy focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {["New Collections", "Special Events", "TRACE Updates"].map((topic) => {
                  const active = interests.includes(topic);
                  return (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => toggleInterest(topic)}
                      className={`rounded-full border px-3 py-1 text-[11px] font-semibold transition-all ${
                        active
                          ? "border-navy bg-navy text-white"
                          : "border-divider bg-surface text-mid hover:text-navy"
                      }`}
                    >
                      {tr(topic)}
                    </button>
                  );
                })}
              </div>
            </div>

            {error && (
              <p className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-caption text-rose-800">
                {error}
              </p>
            )}

            <div className="flex items-center justify-between gap-4 border-t border-divider pt-4">
              <Link href="/privacy" onClick={onClose} className="text-[11px] text-mid underline hover:text-navy">
                {tr("Privacy Policy")}
              </Link>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex shrink-0 items-center gap-2 rounded-sm bg-[#111317] px-6 py-2.5 text-[10.5px] font-bold uppercase tracking-[0.16em] text-white transition-all hover:bg-navy disabled:opacity-50"
              >
                <span>{submitting ? tr("Joining...") : tr("Subscribe")}</span>
                <ArrowRight className="size-3.5" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>,
    document.body
  );
}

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

const SOCIAL_STYLE = `relative flex size-8 items-center justify-center shrink-0 rounded-full transition-[translate] ${EASE} motion-safe:hover:-translate-y-0.5 ${FOCUS}`;

function Social() {
  return (
    <div className="flex items-center gap-2">
      <Link href="/news#community" aria-label="AMORTRAV Facebook" className={SOCIAL_STYLE}>
        <Image src="/icons/social-facebook.svg" alt="Facebook" width={32} height={32} className="size-8 object-contain" />
      </Link>
      <Link href="/news#community" aria-label="AMORTRAV Instagram" className={SOCIAL_STYLE}>
        <Image src="/icons/social-instagram-bg.png" alt="Instagram" width={32} height={32} className="size-8 object-contain" />
        <span className="pointer-events-none absolute inset-[30%]">
          <Image src="/icons/instagram-1.svg" alt="" width={13} height={13} />
          <span className="absolute inset-[11.91%_11.91%_76.37%_76.37%]">
            <Image src="/icons/instagram-2.svg" alt="" width={5} height={5} />
          </span>
          <span className="absolute inset-[23.63%]">
            <Image src="/icons/instagram-3.svg" alt="" width={9} height={9} />
          </span>
        </span>
      </Link>
      <Link href="/news#community" aria-label="AMORTRAV X" className={SOCIAL_STYLE}>
        <Image src="/icons/social-x.svg" alt="X" width={32} height={32} className="size-8 object-contain" />
      </Link>
    </div>
  );
}

export default function Footer() {
  const { t } = useI18n();
  const [newsletterOpen, setNewsletterOpen] = useState(false);

  const groups: readonly FooterGroup[] = [
    {
      title: t("footer.aboutGroup", "ABOUT AMORTRAV"),
      links: [
        { label: t("footer.ourStory", "Our Story"), href: "/about" },
        { label: t("footer.allProducts", "All products"), href: "/shop" },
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
        { label: "+47 22 41 80 00", href: "/client-service#concierge-line" },
        { label: t("footer.faq", "FAQ"), href: "/faq" },
        { label: t("footer.payment", "Payment"), href: "/payment" },
        { label: t("footer.shippingDelivery", "Shipping & Delivery"), href: "/shipping-returns" },
        { label: t("footer.returnExchange", "Return & Exchange"), href: "/returns-exchange" },
        { label: t("footer.createAccount", "Create an Account"), href: "/account" },
      ],
    },
    {
      title: t("footer.servicesGroup", "SERVICES"),
      links: [
        { label: t("footer.storeLocator", "Store Locator"), href: "/services/stores" },
        { label: t("footer.repairRequest", "Repair Request"), href: "/services/repairs" },
        { label: t("footer.trackOrder", "Track an order"), href: "/services/tracking" },
        { label: t("footer.trackReturn", "Track a Return"), href: "/services/tracking?mode=return" },
        { label: t("footer.setLock", "How do I set my AMORTRAV lock?"), href: "/services/lock-tutorial" },
        { label: t("footer.registerBag", "Register my AMORTRAV"), href: "/services/registration" },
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
          {/* Left Column: Clean Single Brand Logo + Compact Newsletter CTA */}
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

            <div className="space-y-2">
              <h2 className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-navy">
                {t("footer.newsletterTitle", "SIGN UP FOR OUR NEWSLETTER")}
              </h2>
              <p className="max-w-[235px] text-[12px] leading-[1.45] text-mid">
                {t(
                  "footer.newsletterDesc",
                  "Sign up and you'll be the first to know about new collections and special events."
                )}
              </p>
              <button
                type="button"
                onClick={() => setNewsletterOpen(true)}
                className={`mt-1 inline-flex items-center justify-center rounded-[3px] bg-[#111317] px-6 py-2.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white transition-all hover:bg-navy active:scale-[0.98] ${FOCUS}`}
              >
                {t("footer.newsletterBtn", "SIGN UP")}
              </button>
            </div>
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
            <span>
              {t("footer.rights", "©2026 AMORTRAV AS. All rights reserved.", { year: 2026, company: "AMORTRAV AS" })}
            </span>
            <span className="text-divider">·</span>
            <Link href="/site-map" className="hover:text-navy">{t("footer.sitemap", "Sitemap")}</Link>
            <span className="text-divider">·</span>
            <Link href="/imprint" className="hover:text-navy">Oslo · Cologne</Link>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5 scale-90 origin-left sm:origin-right">
              <AppleAppStoreBadge variant="dark" size="sm" />
              <GooglePlayBadge variant="dark" size="sm" />
            </div>
            <div className="hidden h-4 w-px bg-divider sm:block" />
            <Social />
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

      <NewsletterModal isOpen={newsletterOpen} onClose={() => setNewsletterOpen(false)} />
    </>
  );
}
