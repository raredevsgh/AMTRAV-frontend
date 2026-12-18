const TIMEZONE_COUNTRIES: Record<string, string> = {
  "Africa/Accra": "GH",
  "Africa/Johannesburg": "ZA",
  "Europe/London": "GB",
  "Europe/Oslo": "NO",
  "Europe/Berlin": "DE",
  "Europe/Paris": "FR",
  "Europe/Rome": "IT",
  "Europe/Madrid": "ES",
  "Europe/Zurich": "CH",
  "Europe/Amsterdam": "NL",
  "Europe/Stockholm": "SE",
  "Europe/Copenhagen": "DK",
  "Europe/Warsaw": "PL",
  "Europe/Istanbul": "TR",
  "Asia/Tokyo": "JP",
  "Asia/Shanghai": "CN",
  "Asia/Seoul": "KR",
  "Asia/Hong_Kong": "HK",
  "Asia/Singapore": "SG",
  "Asia/Kolkata": "IN",
  "Asia/Dubai": "AE",
  "Asia/Riyadh": "SA",
  "Asia/Qatar": "QA",
  "Australia/Sydney": "AU",
  "Pacific/Auckland": "NZ",
  "America/Toronto": "CA",
  "America/New_York": "US",
  "America/Los_Angeles": "US",
  "America/Sao_Paulo": "BR",
  "America/Mexico_City": "MX",
};

export function resolveVisitorCountry(
  serverCountry: string | null | undefined,
  timeZone: string | undefined,
  language: string | undefined,
  supportedCountries: Record<string, unknown>,
): string | null {
  const fromServer = serverCountry?.toUpperCase();
  if (fromServer && Object.hasOwn(supportedCountries, fromServer)) return fromServer;

  const fromTimeZone = timeZone && TIMEZONE_COUNTRIES[timeZone];
  if (fromTimeZone && Object.hasOwn(supportedCountries, fromTimeZone)) return fromTimeZone;

  const localeRegion = language?.match(/[-_]([A-Za-z]{2})(?:$|[-_])/i)?.[1]?.toUpperCase();
  if (localeRegion && Object.hasOwn(supportedCountries, localeRegion)) return localeRegion;
  return null;
}
