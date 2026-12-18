import { Globe } from "lucide-react";

export default function LanguageSwitcher({
  className = "",
  isNegative = false,
}: {
  className?: string;
  isNegative?: boolean;
  direction?: "down" | "up";
}) {
  return (
    <div aria-label="Website language: English (United Kingdom)" className={`inline-flex h-9 items-center gap-1.5 rounded-full px-2.5 text-caption font-semibold sm:px-3 ${isNegative ? "border border-white/25 bg-white/10 text-white" : "border border-line bg-surface/80 text-navy"} ${className}`}>
      <Globe aria-hidden="true" className={`size-3.5 ${isNegative ? "text-white/80" : "text-mid"}`} />
      <span aria-hidden="true" className="text-base leading-none">🇬🇧</span>
      <span className="hidden sm:inline">English (UK)</span>
    </div>
  );
}
