"use client";

import { useI18n } from "@/lib/i18n/context";

// Figma "Status" (123:302): feature availability pill. The design labels the roadmap state "Planned".
export default function StatusPill({ live, onSurface = false }: { live: boolean; onSurface?: boolean }) {
  const { tr } = useI18n();
  return (
    <span
      className={`flex min-h-[26px] max-w-full shrink items-center justify-center rounded-full px-2.5 py-1 text-center leading-tight font-bold ${
        live ? "bg-blue-pale text-caption text-brand" : `${onSurface ? "bg-white" : "bg-surface"} text-caption-m text-mid`
      }`}
    >
      {live ? tr("Live") : tr("Planned")}
    </span>
  );
}
