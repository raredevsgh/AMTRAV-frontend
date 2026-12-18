"use client";

import Link from "next/link";
import { ShieldCheck, KeyRound, Package, Wrench, MapPin, Plane, ArrowRight } from "lucide-react";
import { useI18n } from "@/lib/i18n/context";

const SERVICES = [
  {
    title: "Luggage Registration",
    subtitle: "Planned service",
    description: "Explore the proposed bag registration experience. Registration and guarantee terms will be confirmed before launch.",
    href: "/services/registration",
    icon: ShieldCheck,
    badge: "Preview",
  },
  {
    title: "TSA Lock Setup Tutorial",
    subtitle: "Interactive Combination Simulator",
    description: "Explore an interactive combination lock guide. Follow the instructions supplied with any finished product.",
    href: "/services/lock-tutorial",
    icon: KeyRound,
    badge: "Interactive",
  },
  {
    title: "Order & Return Tracking",
    subtitle: "Planned service",
    description: "Order tracking will be available when verified orders and delivery partners are in place.",
    href: "/services/tracking",
    icon: Package,
    badge: "Preview",
  },
  {
    title: "Official Repair Portal",
    subtitle: "Service planning",
    description: "Repair arrangements and coverage are being developed. Contact the team for current support options.",
    href: "/services/repairs",
    icon: Wrench,
    badge: "Planned",
  },
  {
    title: "Boutique Store Locator",
    subtitle: "Locations pending confirmation",
    description: "See proposed retail locations. Addresses and opening hours will be shared once confirmed.",
    href: "/services/stores",
    icon: MapPin,
    badge: "Proposed",
  },
  {
    title: "Airline Compatibility Matrix",
    subtitle: "Size guidance",
    description: "Compare proposed dimensions, then check your airline’s latest cabin baggage rules before travel.",
    href: "/shop",
    icon: Plane,
    badge: "Guide",
  },
];

export default function ServicesContent() {
  const { tr } = useI18n();

  return (
    <article className="flex w-full flex-col gap-10 rounded-3xl bg-white px-6 py-8 shadow-card sm:px-10 sm:py-12 xl:rounded-[32px] xl:px-14 xl:py-14">
      <div className="border-b border-divider pb-8">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-mid">
          {tr("Client Concierge & Care")}
        </span>
        <h1 className="text-display-m font-bold text-navy md:text-h1 mt-1">
          {tr("AMORTRAV Services & Support")}
        </h1>
        <p className="mt-2 text-small text-mid max-w-2xl">
          {tr("Explore the support experiences AMORTRAV is developing, from bag registration and lock guidance to future repair and retail services.")}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((srv) => {
          const Icon = srv.icon;
          return (
            <Link
              key={srv.title}
              href={srv.href}
              className="group flex flex-col justify-between rounded-3xl border border-divider bg-surface/30 p-6 transition-all hover:border-navy hover:bg-white hover:shadow-card"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex size-12 items-center justify-center rounded-2xl bg-navy/5 text-navy group-hover:bg-navy group-hover:text-white transition-colors">
                    <Icon className="size-6" />
                  </div>
                  <span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-navy border border-divider">
                    {tr(srv.badge)}
                  </span>
                </div>

                <div>
                  <h2 className="text-h3-m font-bold text-navy group-hover:text-brand transition-colors">
                    {tr(srv.title)}
                  </h2>
                  <p className="text-caption font-semibold text-mid mt-0.5">{tr(srv.subtitle)}</p>
                  <p className="text-caption text-mid mt-2 leading-relaxed">
                    {tr(srv.description)}
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-divider flex items-center justify-between text-caption font-semibold text-navy group-hover:text-brand">
                <span>{tr("Access Portal")}</span>
                <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          );
        })}
      </div>
    </article>
  );
}
