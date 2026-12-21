import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ACCESSORIES_CATALOG, CATALOG, type ShopProduct } from "@/lib/shop";
import { useI18n } from "@/lib/i18n";
import LuggageFinishVisual from "../LuggageFinishVisual";

const tag = ACCESSORIES_CATALOG.find((item) => item.sku === "accessory-leather-tag")!;

function featureExplanation(feature: string) {
  if (/weight|weigh/i.test(feature)) return "Integrated weight feedback is one of the travel problems the team aims to address.";
  if (/trace|gps|location|tracking|connected|bluetooth|journey/i.test(feature)) return "The design explores ways to keep travellers informed about their case throughout a journey.";
  if (/lock|security|biometric|privacy|anti-theft/i.test(feature)) return "Security is part of the proposed product direction; the final mechanism and testing are pending.";
  if (/wheel|handle|steering|grip/i.test(feature)) return "Movement and handling are being considered alongside the case's exterior design.";
  if (/divider|packing|compression|organis/i.test(feature)) return "The proposed layout considers how belongings could be arranged and kept in place.";
  if (/shell|aluminium|polycarbonate|material/i.test(feature)) return "The material and finish shown here are part of the current design preview.";
  return "This is a proposed design detail. Its final form and availability remain to be confirmed.";
}

function featureTitle(feature: string) {
  if (/airline.*compliant/i.test(feature)) return "Cabin size target";
  if (/lock|security|biometric|anti-theft/i.test(feature)) return "Security hardware concept";
  if (/wheel|handle|steering|grip/i.test(feature)) return "Movement and handling";
  if (/divider|packing|compression|organis/i.test(feature)) return "Interior organisation";
  if (/weight|weigh/i.test(feature)) return "Weight management concept";
  if (/trace|gps|location|tracking|connected|bluetooth|journey/i.test(feature)) return "Connected travel concept";
  if (/shell|aluminium|polycarbonate|material/i.test(feature)) return "Shell and material direction";
  if (/guarantee|warranty/i.test(feature)) return "Care and warranty planning";
  return feature;
}

export function ProductFeatures({ product }: { product: ShopProduct }) {
  const { tr } = useI18n();
  const features = product.features.slice(0, 4);
  if (!features.length) return null;

  return (
    <section className="border-t border-divider pt-7" aria-labelledby="product-features">
      <h2 id="product-features" className="text-body-m font-semibold text-navy">{tr("Key elements")}</h2>
      <div className="mt-5 grid gap-x-5 gap-y-7 sm:grid-cols-2">
        {features.map((feature) => <div key={feature} className="border-t border-divider pt-3"><h3 className="text-caption font-semibold text-navy">{tr(featureTitle(feature))}</h3><p className="mt-2 text-caption leading-relaxed text-mid">{tr(featureExplanation(feature))}</p></div>)}
      </div>
      <p className="mt-5 text-caption leading-relaxed text-mid">{tr("These are proposed details; final features and materials remain to be confirmed.")}</p>
    </section>
  );
}

export function InteriorPreview() {
  const { tr } = useI18n();
  const [view, setView] = useState<"empty" | "packed">("empty");
  return (
    <section data-product-reveal className="overflow-hidden bg-[#f7f6f4]" aria-labelledby="interior-preview">
      <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-8">
        <div><p className="font-mono text-[10px] uppercase tracking-[.18em] text-mid">{tr("Inside the concept")}</p><h2 id="interior-preview" className="mt-1 text-h3-m font-semibold text-navy">{tr("Interior layout preview")}</h2></div>
        <div className="inline-flex rounded-full border border-divider bg-white p-1" aria-label={tr("Interior view")}>
          {(["empty", "packed"] as const).map((option) => <button key={option} type="button" aria-pressed={view === option} onClick={() => setView(option)} className={`rounded-full px-5 py-2 text-caption font-semibold ${view === option ? "bg-navy text-white" : "text-mid"}`}>{tr(option === "empty" ? "Open case" : "Packing idea")}</button>)}
        </div>
      </div>
      <div className="relative aspect-square w-full overflow-hidden"><Image data-product-depth src={view === "empty" ? "/images/trace/case-interior-open.png" : "/images/trace/case-interior-packed.png"} alt={tr(view === "empty" ? "Photoreal concept of the open suitcase interior" : "Photoreal suggested packing arrangement inside the suitcase")} fill sizes="(min-width: 1024px) 55vw, 100vw" className="scale-[1.08] object-cover" /></div>
      <p className="px-5 py-4 text-caption leading-relaxed text-mid sm:px-8">{tr("Illustrative design preview. Final interior construction and packing capacity are pending confirmation.")}</p>
    </section>
  );
}

export function ProductPersonalisation({ onEnquire }: { onEnquire: (selection: string) => void }) {
  const { tr } = useI18n();
  const [selected, setSelected] = useState(tag.swatches[0]);
  const [initials, setInitials] = useState("");
  return (
    <section data-product-reveal className="grid overflow-hidden rounded-[28px] border border-divider bg-white lg:grid-cols-2" aria-labelledby="personalisation-title">
      <div className="relative min-h-[320px] bg-surface sm:min-h-[440px]"><Image src={selected.image || tag.image} alt={`${tag.name} concept in ${selected.name}`} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" /><span className="absolute bottom-4 left-4 rounded-full bg-white/95 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-navy">{tr("Accessory concept preview")}</span></div>
      <div className="p-7 sm:p-10">
        <p className="font-mono text-[11px] uppercase tracking-[.18em] text-brand">{tr("Make it yours")}</p>
        <h2 id="personalisation-title" className="mt-2 text-h2-m font-bold text-navy sm:text-h2">{tr("Personalised leather tag & charms")}</h2>
        <p className="mt-4 text-body-m leading-relaxed text-mid">{tr("Explore a matching tag finish and a short monogram for your case. Charm designs, materials and availability are still being developed.")}</p>
        <fieldset className="mt-6"><legend className="mb-3 text-caption font-semibold text-navy">{tr("Tag finish")} · {tr(selected.name)}</legend><div className="flex gap-3">{tag.swatches.map((swatch) => <button key={swatch.name} type="button" onClick={() => setSelected(swatch)} title={tr(swatch.name)} aria-label={`${tr("Tag finish")}: ${tr(swatch.name)}`} aria-pressed={selected.name === swatch.name} className={`flex size-11 items-center justify-center rounded-full border-2 ${selected.name === swatch.name ? "border-brand ring-2 ring-brand/20" : "border-divider"}`}><span className="size-8 rounded-full border border-black/10" style={{ backgroundColor: swatch.color }} /></button>)}</div></fieldset>
        <label htmlFor="tag-initials" className="mt-6 block text-caption font-semibold text-navy">{tr("Monogram preview")}</label>
        <div className="mt-2 flex max-w-xs items-center gap-3"><input id="tag-initials" type="text" autoComplete="off" maxLength={3} value={initials} onChange={(event) => setInitials(event.target.value.replace(/[^\p{L}]/gu, "").toUpperCase())} placeholder={tr("Up to 3 letters")} className="min-h-12 min-w-0 flex-1 rounded-xl border border-divider px-4 text-caption text-navy focus:border-brand focus:outline-none" /><span aria-live="polite" className="flex size-12 shrink-0 items-center justify-center rounded-lg border border-divider font-serif font-bold tracking-wider text-navy" style={{ backgroundColor: selected.color, color: selected.color === "#1a1a1a" || selected.color === "#1d3356" ? "white" : "#fffaf2" }}>{initials || "·"}</span></div>
        <p className="mt-3 text-caption text-mid">{tr("Preview only. The final tag and monogram options will be confirmed with you.")}</p>
        <div className="mt-7 flex flex-wrap gap-3"><button type="button" onClick={() => onEnquire(`${selected.name}${initials ? ` · ${initials}` : ""}`)} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-navy px-5 py-3 text-caption font-semibold text-white hover:bg-navy-deep">{tr("Ask about this option")}<ArrowRight className="size-4" /></button><Link href={`/shop/${tag.sku}`} className="inline-flex min-h-12 items-center gap-2 rounded-full border border-divider px-5 py-3 text-caption font-semibold text-navy hover:border-brand">{tr("View accessory concept")}</Link></div>
      </div>
    </section>
  );
}

export function RelatedProducts({ product }: { product: ShopProduct }) {
  const { tr } = useI18n();
  const isCase = product.category === "Luggage" || product.category === "Bundles";
  const accessorySkus = ["accessory-leather-tag", "accessory-compression-cubes", "accessory-passport-wallet", "accessory-luxury-pouch"];
  const accessories = accessorySkus.map((sku) => ACCESSORIES_CATALOG.find((item) => item.sku === sku)).filter((item): item is ShopProduct => item !== undefined && item.sku !== product.sku);
  const candidates = isCase
    ? [...CATALOG.filter((item) => item.sku.startsWith(`${product.collection.toLowerCase()}-`) && item.sku !== product.sku).slice(0, 2), ...accessories]
    : [...accessories, ...CATALOG.filter((item) => item.sku === "essential-cabin-55")];
  const related = candidates.slice(0, 4);
  return <section data-product-reveal className="rounded-[28px] border border-divider bg-white p-7 sm:p-10" aria-labelledby="related-products"><div className="flex flex-wrap items-end justify-between gap-4"><div><p className="font-mono text-[11px] uppercase tracking-[.18em] text-brand">{tr("Explore the range")}</p><h2 id="related-products" className="mt-2 text-h2-m font-bold text-navy sm:text-h2">{tr("Related concepts")}</h2></div><Link href="/shop" className="inline-flex items-center gap-2 text-caption font-semibold text-navy hover:text-brand">{tr("View all concepts")}<ArrowRight className="size-4" /></Link></div><div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{related.map((item) => <Link key={item.sku} href={`/shop/${item.sku}`} className="group min-w-0 overflow-hidden rounded-2xl border border-divider transition-colors hover:border-brand"><div className="relative aspect-square bg-surface">{item.category === "Luggage" || item.category === "Bundles" ? <div className="absolute inset-4 transition-transform group-hover:scale-105"><LuggageFinishVisual color={item.swatches[0]?.color || "#b4b7ba"} name={item.name} count={item.category === "Bundles" ? 2 : 1} /></div> : <Image src={item.image} alt={`${item.name} concept render`} fill sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 100vw" className="object-contain p-4 transition-transform group-hover:scale-105" />}</div><div className="p-4"><p className="font-mono text-[10px] uppercase tracking-wider text-brand">{tr(item.collection)}</p><h3 className="mt-1 text-caption font-semibold text-navy">{tr(item.name)}</h3><span className="mt-3 inline-flex items-center gap-1 text-caption text-mid">{tr("Explore concept")}<ArrowRight className="size-3.5" /></span></div></Link>)}</div></section>;
}
