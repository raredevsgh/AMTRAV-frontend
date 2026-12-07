"use client";

import React, { createContext, useContext, useEffect, useSyncExternalStore } from "react";
import { en } from "./messages/en";
import { de } from "./messages/de";
import { es } from "./messages/es";
import { fr } from "./messages/fr";
import { it } from "./messages/it";
import { ja } from "./messages/ja";
import { ko } from "./messages/ko";
import { no } from "./messages/no";
import { zhHans } from "./messages/zh-hans";
import { zhHant } from "./messages/zh-hant";
import { ar } from "./messages/ar";
import { pt } from "./messages/pt";
import { nl } from "./messages/nl";
import { sv } from "./messages/sv";
import { da } from "./messages/da";
import { fi } from "./messages/fi";
import { ru } from "./messages/ru";
import { hi } from "./messages/hi";
import { tr as trLocale } from "./messages/tr";
import { pl } from "./messages/pl";

export type Locale =
  | "en"
  | "no"
  | "de"
  | "fr"
  | "es"
  | "it"
  | "ja"
  | "ko"
  | "zh-hans"
  | "zh-hant"
  | "ar"
  | "pt"
  | "nl"
  | "sv"
  | "da"
  | "fi"
  | "ru"
  | "hi"
  | "tr"
  | "pl";

export const LOCALES: Record<Locale, { label: string; flag: string }> = {
  en: { label: "English", flag: "🇺🇸" },
  no: { label: "Norsk", flag: "🇳🇴" },
  de: { label: "Deutsch", flag: "🇩🇪" },
  fr: { label: "Français", flag: "🇫🇷" },
  es: { label: "Español", flag: "🇪🇸" },
  it: { label: "Italiano", flag: "🇮🇹" },
  ja: { label: "日本語", flag: "🇯🇵" },
  ko: { label: "한국어", flag: "🇰🇷" },
  "zh-hans": { label: "简体中文", flag: "🇨🇳" },
  "zh-hant": { label: "繁體中文", flag: "🇹🇼" },
  ar: { label: "العربية", flag: "🇦🇪" },
  pt: { label: "Português", flag: "🇵🇹" },
  nl: { label: "Nederlands", flag: "🇳🇱" },
  sv: { label: "Svenska", flag: "🇸🇪" },
  da: { label: "Dansk", flag: "🇩🇰" },
  fi: { label: "Suomi", flag: "🇫🇮" },
  ru: { label: "Русский", flag: "🇷🇺" },
  hi: { label: "हिन्दी", flag: "🇮🇳" },
  tr: { label: "Türkçe", flag: "🇹🇷" },
  pl: { label: "Polski", flag: "🇵🇱" },
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const MESSAGES: Record<Locale, Record<string, any>> = {
  en,
  no,
  de,
  fr,
  es,
  it,
  ja,
  ko,
  "zh-hans": zhHans,
  "zh-hant": zhHant,
  ar,
  pt,
  nl,
  sv,
  da,
  fi,
  ru,
  hi,
  tr: trLocale,
  pl,
};

type PhraseBundle = Record<string, string>;
const BUNDLE_CACHE: Partial<Record<Locale, PhraseBundle>> = {};
const INFLIGHT_LOADS: Partial<Record<Locale, Promise<void>>> = {};
const bundleListeners = new Set<() => void>();
let bundleVersion = 0;

function subscribeBundle(callback: () => void) {
  bundleListeners.add(callback);
  return () => {
    bundleListeners.delete(callback);
  };
}

function getBundleSnapshot() {
  return bundleVersion;
}

function getBundleServerSnapshot() {
  return 0;
}

function ensureBundleLoaded(loc: Locale) {
  if (loc === "en" || BUNDLE_CACHE[loc]) return Promise.resolve();
  if (INFLIGHT_LOADS[loc]) return INFLIGHT_LOADS[loc];
  INFLIGHT_LOADS[loc] = import(`./bundles/${loc}.json`)
    .then((mod) => {
      BUNDLE_CACHE[loc] = (mod.default || mod) as PhraseBundle;
      bundleVersion += 1;
      bundleListeners.forEach((l) => l());
    })
    .catch(() => {
      BUNDLE_CACHE[loc] = {};
    })
    .finally(() => {
      delete INFLIGHT_LOADS[loc];
    });
  return INFLIGHT_LOADS[loc];
}

const listeners = new Set<() => void>();
let currentLocale: Locale = "en";

function getLocaleSnapshot(): Locale {
  if (typeof window === "undefined") return "en";
  try {
    const saved = localStorage.getItem("amortrav.locale") as Locale;
    if (saved && saved in MESSAGES) {
      currentLocale = saved;
      if (document?.documentElement) {
        document.documentElement.lang = saved;
        document.documentElement.dir = saved === "ar" ? "rtl" : "ltr";
      }
      return saved;
    }
  } catch {
    // Ignore
  }
  return currentLocale;
}

function getLocaleServerSnapshot(): Locale {
  return "en";
}

function subscribeLocale(callback: () => void) {
  listeners.add(callback);
  return () => {
    listeners.delete(callback);
  };
}

async function updateLocale(newLocale: Locale) {
  // Keep the current language visible until its phrase bundle is ready so a
  // language change never briefly renders the page with English fallbacks.
  await ensureBundleLoaded(newLocale);
  currentLocale = newLocale;
  try {
    localStorage.setItem("amortrav.locale", newLocale);
    document.cookie = `NEXT_LOCALE=${newLocale}; path=/; max-age=31536000; SameSite=Lax`;
    if (document?.documentElement) {
      document.documentElement.lang = newLocale;
      document.documentElement.dir = newLocale === "ar" ? "rtl" : "ltr";
    }
  } catch {
    // Ignore
  }
  listeners.forEach((l) => l());
}

interface I18nContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  messages: typeof en;
  t: (keyPath: string, fallback?: string, vars?: Record<string, string | number>) => string;
  tr: (text: string, vars?: Record<string, string | number>) => string;
}

const I18nContext = createContext<I18nContextType>({
  locale: "en",
  setLocale: () => {},
  messages: en,
  t: (_path, fallback) => fallback ?? _path,
  tr: (text) => text,
});

function interpolate(str: string, vars?: Record<string, string | number>): string {
  if (!vars) return str;
  let res = str;
  for (const [k, v] of Object.entries(vars)) {
    res = res.replaceAll(`{${k}}`, String(v));
  }
  return res;
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function translateTemplatedPhrase(text: string, bundle?: PhraseBundle) {
  if (!bundle) return undefined;
  for (const [source, translation] of Object.entries(bundle)) {
    if (!source.includes("{")) continue;
    const names: string[] = [];
    let pattern = "^";
    let cursor = 0;
    for (const match of source.matchAll(/\{([a-zA-Z0-9_]+)\}/g)) {
      const index = match.index ?? 0;
      pattern += escapeRegExp(source.slice(cursor, index)) + "([\\s\\S]*?)";
      names.push(match[1]);
      cursor = index + match[0].length;
    }
    pattern += escapeRegExp(source.slice(cursor)) + "$";
    const matched = new RegExp(pattern).exec(text);
    if (!matched) continue;
    const vars = Object.fromEntries(names.map((name, index) => [name, matched[index + 1]]));
    return interpolate(translation, vars);
  }
  return undefined;
}

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore(subscribeLocale, getLocaleSnapshot, getLocaleServerSnapshot);
  useSyncExternalStore(subscribeBundle, getBundleSnapshot, getBundleServerSnapshot);

  useEffect(() => {
    if (locale !== "en") {
      ensureBundleLoaded(locale);
    }
  }, [locale]);

  const currentMessages = (MESSAGES[locale] ?? en) as typeof en;
  const activeBundle = locale === "en" ? undefined : BUNDLE_CACHE[locale];

  const translatePhrase = (text: string, vars?: Record<string, string | number>): string => {
    if (!text) return text;
    if (locale === "en") return interpolate(text, vars);
    const localized = activeBundle?.[text];
    if (localized) return interpolate(localized, vars);
    const trimmed = text.trim();
    if (trimmed !== text && activeBundle?.[trimmed]) {
      return interpolate(activeBundle[trimmed], vars);
    }
    const templated = translateTemplatedPhrase(text, activeBundle);
    if (templated) return interpolate(templated, vars);
    return interpolate(text, vars);
  };

  const t = (keyPath: string, fallback?: string, vars?: Record<string, string | number>): string => {
    const parts = keyPath.split(".");
    let val: unknown = currentMessages;
    for (const part of parts) {
      if (val && typeof val === "object" && part in (val as Record<string, unknown>)) {
        val = (val as Record<string, unknown>)[part];
      } else {
        val = undefined;
        break;
      }
    }

    if (typeof val === "string") {
      return interpolate(val, vars);
    }

    let enVal: unknown = en;
    for (const part of parts) {
      if (enVal && typeof enVal === "object" && part in (enVal as Record<string, unknown>)) {
        enVal = (enVal as Record<string, unknown>)[part];
      } else {
        enVal = undefined;
        break;
      }
    }

    const baseText = typeof enVal === "string" ? enVal : fallback ?? keyPath;
    if (locale !== "en") {
      const fromBundle = activeBundle?.[baseText] ?? (fallback ? activeBundle?.[fallback] : undefined);
      if (fromBundle) return interpolate(fromBundle, vars);
    }
    return interpolate(baseText, vars);
  };

  return (
    <I18nContext.Provider
      value={{
        locale,
        setLocale: updateLocale,
        messages: currentMessages,
        t,
        tr: translatePhrase,
      }}
    >
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  return useContext(I18nContext);
}
