// Figma "Tag" (119:213): Tone=Navy on dark cards, Tone=Light on white cards.
export default function Tag({ label, tone }: { label: string; tone: "navy" | "light" }) {
  return (
    <span
      className={`flex min-h-8 max-w-full items-center justify-center rounded-full px-3 py-1 text-center text-caption leading-tight ${
        tone === "navy" ? "bg-navy-deep text-white" : "bg-surface text-navy"
      }`}
    >
      {label}
    </span>
  );
}
