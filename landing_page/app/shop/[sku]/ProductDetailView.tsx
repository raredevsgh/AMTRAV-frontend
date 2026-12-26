"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, ChevronDown, Palette, Rotate3d, ShoppingBag } from "lucide-react";
import { CATALOG, type ShopProduct } from "@/lib/shop";
import { PRODUCT_MEDIA } from "@/lib/productMedia";
import { useRegion } from "@/lib/region";
import { useI18n } from "@/lib/i18n";
import BagViewer, { LUXURY_PALETTE_PRESETS, type LuggageTier } from "../../_components/BagViewer";
import ReservationModal from "../../_components/ReservationModal";
import ProductFilm from "../../_components/ProductFilm";
import LuggageFinishVisual from "../LuggageFinishVisual";
import { InteriorPreview, ProductFeatures, ProductPersonalisation, RelatedProducts } from "./ProductDiscovery";

type Units = "metric" | "imperial";

gsap.registerPlugin(ScrollTrigger);

const familyDescriptions: Record<string, string> = {
  Essential: "A streamlined polycarbonate concept for everyday journeys.",
  Pro: "A considered balance of shell options and adaptable travel details.",
  Executive: "A more tailored direction for frequent travel.",
  Flagship: "The most expressive concept in the current luggage range.",
  Original: "The original grooved shell concept, designed for a more connected journey.",
};

const modelTier: Partial<Record<ShopProduct["collection"], LuggageTier>> = {
  Essential: "essential",
  Pro: "pro",
  Executive: "executive",
  Flagship: "flagship",
  Original: "pro",
};

export default function ProductDetailView({ product }: { product: ShopProduct }) {
  const motionRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const { tr } = useI18n();
  const { formatPrice } = useRegion();
  const isFamily = product.sku === "family-bundle";
  const isLuggage = product.category === "Luggage" || product.category === "Bundles";
  const tier = isFamily ? undefined : modelTier[product.collection];
  const [selectedSwatch, setSelectedSwatch] = useState(product.swatches[0]);
  const [selectedMaterial, setSelectedMaterial] = useState<"Aluminium" | "Polycarbonate">(
    product.material === "Polycarbonate" ? "Polycarbonate" : "Aluminium",
  );
  const [customHex, setCustomHex] = useState<string | null>(null);
  const [imageIndex, setImageIndex] = useState(0);
  const [units, setUnits] = useState<Units>("metric");
  const [pieceCount, setPieceCount] = useState(4);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [tagSelection, setTagSelection] = useState<string | null>(null);

  const media = PRODUCT_MEDIA[product.sku];
  const defaultFinish = selectedSwatch?.name === product.swatches[0]?.name;
  const accessoryGallery = [...new Set([selectedSwatch?.image || product.image, defaultFinish ? media?.alternate : undefined].filter((image): image is string => Boolean(image)))];
  const activeImage = accessoryGallery[Math.min(imageIndex, accessoryGallery.length - 1)] || product.image;
  const colorHex = customHex || selectedSwatch?.color || "#1a1a1c";
  const colorName = customHex ? `Custom ${customHex.toUpperCase()}` : selectedSwatch?.name || "Concept finish";
  const sizeName = isFamily ? `${pieceCount} coordinated cases` : product.sizeCategory;
  const siblings = isLuggage && !isFamily
    ? (product.collection === "Original"
      ? ["cabin-55", "checkin-68", "the-pair"]
      : [`${product.collection.toLowerCase()}-cabin-55`, `${product.collection.toLowerCase()}-checkin-68`, `${product.collection.toLowerCase()}-the-pair`])
      .map((sku) => CATALOG.find((item) => item.sku === sku))
      .filter((item): item is ShopProduct => Boolean(item))
    : [];
  const canChangeMaterial = isLuggage && !isFamily && product.collection !== "Essential" && Boolean(tier);
  const dimensions = product.dimensionsCm;
  const dims = units === "metric"
    ? `${dimensions.height} × ${dimensions.width} × ${dimensions.depth} cm`
    : `${product.dimensionsInches.height} × ${product.dimensionsInches.width} × ${product.dimensionsInches.depth} in`;
  const weight = units === "metric" ? `${product.weightKg} kg` : `${product.weightLbs} lb`;
  const capacity = units === "metric" ? `${product.volumeL} L` : `${product.volumeGal} gal`;
  const intro = isFamily
    ? product.description
    : familyDescriptions[product.collection] || media?.summary || "Explore the shape, finish and proposed details of this AMORTRAV concept.";

  useEffect(() => {
    const root = motionRef.current;
    if (!root) return;
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const context = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>("[data-product-reveal]").forEach((element) => {
          gsap.fromTo(element,
            { autoAlpha: 0, y: 34, scale: 0.985 },
            { autoAlpha: 1, y: 0, scale: 1, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: element, start: "top 88%", once: true } },
          );
        });
      }, root);
      return () => context.revert();
    });

    media.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      const context = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>("[data-product-depth]").forEach((element) => {
          gsap.fromTo(element,
            { yPercent: -3 },
            { yPercent: 3, ease: "none", scrollTrigger: { trigger: element.parentElement, start: "top bottom", end: "bottom top", scrub: 0.7 } },
          );
        });
      }, root);
      return () => context.revert();
    });

    return () => media.revert();
  }, [product.sku]);

  return (
    <div ref={motionRef} className="min-w-0 space-y-8">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 px-1 pt-3 text-caption text-mid">
        <Link href="/shop" className="inline-flex items-center gap-1 hover:text-navy"><ArrowLeft className="size-4" />{tr("Collection concepts")}</Link>
        <span aria-hidden="true">/</span><span className="text-navy">{tr(product.name)}</span>
      </nav>

      <article className="grid min-w-0 items-stretch overflow-hidden rounded-[28px] border border-divider bg-white lg:grid-cols-[minmax(0,1.45fr)_minmax(380px,1fr)]">
        <div className="flex min-w-0 flex-col bg-[#f7f6f4]">
          <div data-product-reveal className="relative flex min-h-[440px] flex-1 items-center justify-center overflow-hidden bg-[#f7f6f4] sm:min-h-[680px]">
            {isLuggage ? <div data-product-depth className="absolute inset-5 sm:inset-10"><LuggageFinishVisual color={colorHex} name={`${product.name} in ${colorName}`} count={isFamily ? 4 : product.category === "Bundles" ? 2 : 1} /></div> : <Image key={activeImage} src={activeImage} alt={`${product.name} concept render in ${colorName}`} fill sizes="(min-width: 1024px) 60vw, 100vw" priority className="object-contain p-5 sm:p-10" />}
            <span className="absolute left-4 top-4 rounded-full border border-divider bg-white/90 px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-navy">{tr("Concept render")}</span>
            {tier && <button type="button" onClick={() => document.getElementById("product-3d")?.scrollIntoView({ behavior: "smooth", block: "start" })} className="absolute right-4 top-4 inline-flex items-center gap-2 rounded-full border border-divider bg-white/95 px-4 py-2 text-caption font-semibold text-navy shadow-sm transition-colors hover:border-brand"><Rotate3d className="size-4 text-brand" />{tr("Try in 3D")}</button>}
            {!isLuggage && accessoryGallery.length > 1 && <span className="absolute bottom-4 right-4 rounded-full border border-divider bg-white/90 px-3 py-1.5 text-caption text-navy">{imageIndex + 1} / {accessoryGallery.length}</span>}
          </div>
          <div className="flex flex-wrap gap-2 bg-white p-3" aria-label={tr("Product views")}>
            {!isLuggage && accessoryGallery.map((source, index) => <button key={source} type="button" aria-label={`${tr("View image")} ${index + 1}`} aria-pressed={imageIndex === index} onClick={() => setImageIndex(index)} className={`relative size-20 overflow-hidden rounded-xl border bg-white transition-colors ${imageIndex === index ? "border-brand ring-2 ring-brand/20" : "border-divider hover:border-navy"}`}><Image src={source} alt="" fill sizes="80px" className="object-contain p-1" /></button>)}
            {tier && <button type="button" onClick={() => document.getElementById("product-3d")?.scrollIntoView({ behavior: "smooth", block: "start" })} className="flex size-20 flex-col items-center justify-center gap-1 rounded-xl border border-divider bg-white text-caption font-semibold text-navy transition-colors hover:border-brand"><Rotate3d className="size-5 text-brand" />3D</button>}
          </div>
        </div>

        <div className="min-w-0 border-t border-divider p-6 sm:p-9 lg:border-l lg:border-t-0 lg:px-10 lg:py-12">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[.18em] text-brand">{tr(product.collection)} / {tr("Design concept")}</p>
          <h1 data-product-reveal className="mt-3 text-h1-m font-medium leading-tight text-navy sm:text-h1">{tr(product.name)}</h1>
          <p data-product-reveal className="mt-4 text-body-m leading-relaxed text-mid sm:text-body">{tr(intro)}</p>
          <p className="mt-4 border-l-2 border-brand pl-3 text-caption leading-relaxed text-mid">{tr("This is a design preview. Final materials, specifications, availability and price are pending confirmation.")}</p>

          {isLuggage && !isFamily && <div className="mt-8">
            <p className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-navy">{tr("Choose your format")}</p>
            <div className="grid grid-cols-3 gap-2">
              {siblings.map((item) => <button key={item.sku} type="button" aria-pressed={item.sku === product.sku} onClick={() => router.push(`/shop/${item.sku}`)} className={`min-h-14 border px-2 text-center text-caption font-semibold transition-colors ${item.sku === product.sku ? "border-navy bg-navy text-white" : "border-divider bg-white text-navy hover:border-brand"}`}>{item.sku.includes("cabin") ? "Cabin 55" : item.sku.includes("checkin") ? "Check-In 68" : tr("The Pair")}</button>)}
            </div>
          </div>}

          {isFamily && <fieldset className="mt-8"><legend className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-navy">{tr("Number of pieces")}</legend><div className="grid grid-cols-4 gap-2">{[3, 4, 5, 6].map((count) => <button key={count} type="button" onClick={() => setPieceCount(count)} aria-pressed={pieceCount === count} className={`min-h-12 rounded-xl border font-semibold ${pieceCount === count ? "border-navy bg-navy text-white" : "border-divider hover:border-brand"}`}>{count}</button>)}</div></fieldset>}

          {canChangeMaterial && <fieldset className="mt-7"><legend className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-navy">{tr("Shell material concept")}</legend><div className="grid grid-cols-2 gap-2">{(["Aluminium", "Polycarbonate"] as const).map((material) => <button key={material} type="button" onClick={() => setSelectedMaterial(material)} aria-pressed={selectedMaterial === material} className={`min-h-12 border px-2 text-caption font-semibold ${selectedMaterial === material ? "border-navy bg-navy text-white" : "border-divider hover:border-brand"}`}>{tr(material)}</button>)}</div></fieldset>}

          <fieldset className="mt-7"><legend className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-navy">{tr("Finish preview")} <span className="normal-case tracking-normal text-mid">· {tr(colorName)}</span></legend><div className="flex flex-wrap items-center gap-2">{product.swatches.map((swatch) => <button key={swatch.name} type="button" onClick={() => { setSelectedSwatch(swatch); setCustomHex(null); setImageIndex(0); }} aria-label={tr(swatch.name)} aria-pressed={!customHex && selectedSwatch?.name === swatch.name} title={tr(swatch.name)} className={`flex size-11 items-center justify-center rounded-full border-2 ${!customHex && selectedSwatch?.name === swatch.name ? "border-brand ring-2 ring-brand/20" : "border-divider"}`}><span className="size-8 rounded-full border border-black/10" style={{ backgroundColor: swatch.color }} /></button>)}{isLuggage && <label className="relative ml-1 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-divider px-3 text-caption font-semibold text-navy hover:border-brand"><Palette className="size-4" />{tr("Custom colour")}<input type="color" aria-label={tr("Choose custom colour")} value={customHex || "#c2a87d"} onChange={(event) => setCustomHex(event.target.value)} className="absolute inset-0 h-full w-full cursor-pointer opacity-0" /></label>}</div></fieldset>

          {customHex && <div className="mt-3 flex flex-wrap gap-2">{LUXURY_PALETTE_PRESETS.slice(0, 4).map((preset) => <button key={preset.name} type="button" onClick={() => setCustomHex(preset.hex)} className="rounded-full border border-divider px-3 py-1.5 text-caption text-navy hover:border-brand"><span className="mr-2 inline-block size-2.5 rounded-full" style={{ backgroundColor: preset.hex }} />{tr(preset.name)}</button>)}</div>}

          <div className="mt-8 border-t border-divider pt-6">
            <div className="flex flex-wrap items-end justify-between gap-4"><div><span className="font-mono text-[10px] uppercase tracking-wider text-mid">{tr(isFamily ? "Price on enquiry" : "Indicative price")}</span>{!isFamily && <p className="mt-1 text-h2-m font-bold text-navy sm:text-h2">{formatPrice(product.price_minor)}</p>}</div><button type="button" onClick={() => setEnquiryOpen(true)} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-navy px-6 py-3 text-caption font-semibold text-white transition-colors hover:bg-navy-deep"><ShoppingBag className="size-4" />{tr("Ask about this concept")}</button></div>
            <p className="mt-3 text-caption text-mid">{tr("No order or payment is taken at this stage.")}</p>
          </div>
        </div>
      </article>

      {(media?.film || isLuggage) && <div className="w-full overflow-hidden rounded-[28px] border border-divider bg-white"><ProductFilm src={media?.film || "/video/products/product-video.mp4"} poster={selectedSwatch?.image || product.image} title={`${product.name} concept film`} /></div>}

      {tier && <section id="product-3d" data-product-reveal className="w-full scroll-mt-32 overflow-hidden rounded-[28px] border border-divider bg-white p-4 sm:p-7"><div className="mb-5"><p className="font-mono text-[11px] uppercase tracking-[.18em] text-brand">{tr("Interactive design preview")}</p><h2 className="mt-1 text-h2-m font-bold text-navy sm:text-h2">{tr("Rear design view in 3D")}</h2><p className="mt-2 text-caption text-mid">{tr("Drag or swipe to turn the case and inspect every angle.")}</p></div><BagViewer initialYaw={Math.PI} defaultTier={tier} defaultLuggageType={product.sku.includes("checkin") ? "checkin" : product.sku.includes("pair") ? "both" : "cabin"} externalTier={tier} externalLuggageType={product.sku.includes("checkin") ? "checkin" : product.sku.includes("pair") ? "both" : "cabin"} externalMaterial={selectedMaterial} externalColorHex={colorHex} /><p className="mt-3 text-caption text-mid">{tr("The interactive model is a visual concept. Final materials and production details may differ.")}</p></section>}

      {isLuggage && !isFamily && <div className="w-full overflow-hidden rounded-[28px] border border-divider"><InteriorPreview /></div>}

      <ProductFeatures product={product} />

      <section data-product-reveal className="w-full rounded-[28px] border border-divider bg-white px-6 py-8 sm:px-9 lg:px-10" aria-labelledby="product-specifications">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div><p className="font-mono text-[11px] uppercase tracking-[.18em] text-brand">{tr("Proposed specification")}</p><h2 id="product-specifications" className="mt-1 text-h3-m font-semibold text-navy">{tr("Size and materials")}</h2></div>
          {!isFamily && <div className="flex rounded-full border border-divider bg-surface p-1" aria-label={tr("Measurement units")}>{(["metric", "imperial"] as const).map((unit) => <button key={unit} type="button" aria-pressed={units === unit} onClick={() => setUnits(unit)} className={`rounded-full px-4 py-1.5 text-caption font-semibold ${units === unit ? "bg-navy text-white" : "text-mid"}`}>{tr(unit === "metric" ? "Metric" : "Imperial")}</button>)}</div>}
        </div>
        <div className="mt-7 grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            {isFamily ? <p className="text-body-m text-mid">{tr("Dimensions and total capacity depend on the final set of cases. We will confirm them with you before any order opens.")}</p> : <div className="divide-y divide-divider">{[["Dimensions", dims], ["Capacity", capacity], ["Weight", weight]].map(([label, value]) => <div key={label} className="flex items-baseline justify-between gap-3 py-3"><span className="block font-mono text-[10px] uppercase tracking-widest text-mid">{tr(label)}</span><strong className="text-caption font-semibold text-navy">{value}</strong></div>)}</div>}
            <p className="mt-5 text-caption leading-relaxed text-mid">{tr("Figures shown are design targets, not certified production measurements. Always check current airline rules before travel.")}</p>
          </div>
          <div className="divide-y divide-divider border-y border-divider self-start">{[["Materials and finishes", "Shell material and colour options shown here are design previews. Final production choices will be confirmed before launch."], ["Connected features", "TRACE and other connected features are in development; capabilities and availability have not been confirmed."], ["Availability and care", "Launch timing, warranty and aftercare terms will be published when confirmed."]].map(([title, body]) => <details key={title} className="group py-4"><summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold text-navy">{tr(title)}<ChevronDown className="size-4 transition-transform group-open:rotate-180" /></summary><p className="mt-3 text-caption leading-relaxed text-mid">{tr(body)}</p></details>)}</div>
        </div>
      </section>

      {isLuggage && !isFamily && <ProductPersonalisation onEnquire={(selection) => { setTagSelection(selection); setEnquiryOpen(true); }} />}

      <RelatedProducts product={product} />

      <div data-product-reveal className="rounded-[28px] border border-divider bg-white p-7 sm:p-10"><p className="font-mono text-[11px] uppercase tracking-[.18em] text-brand">{tr("Stay close to the journey")}</p><h2 className="mt-2 text-h2-m font-bold text-navy">{tr("Be first to hear when this concept moves forward.")}</h2><p className="mt-2 text-caption leading-relaxed text-mid">{tr("Explore the rest of the range or leave your email for product updates below.")}</p><div className="mt-5 flex flex-wrap gap-3"><Link href="/shop" className="inline-flex items-center gap-2 rounded-full border border-divider px-5 py-3 text-caption font-semibold text-navy hover:border-brand">{tr("Back to the range")}<ArrowRight className="size-4" /></Link><a href="#join" className="inline-flex items-center gap-2 rounded-full bg-navy px-5 py-3 text-caption font-semibold text-white hover:bg-navy-deep">{tr("Get product updates")}<ArrowRight className="size-4" /></a></div></div>

      <ReservationModal isOpen={enquiryOpen} onClose={() => { setEnquiryOpen(false); setTagSelection(null); }} product={{ sku: product.sku, name: product.name, sizeName, colorName: `${colorName} · ${isLuggage ? selectedMaterial : product.material}${tagSelection ? ` · Tag: ${tagSelection}` : ""}`, colorHex, priceMinor: product.price_minor }} />
    </div>
  );
}
