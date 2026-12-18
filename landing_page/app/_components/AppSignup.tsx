import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function AppSignup() {
  return (
    <section className="flex flex-col gap-5 rounded-3xl bg-navy px-6 py-8 text-white sm:flex-row sm:items-center sm:justify-between sm:px-10 sm:py-10 xl:rounded-[32px] xl:px-14">
      <div className="max-w-2xl"><span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-sky">A considered journey takes time</span><h2 className="mt-2 text-h2-m font-bold sm:text-h2">AMORTRAV is in development.</h2><p className="mt-2 text-small leading-relaxed text-white/75">Product details, launch timing and customer services will be shared when they are confirmed.</p></div>
      <Link href="/about" className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-white px-5 py-3 text-caption font-semibold text-navy transition-colors hover:bg-blue-pale focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky">Our story<ArrowRight aria-hidden="true" className="size-4" /></Link>
    </section>
  );
}
