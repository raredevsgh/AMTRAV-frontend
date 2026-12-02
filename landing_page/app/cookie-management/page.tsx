"use client";

import React, { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowLeft, Cookie, ShieldCheck, Check, Sliders } from "lucide-react";
import { useI18n } from "@/lib/i18n/context";

interface CookiePreferences {
  essential: boolean;
  sessionCheckout: boolean;
  regionCurrency: boolean;
  analyticsTelemetry: boolean;
}

const DEFAULT_PREFS: CookiePreferences = {
  essential: true,
  sessionCheckout: true,
  regionCurrency: true,
  analyticsTelemetry: false,
};

const STORAGE_KEY = "amortrav.cookie_preferences";
let cachedRaw: string | null = null;
let cachedParsed: CookiePreferences = DEFAULT_PREFS;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot(): CookiePreferences {
  if (typeof window === "undefined") return DEFAULT_PREFS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    if (!raw) {
      cachedParsed = DEFAULT_PREFS;
      return cachedParsed;
    }
    const parsed = JSON.parse(raw);
    cachedParsed = { ...DEFAULT_PREFS, ...parsed, essential: true };
    return cachedParsed;
  } catch {
    return DEFAULT_PREFS;
  }
}

function getServerSnapshot(): CookiePreferences {
  return DEFAULT_PREFS;
}

export default function CookieManagementPage() {
  const { tr } = useI18n();
  const storedPrefs = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [draft, setDraft] = useState<CookiePreferences | null>(null);
  const [savedBanner, setSavedBanner] = useState(false);

  const prefs = draft ?? storedPrefs;

  const savePreferences = (next: CookiePreferences) => {
    setDraft(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...next, updatedAt: new Date().toISOString() }));
      listeners.forEach((l) => l());
    } catch {
      // ignore
    }
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 3500);
  };

  return (
    <article className="flex w-full flex-col gap-8 rounded-3xl bg-white p-6 shadow-card sm:p-10 xl:rounded-[32px] xl:p-14">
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
          <Link href="/cookies" className="hover:text-navy">{tr("Cookie Policy")}</Link>
          <span>/</span>
          <span className="font-semibold text-navy">{tr("Cookie Management")}</span>
        </div>
      </div>

      <header className="max-w-3xl space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full bg-navy/5 px-3 py-1 text-[11px] font-mono font-bold uppercase tracking-wider text-navy">
          <Sliders className="size-3.5 text-brand" />
          <span>{tr("Privacy Preference Center")}</span>
        </div>
        <h1 className="text-display-m font-bold text-navy sm:text-h1 tracking-tight">
          {tr("Cookie & Storage Management")}
        </h1>
        <p className="text-body-m text-mid sm:text-body leading-relaxed">
          {tr("AMORTRAV sets zero third-party advertising trackers. Manage which functional browser storage items this site uses to remember your shopping bag, currency, and language preferences.")}
        </p>
      </header>

      <div className="grid grid-cols-1 gap-4">
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-divider bg-surface/60 p-5 sm:flex-row sm:items-center">
          <div className="space-y-1 max-w-2xl">
            <div className="flex items-center gap-2">
              <ShieldCheck className="size-4 text-emerald-600" />
              <h2 className="text-small font-bold text-navy">{tr("Strictly Necessary Security & Cart Storage")}</h2>
              <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-mono font-bold uppercase text-emerald-800">
                {tr("Always Active")}
              </span>
            </div>
            <p className="text-caption text-mid">
              {tr("Required for pre-order bag persistence, duplicate checkout protection, and console authentication cookies.")}
            </p>
          </div>
          <div className="shrink-0">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-navy px-3.5 py-1.5 text-caption-m font-semibold text-white opacity-70 cursor-not-allowed">
              <Check className="size-3.5" />
              {tr("Enabled")}
            </span>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-divider bg-white p-5 sm:flex-row sm:items-center">
          <div className="space-y-1 max-w-2xl">
            <h2 className="text-small font-bold text-navy">{tr("Region, Currency & Language Preferences")}</h2>
            <p className="text-caption text-mid">
              {tr("Remembers your selected country, local currency (NOK, EUR, USD, GBP), and preferred display language across visits.")}
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={prefs.regionCurrency}
            onClick={() => setDraft({ ...prefs, regionCurrency: !prefs.regionCurrency })}
            className={`relative h-7 w-13 shrink-0 rounded-full transition-colors ${
              prefs.regionCurrency ? "bg-navy" : "bg-divider"
            }`}
          >
            <span
              className={`block size-5 rounded-full bg-white shadow-xs transition-transform ${
                prefs.regionCurrency ? "translate-x-7" : "translate-x-1"
              }`}
            />
          </button>
        </div>

        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-divider bg-white p-5 sm:flex-row sm:items-center">
          <div className="space-y-1 max-w-2xl">
            <div className="flex items-center gap-2">
              <Cookie className="size-4 text-brand" />
              <h2 className="text-small font-bold text-navy">{tr("First-Party Performance Diagnostics")}</h2>
            </div>
            <p className="text-caption text-mid">
              {tr("Optional aggregated, non-identifying diagnostics that help our engineering team verify 3D configurator rendering speed. Never shared with third-party ad networks.")}
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={prefs.analyticsTelemetry}
            onClick={() => setDraft({ ...prefs, analyticsTelemetry: !prefs.analyticsTelemetry })}
            className={`relative h-7 w-13 shrink-0 rounded-full transition-colors ${
              prefs.analyticsTelemetry ? "bg-navy" : "bg-divider"
            }`}
          >
            <span
              className={`block size-5 rounded-full bg-white shadow-xs transition-transform ${
                prefs.analyticsTelemetry ? "translate-x-7" : "translate-x-1"
              }`}
            />
          </button>
        </div>
      </div>

      {savedBanner && (
        <div className="flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-caption font-semibold text-emerald-800 animate-in fade-in duration-200">
          <Check className="size-4 text-emerald-600" />
          <span>{tr("Your privacy preferences have been saved locally on this browser.")}</span>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-divider pt-6">
        <Link href="/cookies" className="text-caption font-semibold text-brand hover:text-navy underline">
          {tr("Read full Cookie Policy")}
        </Link>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => savePreferences({ essential: true, sessionCheckout: true, regionCurrency: false, analyticsTelemetry: false })}
            className="rounded-full border border-divider px-5 py-2.5 text-caption font-semibold text-navy hover:bg-surface transition-colors"
          >
            {tr("Essential Only")}
          </button>
          <button
            type="button"
            onClick={() => savePreferences(prefs)}
            className="rounded-full bg-navy px-6 py-2.5 text-caption font-bold text-white hover:bg-navy-deep transition-colors"
          >
            {tr("Save Preferences")}
          </button>
          <button
            type="button"
            onClick={() => savePreferences({ essential: true, sessionCheckout: true, regionCurrency: true, analyticsTelemetry: true })}
            className="rounded-full bg-brand px-6 py-2.5 text-caption font-bold text-white hover:bg-navy transition-colors"
          >
            {tr("Accept All")}
          </button>
        </div>
      </div>
    </article>
  );
}
