import Link from "next/link";
import { ArrowRight, MapPin, PackageCheck, ShieldCheck, Wrench } from "lucide-react";

const PLANNED = [
  { title: "Product registration", description: "Registration and digital product records are being developed.", href: "/services/registration", icon: ShieldCheck },
  { title: "Repairs and care", description: "Repair coverage, locations and service terms have not yet been confirmed.", href: "/services/repairs", icon: Wrench },
  { title: "Order updates", description: "Orders and shipment tracking are not available while products are in development.", href: "/services/tracking", icon: PackageCheck },
  { title: "Retail locations", description: "No AMORTRAV retail locations are currently confirmed.", href: "/services/stores", icon: MapPin },
];

export default function ServicesContent() {
  return (
    <article className="flex w-full flex-col gap-8 rounded-3xl bg-white px-6 py-8 shadow-card sm:px-10 sm:py-12 xl:rounded-[32px] xl:px-14 xl:py-14">
      <header className="max-w-3xl space-y-3 border-b border-divider pb-8">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">AMORTRAV · Development update</span>
        <h1 className="text-display-m font-bold tracking-tight text-navy sm:text-h1">Services are being prepared.</h1>
        <p className="text-body-m leading-relaxed text-mid sm:text-body">AMORTRAV luggage and connected travel concepts are in development. Product registration, orders, repairs and retail services are not yet available.</p>
      </header>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {PLANNED.map(({ title, description, href, icon: Icon }) => (
          <Link key={title} href={href} className="group flex min-h-40 flex-col justify-between rounded-2xl border border-divider bg-surface/30 p-5 transition-colors hover:border-brand hover:bg-white focus-visible:outline-2 focus-visible:outline-brand">
            <div className="flex size-10 items-center justify-center rounded-xl bg-navy/5 text-navy"><Icon aria-hidden="true" className="size-5" /></div>
            <div className="mt-5"><h2 className="font-semibold text-navy">{title}</h2><p className="mt-1 text-small leading-relaxed text-mid">{description}</p><span className="mt-3 inline-flex items-center gap-1 text-caption font-semibold text-brand">Read status <ArrowRight aria-hidden="true" className="size-3.5 transition-transform group-hover:translate-x-1" /></span></div>
          </Link>
        ))}
      </div>
      <p className="text-caption text-mid">London is an intended brand destination. No London office, shop or service centre is confirmed.</p>
    </article>
  );
}
