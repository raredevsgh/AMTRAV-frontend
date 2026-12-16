import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function LaunchNotice({ title, description }: { title: string; description: string }) {
  return (
    <article className="mx-auto flex w-full max-w-6xl flex-col gap-8 rounded-3xl bg-white px-6 py-8 shadow-card sm:px-10 sm:py-12 xl:rounded-[32px] xl:px-14 xl:py-14">
      <div className="flex flex-wrap items-center gap-2 text-caption text-mid"><Link href="/" className="hover:text-navy">Home</Link><span>/</span><Link href="/services" className="hover:text-navy">Services</Link><span>/</span><span className="font-semibold text-navy">{title}</span></div>
      <header className="max-w-3xl space-y-3"><span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">AMORTRAV · In development</span><h1 className="text-display-m font-bold tracking-tight text-navy sm:text-h1">{title}</h1><p className="text-body-m leading-relaxed text-mid sm:text-body">{description}</p></header>
      <section className="max-w-3xl rounded-2xl border border-divider bg-surface/60 p-6 sm:p-8"><h2 className="text-h3-m font-bold text-navy">Details are being confirmed</h2><p className="mt-2 text-small leading-relaxed text-mid">AMORTRAV is not accepting product orders or service requests through this page. Confirmed service availability and instructions will be published before launch.</p></section>
      <Link href="/" className="inline-flex w-fit items-center gap-2 text-caption font-semibold text-navy underline underline-offset-4 hover:text-brand"><ArrowLeft className="size-4" />Back to AMORTRAV</Link>
      <Link href="/about" className="inline-flex w-fit items-center gap-2 text-caption font-semibold text-navy underline underline-offset-4 hover:text-brand">Read about the AMORTRAV vision<ArrowRight className="size-4" /></Link>
    </article>
  );
}
