"use client";

import Image from "next/image";
import Link from "next/link";
import Button from "./Button";
import { useI18n } from "@/lib/i18n/context";

export default function PageHeader({
  page,
  title,
  intro,
  introMobile = intro,
  media,
  mediaAlt,
  crop = false,
  action,
}: {
  page: string;
  title: React.ReactNode;
  intro: string;
  introMobile?: string;
  media: string;
  mediaAlt: string;
  crop?: boolean;
  action?: { label: string; href: string };
}) {
  const { tr } = useI18n();
  const resolvedTitle = typeof title === "string" ? tr(title) : title;

  return (
    <section className="flex flex-col gap-5 px-2 pt-5 pb-3 xl:flex-row xl:items-center xl:gap-16 xl:px-14 xl:pt-10 xl:pb-12">
      <div data-stagger className="flex w-full flex-col items-start gap-3.5 xl:max-w-[560px] xl:min-w-0 xl:flex-1 xl:gap-5">
        <nav data-enter aria-label="Breadcrumb" className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 text-caption-m xl:text-caption">
          <Link href="/" className="rounded-sm text-mid transition-colors duration-200 hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">
            {tr("Home")}
          </Link>
          <span className="text-light-white" aria-hidden>
            /
          </span>
          <span className="text-navy" aria-current="page">
            {tr(page)}
          </span>
        </nav>
        <h1 data-enter="settle" className="text-h1-m font-bold text-navy xl:text-h1">
          {resolvedTitle}
        </h1>
        <p data-enter className="text-small text-mid xl:hidden">
          {tr(introMobile)}
        </p>
        <p data-enter className="hidden text-body text-mid xl:block">
          {tr(intro)}
        </p>
        {action && (
          <>
            <div data-enter className="xl:hidden">
              <Button href={action.href} label={tr(action.label)} size="s" />
            </div>
            <div data-enter className="hidden xl:block">
              <Button href={action.href} label={tr(action.label)} />
            </div>
          </>
        )}
      </div>
      <div
        data-enter="settle"
        className="relative h-[200px] w-full shrink-0 overflow-hidden rounded-[20px] [--motion-delay:160ms] xl:h-80 xl:w-[560px] xl:rounded-[28px]"
      >
        {crop ? (
          <Image
            src={media}
            alt={tr(mediaAlt)}
            width={1536}
            height={1024}
            sizes="(min-width: 1280px) 940px, 100vw"
            preload
            className="absolute top-[-17.81%] left-[0.06%] h-[158.78%] w-[165.62%] max-w-none xl:top-[-15.52%] xl:left-[-1.07%] xl:h-[160.39%] xl:w-[167.29%]"
          />
        ) : (
          <Image src={media} alt={tr(mediaAlt)} fill sizes="(min-width: 1280px) 560px, 100vw" preload className="object-cover" />
        )}
      </div>
    </section>
  );
}
