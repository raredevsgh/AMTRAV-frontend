"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import { GET_THE_APP_HREF } from "./nav";
import { useI18n } from "@/lib/i18n/context";
import { useRegion } from "@/lib/region";
import CurrencySwitcher from "./CurrencySwitcher";
import LanguageSwitcher from "./LanguageSwitcher";

export default function MobileMenu({ isNegative = false }: { isNegative?: boolean }) {
  const pathname = usePathname();
  return <NavigationMenu key={pathname} pathname={pathname} isNegative={isNegative} />;
}

// A route change resets local menu state, including browser back/forward navigation.
function NavigationMenu({ pathname, isNegative = false }: { pathname: string; isNegative?: boolean }) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => setOpen(false), []);

  return (
    <>
      <button
        ref={trigger}
        type="button"
        aria-label="Open menu"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(true)}
        className={`flex size-9 sm:size-11 shrink-0 items-center justify-center rounded-full transition-all duration-200 active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
          isNegative
            ? "border border-white/25 bg-white/10 text-white hover:bg-white/20 shadow-xs"
            : "bg-surface hover:bg-stale/40 text-navy"
        }`}
      >
        <Image
          src="/icons/menu.svg"
          alt=""
          width={20}
          height={20}
          loading="eager"
          className={`transition-transform duration-200 ${open ? "scale-90 opacity-75" : ""} ${isNegative ? "brightness-0 invert" : ""}`}
        />
      </button>
      {open && createPortal(
        <NavigationDialog pathname={pathname} close={close} restoreFocus={() => trigger.current?.focus()} isNegative={isNegative} />,
        document.body,
      )}
    </>
  );
}

function NavigationDialog({ pathname, close, restoreFocus, isNegative = false }: {
  pathname: string;
  close: () => void;
  restoreFocus: () => void;
  isNegative?: boolean;
}) {
  const { t, tr } = useI18n();
  const { currency, country } = useRegion();
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const focusReturn = useRef(restoreFocus);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [isClosing, setIsClosing] = useState(false);

  const requestClose = useCallback(() => {
    if (isClosing) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      close();
      return;
    }
    setIsClosing(true);
    closeTimer.current = setTimeout(() => {
      close();
    }, 230);
  }, [close, isClosing]);

  const links = [
    { href: "/features", label: t("nav.features", "Features") },
    { href: "/how-it-works", label: t("nav.how", "How it works") },
    { href: "/for-brands", label: t("nav.brands", "For brands") },
    { href: "/shop", label: t("nav.shop", "Shop now") },
    { href: "/customise", label: tr("AMTRAV UNIQUE Studio"), badge: "3D" },
    { href: "/services", label: tr("Client Services") },
  ];

  useEffect(() => {
    const element = dialog.current;
    const returnFocus = focusReturn.current;
    const overflow = document.body.style.overflow;
    const desktop = matchMedia("(min-width: 1280px)");
    if (desktop.matches) {
      close();
      return;
    }
    // Native modal dialogs provide top-layer stacking, background inertness and tab containment.
    element?.showModal();
    closeButton.current?.focus();
    document.body.style.overflow = "hidden";
    const onResize = () => { if (desktop.matches) close(); };
    desktop.addEventListener("change", onResize);
    return () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
      desktop.removeEventListener("change", onResize);
      element?.close();
      document.body.style.overflow = overflow;
      returnFocus();
    };
  }, [close]);

  return (
    <dialog
      ref={dialog}
      id="mobile-menu"
      aria-labelledby="mobile-menu-title"
      data-closing={isClosing ? "true" : undefined}
      onKeyDown={(event) => {
        if (event.key !== "Tab") return;
        const controls = event.currentTarget.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }}
      onCancel={(event) => { event.preventDefault(); requestClose(); }}
      onClick={(event) => { if (event.target === event.currentTarget) requestClose(); }}
      className={`mobile-menu-sheet fixed inset-0 m-0 z-50 h-dvh max-h-none w-screen max-w-none border-0 p-0 backdrop:bg-transparent open:flex open:flex-col overflow-y-auto transition-colors ${
        isNegative ? "bg-[#061533] text-white" : "bg-[#F4F6F8] text-navy"
      }`}
    >
      <div className="flex min-h-dvh w-full flex-col justify-between px-5 pt-[max(16px,env(safe-area-inset-top))] pb-[max(20px,env(safe-area-inset-bottom))]">
        {/* Top Header Bar */}
        <div
          className={`mobile-menu-header flex items-center justify-between rounded-full px-5 py-3 shadow-xs border transition-colors ${
            isNegative ? "bg-[#0B1B3D] border-white/15" : "bg-white border-gray-100"
          }`}
        >
          <p id="mobile-menu-title" className="sr-only">Navigation menu</p>
          <Link
            href="/"
            onClick={(e) => {
              if (pathname === "/") {
                e.preventDefault();
                requestClose();
              }
            }}
            className="relative h-6 w-[116px] shrink-0 rounded-sm transition-transform duration-150 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
          >
            <Image
              src="/img/logo.png"
              alt="AMORTRAV"
              fill
              sizes="116px"
              className={`object-contain ${isNegative ? "brightness-0 invert" : ""}`}
            />
          </Link>
          <button
            ref={closeButton}
            type="button"
            aria-label="Close menu"
            onClick={requestClose}
            className={`mobile-menu-close flex size-10 shrink-0 items-center justify-center rounded-full transition-all duration-200 active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
              isNegative
                ? "bg-white/10 hover:bg-white/20 text-white border border-white/20"
                : "bg-surface hover:bg-slate-200 text-navy"
            }`}
          >
            <Image
              src="/icons/close.svg"
              alt=""
              width={16}
              height={16}
              className={`transition-transform duration-200 ${isClosing ? "rotate-90 scale-75" : ""} ${isNegative ? "brightness-0 invert" : ""}`}
            />
          </button>
        </div>

        {/* Staggered Links List */}
        <nav aria-label={t("nav.mobile", "Mobile navigation")} className="my-auto flex flex-col py-6">
          {links.map(({ href, label, badge }, index) => {
            const isShop = href === "/shop";
            const isActive = pathname === href;
            const itemStyle = {
              "--item-delay": `${75 + index * 48}ms`,
            } as CSSProperties;
            return (
              <Link
                key={href}
                href={href}
                style={itemStyle}
                onClick={(e) => {
                  if (isActive) {
                    e.preventDefault();
                    requestClose();
                  } else {
                    setIsClosing(true);
                  }
                }}
                aria-current={isActive ? "page" : undefined}
                className={`mobile-menu-link group flex items-center justify-between border-b py-4 text-[20px] font-bold transition-all duration-200 active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-brand ${
                  isNegative
                    ? `border-white/15 hover:text-sky ${isActive ? "text-sky" : "text-white"}`
                    : `border-[#E2E8F0] hover:text-brand ${isActive ? "text-brand" : "text-navy"}`
                }`}
              >
                <div className="flex items-center gap-2.5 transition-transform duration-200 group-hover:translate-x-1">
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className={`size-2 rounded-full ${isNegative ? "bg-sky" : "bg-brand"}`}
                    />
                  )}
                  <span>{label}</span>
                  {badge && (
                    <span
                      className={`rounded-full px-2 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider border ${
                        isNegative
                          ? "bg-sky/20 text-sky border-sky/30"
                          : "bg-navy/5 text-brand border-brand/20"
                      }`}
                    >
                      {badge}
                    </span>
                  )}
                </div>
                {/* Fixed-width icon slot for vertical alignment */}
                <div className="flex size-7 shrink-0 items-center justify-center transition-transform duration-200 group-hover:translate-x-1 group-active:translate-x-1.5">
                  {isShop ? (
                    <Image
                      src="/icons/shop-cart.svg"
                      alt=""
                      width={22}
                      height={22}
                      className={isNegative ? "brightness-0 invert opacity-90" : "opacity-80"}
                    />
                  ) : (
                    <Image
                      src="/icons/chevron.svg"
                      alt=""
                      width={16}
                      height={16}
                      className={isNegative ? "brightness-0 invert opacity-75" : "opacity-60"}
                    />
                  )}
                </div>
              </Link>
            );
          })}
        </nav>

        {/* Bottom CTA, Region & Footer */}
        <div className="flex flex-col items-center gap-3 pt-4">
          <div
            style={{ "--dock-delay": "345ms" } as CSSProperties}
            className={`mobile-menu-dock flex w-full items-center justify-between gap-3 rounded-2xl p-3 border shadow-xs transition-colors ${
              isNegative ? "bg-[#0B1B3D] border-white/15" : "bg-white border-divider"
            }`}
          >
            <div className="flex flex-col text-left">
              <span
                className={`text-[10px] font-mono font-bold uppercase tracking-wider ${
                  isNegative ? "text-blue-pale/70" : "text-mid"
                }`}
              >
                {tr("Currency & Region")}
              </span>
              <span className={`text-xs font-bold ${isNegative ? "text-white" : "text-navy"}`}>
                {currency.code} ({currency.symbol}) · {country.name}
              </span>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <CurrencySwitcher isNegative={isNegative} direction="up" />
              <LanguageSwitcher isNegative={isNegative} direction="up" />
            </div>
          </div>

          <Link
            href={GET_THE_APP_HREF}
            onClick={requestClose}
            style={{ "--dock-delay": "400ms" } as CSSProperties}
            className={`mobile-menu-dock group flex h-13 w-full items-center justify-center gap-2 rounded-full text-base font-semibold shadow-sm transition-all duration-200 hover:opacity-95 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 ${
              isNegative
                ? "bg-sky text-navy font-bold hover:bg-sky/90 focus-visible:outline-sky"
                : "bg-brand text-white focus-visible:outline-brand"
            }`}
          >
            <span>{t("nav.joinShort", "Join the list")}</span>
            <Image
              src="/icons/arrow-white.svg"
              alt=""
              width={16}
              height={16}
              className={`transition-transform duration-200 group-hover:translate-x-1 ${isNegative ? "brightness-0" : ""}`}
            />
          </Link>
          <p
            style={{ "--dock-delay": "450ms" } as CSSProperties}
            className={`mobile-menu-dock text-caption ${isNegative ? "text-blue-pale/60" : "text-mid"}`}
          >
            ©2026 Amortrav
          </p>
        </div>
      </div>
    </dialog>
  );
}
