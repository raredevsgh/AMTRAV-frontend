"use client";

// useCart removed – cart icon is rendered via ShopLink
import CurrencySwitcher from "./CurrencySwitcher";
import LanguageSwitcher from "./LanguageSwitcher";
import { ShopLink } from "./SiteNav";
import Link from "next/link";
import { useI18n } from "@/lib/i18n/context";

export default function HeaderActions({
  isNegative = false,
}: {
  isMobile?: boolean;
  isNegative?: boolean;
}) {
  const { t } = useI18n();

  return (
    <div className="flex shrink-0 items-center gap-2 xl:gap-2.5">
      <CurrencySwitcher isNegative={isNegative} />
      <LanguageSwitcher isNegative={isNegative} />
      <ShopLink isNegative={isNegative} />
      <Link
        href="/about"
        className="flex h-11 shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-brand px-5 text-btn font-semibold text-white shadow-md hover:bg-navy-deep transition-all duration-200 active:scale-95"
      >
        <span>{t("nav.joinShort", "Our story")}</span>
      </Link>
    </div>
  );
}
