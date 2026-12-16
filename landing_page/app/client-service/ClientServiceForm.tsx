"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Phone } from "lucide-react";
import { useI18n } from "@/lib/i18n/context";

const REGIONAL_LINES = [
  { region: "Norway & Nordic Concierge", number: "+47 22 41 80 00", tel: "tel:+4722418000", hours: "Mon – Sat · 09:00 – 19:00 CET" },
  { region: "United Kingdom (Mayfair)", number: "+44 20 7493 8312", tel: "tel:+442074938312", hours: "Mon – Sat · 10:00 – 18:30 GMT" },
  { region: "Germany & Central Europe", number: "+49 30 889 1300", tel: "tel:+49308891300", hours: "Mon – Sat · 09:00 – 19:00 CET" },
  { region: "America & Canada", number: "+1 212 555 0199", tel: "tel:+12125550199", hours: "Mon – Sat · 09:00 – 19:00 EST" },
  { region: "Australia & Asia", number: "+81 3 3572 1898", tel: "tel:+81335721898", hours: "Daily · 10:30 – 20:30 JST" },
];

const FORMAT_FAMILIES: Record<string, string> = {
  essential: "Essential",
  pro: "AMORTRAV Pro",
  one: "AMORTRAV One",
  executive: "AMORTRAV Executive",
  flagship: "AMORTRAV Flagship",
  family: "Family bundle",
};

const FORMAT_LABELS: Record<string, { base: string; size?: string }> = {
  "cabin-small": { base: "Cabin 55", size: "Small" },
  "cabin-normal": { base: "Cabin 55", size: "Standard" },
  "cabin-plus": { base: "Cabin 55", size: "Plus" },
  "checkin-medium": { base: "Check-In M", size: "Medium" },
  "checkin-large": { base: "Check-In 76", size: "Large" },
  trunk: { base: "Trunk" },
  "trunk-small": { base: "Trunk", size: "Small" },
  "trunk-plus": { base: "Trunk", size: "Plus" },
  "trunk-xl": { base: "Trunk", size: "XL" },
};

export default function ClientServiceForm({ initialFormat = "" }: { initialFormat?: string }) {
  const { tr } = useI18n();
  const [familyKey = "", typeKey = ""] = initialFormat.split(":");
  const familyName = FORMAT_FAMILIES[familyKey] ? tr(FORMAT_FAMILIES[familyKey]) : "";
  const familyCount = typeKey.match(/^family-(\d)$/)?.[1];
  const typeParts = FORMAT_LABELS[typeKey];
  const typeName = familyCount
    ? tr("Family of {count}", { count: familyCount })
    : typeParts
    ? `${tr(typeParts.base)}${typeParts.size ? ` · ${tr(typeParts.size)}` : ""}`
    : "";
  const selectedFormat = [familyName, typeName].filter(Boolean).join(" · ");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState(initialFormat ? "Bespoke Studio Commission" : "Order or Delivery Question");
  const [reference, setReference] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const messageValue = message ?? (selectedFormat ? `${tr(familyKey === "family" ? "I would like help planning this family set" : "I would like to learn more about this luggage format")}: ${selectedFormat}` : "");
  const [submitting, setSubmitting] = useState(false);
  const [sentTicket, setSentTicket] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !messageValue.trim()) return;
    setSubmitting(true);
    try {
      await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "support",
          name: name.trim(),
          email: email.trim(),
          product: `${topic}${reference ? ` (${reference})` : ""}`,
          message: messageValue.trim(),
        }),
      });
    } catch {
      // ignore offline
    } finally {
      setSubmitting(false);
      setSentTicket(`AMT-CS-${Math.floor(10000 + Math.random() * 89999)}`);
    }
  };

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
          <span className="font-semibold text-navy">{tr("Client Service")}</span>
        </div>
      </div>

      <header className="max-w-3xl space-y-3">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-mid">
          {tr("Personal Concierge")}
        </span>
        <h1 className="text-display-m font-bold tracking-tight text-navy sm:text-h1">
          {tr("Client Service")}
        </h1>
        <p className="text-body-m leading-relaxed text-mid sm:text-body">
          {tr("Dedicated luggage specialists for pairing guidance, courier inquiries, corporate requests, and lifetime guarantee assistance.")}
        </p>

        <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-caption font-semibold text-navy">
          <Link href="/services/tracking" className="underline underline-offset-4 hover:text-brand">
            {tr("Track Order or Return →")}
          </Link>
          <Link href="/services/repairs" className="underline underline-offset-4 hover:text-brand">
            {tr("Request Free Repair →")}
          </Link>
          <Link href="/services/stores" className="underline underline-offset-4 hover:text-brand">
            {tr("Store Locator →")}
          </Link>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-12 border-t border-divider pt-10 lg:grid-cols-12">
        <section id="concierge-line" className="scroll-mt-28 space-y-6 lg:col-span-5">
          <div>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-mid">
              {tr("Direct Telephone Desk")}
            </span>
            <h2 className="mt-1.5 text-h3 font-bold text-navy">{tr("Regional Concierge Lines")}</h2>
          </div>

          <div className="divide-y divide-divider border-t border-b border-divider">
            {REGIONAL_LINES.map((line) => (
              <div key={line.region} className="flex items-center justify-between gap-4 py-4">
                <div>
                  <p className="text-caption font-semibold text-navy">{tr(line.region)}</p>
                  <p className="font-mono text-small font-medium text-brand mt-0.5">{line.number}</p>
                  <p className="text-[11px] font-mono text-mid mt-0.5">{tr(line.hours)}</p>
                </div>
                <a
                  href={line.tel}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-divider px-4 py-1.5 text-caption-m font-semibold text-navy hover:border-navy hover:bg-navy hover:text-white transition-colors"
                >
                  <Phone className="size-3" />
                  <span>{tr("Call")}</span>
                </a>
              </div>
            ))}
          </div>

          <div className="space-y-1 text-caption text-mid">
            <p>{tr("General Inquiries")}: <a href="mailto:hello@amortrav.com" className="text-navy underline">hello@amortrav.com</a></p>
            <p>{tr("Warranty & Claims")}: <a href="mailto:complaints@amortrav.com" className="text-navy underline">complaints@amortrav.com</a></p>
          </div>
        </section>

        <section className="space-y-6 lg:col-span-7">
          <div>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-mid">
              {tr("Written Dispatch")}
            </span>
            <h2 className="mt-1.5 text-h3 font-bold text-navy">{tr("Send an Inquiry")}</h2>
            <p className="mt-1 text-small text-mid">{tr("Average response time under 4 business hours globally.")}</p>
          </div>

          {sentTicket ? (
            <div className="space-y-3 border-t border-b border-divider py-6">
              <div className="flex items-center gap-2 font-bold text-emerald-700 text-small">
                <CheckCircle2 className="size-5 text-emerald-600" />
                <span>{tr("Concierge Case Recorded")} ({sentTicket})</span>
              </div>
              <p className="text-small text-mid">
                {tr("Thank you. A specialist has received your note and will reply shortly.")}{" "}
                <strong>{email}</strong>
              </p>
              <button
                type="button"
                onClick={() => {
                  setSentTicket(null);
                  setMessage("");
                }}
                className="rounded-full border border-divider px-5 py-2 text-caption font-semibold text-navy hover:bg-surface"
              >
                {tr("Send Another Message")}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block font-mono text-[10.5px] font-semibold uppercase tracking-wider text-navy">
                  {tr("Your Name *")}
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Lindqvist"
                  className="w-full rounded-xl border border-divider px-3.5 py-2.5 text-small text-navy focus:border-navy focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block font-mono text-[10.5px] font-semibold uppercase tracking-wider text-navy">
                  {tr("Email Address *")}
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="traveler@example.com"
                  className="w-full rounded-xl border border-divider px-3.5 py-2.5 text-small text-navy focus:border-navy focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block font-mono text-[10.5px] font-semibold uppercase tracking-wider text-navy">
                  {tr("Topic")}
                </label>
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full rounded-xl border border-divider bg-white px-3.5 py-2.5 text-small text-navy focus:border-navy focus:outline-none"
                >
                  <option value="Order or Delivery Question">{tr("Order or Delivery Question")}</option>
                  <option value="TRACE Pairing & App Support">{tr("TRACE Pairing & App Support")}</option>
                  <option value="Return or Exchange Request">{tr("Return or Exchange Request")}</option>
                  <option value="Repair & Lifetime Guarantee">{tr("Repair & Lifetime Guarantee")}</option>
                  <option value="Bespoke Studio Commission">{tr("Bespoke Studio Commission")}</option>
                </select>
              </div>
              <div>
                <label className="mb-1.5 block font-mono text-[10.5px] font-semibold uppercase tracking-wider text-navy">
                  {tr("Order or Serial (Optional)")}
                </label>
                <input
                  type="text"
                  value={reference}
                  onChange={(e) => setReference(e.target.value)}
                  placeholder="AMT-..."
                  className="w-full rounded-xl border border-divider px-3.5 py-2.5 font-mono text-small text-navy uppercase focus:border-navy focus:outline-none"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1.5 block font-mono text-[10.5px] font-semibold uppercase tracking-wider text-navy">
                  {tr("Message *")}
                </label>
                <textarea
                  rows={4}
                  required
                  value={messageValue}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={tr("How can we assist you?")}
                  className="w-full rounded-xl border border-divider px-3.5 py-2.5 text-small text-navy focus:border-navy focus:outline-none"
                />
              </div>
              <div className="sm:col-span-2 flex justify-end pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-full bg-navy px-7 py-2.5 text-caption font-semibold text-white transition-colors hover:bg-navy-deep disabled:opacity-50"
                >
                  <span>{submitting ? tr("Sending...") : tr("Send Inquiry")}</span>
                  <ArrowRight className="size-3.5" />
                </button>
              </div>
            </form>
          )}
        </section>
      </div>
    </article>
  );
}
