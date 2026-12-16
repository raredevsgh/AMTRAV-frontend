"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ShoppingBag, Palette, Check, Rotate3d, ChevronDown, X, Info, ArrowRight } from "lucide-react";
import Button from "../_components/Button";
import ProductVideo from "../_components/ProductVideo";
import BagViewer, { LUXURY_PALETTE_PRESETS } from "../_components/BagViewer";
import TechnicalBlueprint from "../_components/TechnicalBlueprint";
import CartDrawer from "../_components/CartDrawer";
import ReservationModal, { type ReservationProductProps } from "../_components/ReservationModal";
import AccessoryVisual from "./AccessoryVisual";
import {
  CATALOG,
  ACCESSORIES_CATALOG,
  ShopProduct,
  ColorSwatch,
  ESSENTIAL_SWATCHES,
  PRO_FLAGSHIP_SWATCHES,
  addToCart,
} from "@/lib/shop";
import { useRegion } from "@/lib/region";
import { useI18n } from "@/lib/i18n/context";

type SizeOption = "cabin" | "checkin" | "both";
type FilterType = "all" | "cabin" | "checkin" | "both";
type SortOption = "top-sellers" | "price-asc" | "price-desc" | "volume";

interface ProductDetailSelection {
  product: ShopProduct;
  colorName: string;
  colorHex: string;
  onPurchase: () => void;
}

interface CollectionCardData {
  tier: "essential" | "pro" | "one" | "executive" | "flagship";
  name: string;
  tagline: string;
  material: "Polycarbonate" | "Aluminium" | "Aluminium & Polycarbonate";
  availableMaterials?: ("Aluminium" | "Polycarbonate")[];
  swatches: ColorSwatch[];
  badge?: "Bestseller" | "Customise" | "Signature";
  baseSkus: {
    cabin: string;
    checkin: string;
    both: string;
  };
  prices: {
    cabin: number;
    checkin: number;
    both: number;
  };
  volumes: {
    cabin: number;
    checkin: number;
    both: number;
  };
  weights: {
    cabin: number;
    checkin: number;
    both: number;
  };
  dimensions: {
    cabin: string;
    checkin: string;
    both: string;
  };
  features: string[];
}

const LUGGAGE_COLLECTIONS: CollectionCardData[] = [
  // 1. Essential (Photo 1: Midnight Black, Space Grey, Navy Blue)
  {
    tier: "essential",
    name: "AMORTRAV Essential",
    tagline: "High-impact resilient polycarbonate with ultra-silent Multiwheels and built-in TRACE Smart Core.",
    material: "Polycarbonate",
    availableMaterials: ["Polycarbonate"],
    swatches: ESSENTIAL_SWATCHES,
    badge: "Bestseller",
    baseSkus: {
      cabin: "essential-cabin-55",
      checkin: "essential-checkin-68",
      both: "essential-the-pair",
    },
    prices: {
      cabin: 32900,
      checkin: 39900,
      both: 65900,
    },
    volumes: {
      cabin: 35,
      checkin: 65,
      both: 100,
    },
    weights: {
      cabin: 3.8,
      checkin: 4.8,
      both: 8.6,
    },
    dimensions: {
      cabin: "55 × 40 × 23 cm",
      checkin: "68 × 45 × 28 cm",
      both: "Matched 55 + 68 cm Duo",
    },
    features: [
      "Airline Overhead Bin Compliant",
      "Impact-Resistant Polycarbonate Shell",
      "TRACE Smart Core Self-Weighing",
      "Dual TSA Combination Locks",
      "Lifetime Functional Guarantee",
    ],
  },

  // 2. Pro (Photo 2: Graphite Black, Midnight Blue, Titanium Silver, Pearl White, Champagne Gold, Forest Green)
  {
    tier: "pro",
    name: "AMORTRAV Pro",
    tagline: "Available in Aerospace Aluminium or High-Impact Polycarbonate with reinforced corners and impact verification.",
    material: "Aluminium & Polycarbonate",
    availableMaterials: ["Aluminium", "Polycarbonate"],
    swatches: PRO_FLAGSHIP_SWATCHES,
    badge: "Customise",
    baseSkus: {
      cabin: "pro-cabin-55",
      checkin: "pro-checkin-68",
      both: "pro-the-pair",
    },
    prices: {
      cabin: 38900,
      checkin: 48900,
      both: 77900,
    },
    volumes: {
      cabin: 35,
      checkin: 65,
      both: 100,
    },
    weights: {
      cabin: 4.3,
      checkin: 5.4,
      both: 9.7,
    },
    dimensions: {
      cabin: "55 × 40 × 23 cm",
      checkin: "68 × 45 × 28 cm",
      both: "Matched 55 + 68 cm Duo",
    },
    features: [
      "Aerospace Aluminium or Polycarbonate Shell",
      "Reinforced Anodized Corner Caps",
      "Stage-Free Telescopic Handle",
      "Dual TSA-Approved Latches",
      "Lifetime Structural Guarantee",
    ],
  },

  // AMORTRAV One uses the existing Original Cabin 55 / Check-In 68 catalog items.
  {
    tier: "one",
    name: "AMORTRAV One",
    tagline: "The original grooved aluminium smart case, with TRACE journey tracking and self-weighing built in.",
    material: "Aluminium",
    availableMaterials: ["Aluminium"],
    swatches: PRO_FLAGSHIP_SWATCHES,
    baseSkus: {
      cabin: "cabin-55",
      checkin: "checkin-68",
      both: "the-pair",
    },
    prices: { cabin: 34900, checkin: 42900, both: 71900 },
    volumes: { cabin: 35, checkin: 65, both: 100 },
    weights: { cabin: 4.3, checkin: 5.4, both: 9.7 },
    dimensions: {
      cabin: "55 × 40 × 23 cm",
      checkin: "68 × 45 × 28 cm",
      both: "Matched 55 + 68 cm Duo",
    },
    features: [
      "Grooved anodized aluminium shell",
      "TRACE Smart Core self-weighing",
      "Dual TSA combination locks",
      "Ultra-silent Multiwheels",
    ],
  },

  // 3. Executive (Photo 2 swatches + Custom Palette)
  {
    tier: "executive",
    name: "AMORTRAV Executive",
    tagline: "Obsidian anodized alloy or stealth resilient polycarbonate designed for seamless high-frequency global executive transit.",
    material: "Aluminium & Polycarbonate",
    availableMaterials: ["Aluminium", "Polycarbonate"],
    swatches: PRO_FLAGSHIP_SWATCHES,
    baseSkus: {
      cabin: "executive-cabin-55",
      checkin: "executive-checkin-68",
      both: "executive-the-pair",
    },
    prices: {
      cabin: 44900,
      checkin: 54900,
      both: 89900,
    },
    volumes: {
      cabin: 35,
      checkin: 65,
      both: 100,
    },
    weights: {
      cabin: 4.4,
      checkin: 5.6,
      both: 10.0,
    },
    dimensions: {
      cabin: "55 × 40 × 23 cm",
      checkin: "68 × 45 × 28 cm",
      both: "Matched 55 + 68 cm Duo",
    },
    features: [
      "Choice of Obsidian Alloy or Polycarbonate",
      "Impact Timestamp Logging",
      "Reinforced Structural Rivets",
      "Dual TSA-Approved Latches",
      "VIP Concierge Client Care",
    ],
  },

  // 4. Flagship (Photo 2 swatches + Custom Palette)
  {
    tier: "flagship",
    name: "AMORTRAV Flagship",
    tagline: "Our peak engineering achievement with luxury custom milled hardware, integrated load cells, in hand-finished alloy or ultra-light resilient polycarbonate.",
    material: "Aluminium & Polycarbonate",
    availableMaterials: ["Aluminium", "Polycarbonate"],
    swatches: PRO_FLAGSHIP_SWATCHES,
    badge: "Signature",
    baseSkus: {
      cabin: "flagship-cabin-55",
      checkin: "flagship-checkin-68",
      both: "flagship-the-pair",
    },
    prices: {
      cabin: 49900,
      checkin: 59900,
      both: 98900,
    },
    volumes: {
      cabin: 35,
      checkin: 65,
      both: 100,
    },
    weights: {
      cabin: 4.5,
      checkin: 5.8,
      both: 10.3,
    },
    dimensions: {
      cabin: "55 × 40 × 23 cm",
      checkin: "68 × 45 × 28 cm",
      both: "Matched 55 + 68 cm Duo",
    },
    features: [
      "Signature Grooved Architecture",
      "Integrated Handle Load Cell Weigher",
      "Multi-Frequency Global Tracking",
      "Complimentary Custom Monogramming",
      "Priority VIP Global Repair Hubs",
    ],
  },
];

type LuggageFamilyKey = "essential" | "pro" | "one" | "executive" | "flagship" | "family";
type LuggageTypeKey = "cabin-small" | "cabin-normal" | "cabin-plus" | "checkin-medium" | "checkin-large" | "trunk" | "trunk-small" | "trunk-plus" | "trunk-xl" | "family-3" | "family-4" | "family-5" | "family-6";

// Only formats with a real, purchasable product are sent to the bag grid.
// Other requested formats go to the concierge instead of silently mapping to
// a different size or inventing a product variant.
const CATALOG_SIZE_BY_FORMAT: Partial<Record<LuggageTypeKey, SizeOption>> = {
  "cabin-small": "cabin",
  "cabin-normal": "cabin",
  "checkin-medium": "checkin",
};

const LUGGAGE_FAMILY_LABELS: Record<LuggageFamilyKey, string> = {
  essential: "Essential",
  pro: "AMORTRAV Pro",
  one: "AMORTRAV One",
  executive: "AMORTRAV Executive",
  flagship: "AMORTRAV Flagship",
  family: "Family bundle",
};

const LUGGAGE_TYPE_OPTIONS: Record<"essential" | "collection" | "family", { id: LuggageTypeKey; description: string }[]> = {
  essential: [
    { id: "cabin-small", description: "Compact carry-on for short trips. Cabin limits vary by airline." },
    { id: "cabin-normal", description: "Cabin 55 Smart Carry-On" },
    { id: "checkin-medium", description: "Ideal capacity for up to 8 days, with built-in impact and drop tracking." },
    { id: "checkin-large", description: "Extended trips up to 2 weeks. The weighing handle avoids luggage surcharge fees." },
    { id: "trunk", description: "Deep iconic silhouette designed for bulky gear, ski wear, and longer stays." },
  ],
  collection: [
    { id: "cabin-small", description: "Compact carry-on for short trips. Cabin limits vary by airline." },
    { id: "cabin-normal", description: "Cabin 55 Smart Carry-On" },
    { id: "cabin-plus", description: "Ideal capacity for up to 8 days, with built-in impact and drop tracking." },
    { id: "checkin-medium", description: "Ideal capacity for up to 8 days, with built-in impact and drop tracking." },
    { id: "checkin-large", description: "Extended trips up to 2 weeks. The weighing handle avoids luggage surcharge fees." },
    { id: "trunk-small", description: "Mid-Sized Travel · 5–8 Days" },
    { id: "trunk-plus", description: "Extended trips up to 2 weeks. The weighing handle avoids luggage surcharge fees." },
    { id: "trunk-xl", description: "86L large volume. Built-in weighing handle avoids excess fees." },
  ],
  family: [
    { id: "family-3", description: "Complete matching travel set with bundle savings and TRACE Core included." },
    { id: "family-4", description: "Complete matching travel set with bundle savings and TRACE Core included." },
    { id: "family-5", description: "Complete matching travel set with bundle savings and TRACE Core included." },
    { id: "family-6", description: "Complete matching travel set with bundle savings and TRACE Core included." },
  ],
};

const LUGGAGE_TYPE_LABEL_PARTS: Partial<Record<LuggageTypeKey, { base: string; size?: string }>> = {
  "cabin-small": { base: "Cabin 55", size: "Small" },
  "cabin-normal": { base: "Cabin 55", size: "Standard" },
  "cabin-plus": { base: "Cabin 55", size: "Plus" },
  "checkin-medium": { base: "Check-In M", size: "Medium" },
  "checkin-large": { base: "Check-In 76", size: "Large" },
  trunk: { base: "Trunk" },
  "trunk-small": { base: "Trunk", size: "Small" },
  "trunk-plus": { base: "Trunk", size: "Plus" },
  "trunk-xl": { base: "Trunk", size: "XL" },
};

const LUGGAGE_TYPE_DETAILS: Partial<Record<LuggageTypeKey, { dimensions?: string; volume?: string; trip?: string }>> = {
  "cabin-normal": { dimensions: "55 × 40 × 23 cm", volume: "35L", trip: "2–4 days" },
  "checkin-medium": { dimensions: "68 × 45 × 28 cm", volume: "65L", trip: "Up to 8 days" },
  "checkin-large": { trip: "Extended trips up to 2 weeks" },
  "trunk-xl": { volume: "86L", trip: "Long stays and larger loads" },
};

function luggageTypeLabel(id: LuggageTypeKey, translate: (text: string, vars?: Record<string, string | number>) => string) {
  const familySize = id.match(/^family-(\d)$/)?.[1];
  if (familySize) return translate("Family of {count}", { count: familySize });
  const parts = LUGGAGE_TYPE_LABEL_PARTS[id];
  if (!parts) return translate("Luggage Type");
  return parts.size ? `${translate(parts.base)} · ${translate(parts.size)}` : translate(parts.base);
}

function InteractiveLuggageCard({
  collection,
  onSelectForSpecs,
  onViewDetails,
  onAddToCart,
  onReserve,
  initialSize = "cabin",
}: {
  collection: CollectionCardData;
  onSelectForSpecs: (product: ShopProduct) => void;
  onViewDetails: (selection: ProductDetailSelection) => void;
  onAddToCart: (compoundSku: string) => void;
  onReserve?: (product: ReservationProductProps) => void;
  initialSize?: SizeOption;
}) {
  const { formatPrice } = useRegion();
  const { tr } = useI18n();
  const [selectedSize, setSelectedSize] = useState<SizeOption>(initialSize);
  const [selectedMaterial, setSelectedMaterial] = useState<"Aluminium" | "Polycarbonate">("Aluminium");
  const [selectedSwatch, setSelectedSwatch] = useState<ColorSwatch>(collection.swatches[0]);
  const [isCustomColor, setIsCustomColor] = useState(false);
  const [customHex, setCustomHex] = useState("#c2a87d");
  const [paletteOpen, setPaletteOpen] = useState(false);

  // Essential is polycarbonate-only; collections with one available material stay locked.
  const currentMaterial: "Aluminium" | "Polycarbonate" =
    collection.availableMaterials?.length === 1
      ? collection.availableMaterials[0]
      : collection.tier === "essential"
      ? "Polycarbonate"
      : selectedMaterial;

  const currentPrice = collection.prices[selectedSize];
  const currentVolume = collection.volumes[selectedSize];
  const currentDimensions = collection.dimensions[selectedSize];

  // Active color code
  const activeColorHex = isCustomColor ? customHex : selectedSwatch.color;
  const activeColorName = isCustomColor ? "Custom Color" : selectedSwatch.name;

  // Active product image
  const displayImage = selectedSize === "both" ? "/images/trace/hero-pair.jpg" : selectedSwatch.image;

  const handleReserve = () => {
    const baseSku = collection.baseSkus[selectedSize];
    const sizeName = selectedSize === "both"
      ? "Cabin 55 + Check-In 68 Duo Set (100L)"
      : selectedSize === "checkin"
      ? "Check-In 68 (65L)"
      : "Cabin 55 (35L)";

    if (onReserve) {
      onReserve({
        sku: `${baseSku}__mat-${currentMaterial.toLowerCase()}`,
        name: `${collection.name} (${selectedSize === "both" ? "The Pair" : selectedSize === "checkin" ? "Check-In 68" : "Cabin 55"})`,
        subtitle: `${currentMaterial} Precision · TRACE Smart Core`,
        sizeName,
        colorName: `${activeColorName} · ${currentMaterial}`,
        colorHex: activeColorHex,
        priceMinor: currentPrice,
      });
      return;
    }

    const cleanHex = activeColorHex.replace("#", "");
    const compoundSku = `${baseSku}__${encodeURIComponent(`${activeColorName} · ${currentMaterial}`)}__${cleanHex}__${currentMaterial.toLowerCase()}`;
    onAddToCart(compoundSku);
  };

  const handleSpecsClick = () => {
    const baseSku = collection.baseSkus[selectedSize];
    const resolved = CATALOG.find((p) => p.sku === baseSku) || CATALOG[1];
    onSelectForSpecs({ ...resolved, material: currentMaterial });
    document.getElementById("technical-specs")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleViewDetails = () => {
    const baseSku = collection.baseSkus[selectedSize];
    const resolved = CATALOG.find((p) => p.sku === baseSku) || CATALOG[0];
    const sizeName = selectedSize === "both" ? "Travel Duo Set" : selectedSize === "checkin" ? "Check-In 68" : "Cabin 55";
    onViewDetails({
      product: {
        ...resolved,
        name: `${collection.name} ${sizeName}`,
        subtitle: `${currentMaterial} · ${resolved.subtitle}`,
        description: resolved.description,
        price_minor: currentPrice,
        material: currentMaterial,
        features: collection.features,
      },
      colorName: activeColorName,
      colorHex: activeColorHex,
      onPurchase: handleReserve,
    });
  };

  return (
    <article className="group flex flex-col justify-between rounded-3xl bg-white p-4 shadow-card transition-all duration-300 hover:shadow-xl border border-divider">
      {/* Product Image Frame */}
      <div className="relative aspect-[1.3] overflow-hidden rounded-2xl bg-surface/50 p-4 transition-colors group-hover:bg-surface/80">
        <button type="button" onClick={handleViewDetails} className="absolute inset-0 z-0" aria-label={`${tr("Details")} ${collection.name}`}>
          <Image
            src={displayImage}
            alt={`${collection.name} in ${activeColorName}`}
            fill
            sizes="(min-width: 1024px) 380px, 90vw"
            className="object-contain transition-transform duration-300 group-hover:scale-104"
          />
        </button>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5">
          {collection.badge && (
            <span className="rounded-full bg-navy/5 border border-navy/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-navy backdrop-blur-sm">
              {tr(collection.badge)}
            </span>
          )}
          {isCustomColor && (
            <span className="rounded-full bg-sky/30 border border-brand/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-brand backdrop-blur-sm">
              {tr("Custom Shade")}
            </span>
          )}
        </div>

        <span className="absolute top-3 right-3 font-mono text-[11px] text-mid bg-white/80 px-2 py-0.5 rounded-full border border-divider">
          {currentVolume}L
        </span>
      </div>

      {/* Body Information */}
      <div className="flex flex-1 flex-col justify-between pt-4">
        <div>
          {/* Header & Material */}
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="max-w-full text-[11px] font-mono uppercase leading-snug tracking-wider text-mid [overflow-wrap:anywhere]">
                  {tr(currentMaterial)} {tr("Precision")}
                </span>
                {collection.availableMaterials?.length === 1 || collection.tier === "essential" ? (
                  <span className="max-w-full rounded-full bg-navy/5 border border-navy/10 px-2 py-0.5 text-center text-[9.5px] font-mono font-bold leading-tight text-navy [overflow-wrap:anywhere]">
                    {tr(`${currentMaterial} Only`)}
                  </span>
                ) : (
                  <span className="max-w-full rounded-full bg-brand/10 border border-brand/20 px-2 py-0.5 text-center text-[9.5px] font-mono font-bold leading-tight text-brand [overflow-wrap:anywhere]">
                    {tr("Choice of Material")}
                  </span>
                )}
              </div>
              <button type="button" onClick={handleViewDetails} className="max-w-full text-left text-h3-m font-bold leading-tight text-navy [overflow-wrap:anywhere] xl:text-[21px] hover:underline underline-offset-2">
                {collection.name}
              </button>
            </div>
            <Link
              href="#3d-inspection"
              className="flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-divider px-2.5 py-1 text-[11px] font-semibold text-mid hover:text-navy hover:bg-surface transition-colors"
              title={tr("Examine in 3D")}
            >
              <Rotate3d className="size-3 text-brand" />
              <span>3D</span>
            </Link>
          </div>

          <p className="mt-2 text-caption leading-relaxed text-mid [overflow-wrap:anywhere] [text-wrap:pretty]">
            {tr(collection.tagline)}
          </p>

          {/* Luggage Type Selector Pills (Cabin 55, Check-In 68, Both) */}
          <div className="mt-3.5">
            <span className="block text-[10px] font-mono uppercase tracking-wider text-mid mb-1.5">
              {tr("Select Luggage Type")}
            </span>
            <div className="grid grid-cols-3 gap-1 rounded-xl bg-surface p-1 border border-divider">
              <button
                type="button"
                onClick={() => setSelectedSize("cabin")}
                className={`min-w-0 rounded-lg px-1 py-1.5 text-center text-[11px] font-semibold leading-tight whitespace-normal [overflow-wrap:anywhere] transition-all ${
                  selectedSize === "cabin"
                    ? "bg-navy text-white shadow-xs"
                    : "text-mid hover:text-navy"
                }`}
              >
                Cabin 55
              </button>
              <button
                type="button"
                onClick={() => setSelectedSize("checkin")}
                className={`min-w-0 rounded-lg px-1 py-1.5 text-center text-[11px] font-semibold leading-tight whitespace-normal [overflow-wrap:anywhere] transition-all ${
                  selectedSize === "checkin"
                    ? "bg-navy text-white shadow-xs"
                    : "text-mid hover:text-navy"
                }`}
              >
                Check-In 68
              </button>
              <button
                type="button"
                onClick={() => setSelectedSize("both")}
                className={`min-w-0 rounded-lg px-1 py-1.5 text-center text-[11px] font-semibold leading-tight whitespace-normal [overflow-wrap:anywhere] transition-all ${
                  selectedSize === "both"
                    ? "bg-navy text-white shadow-xs"
                    : "text-mid hover:text-navy"
                }`}
              >
                {tr("Both (Duo)")}
              </button>
            </div>
          </div>

          {/* Shell Material Selection: Essential is fixed to Polycarbonate; Pro/Executive/Flagship allows choice */}
          <div className="mt-3.5">
            <div className="flex items-center justify-between mb-1.5">
              <span className="block text-[10px] font-mono uppercase tracking-wider text-mid">
                {tr("Shell Material")}
              </span>
              <span className="text-[10px] font-mono font-semibold text-navy">
                {tr(currentMaterial)}
              </span>
            </div>
            {collection.availableMaterials?.length === 1 || collection.tier === "essential" ? (
              <div className="flex items-center justify-between rounded-xl bg-surface p-2 border border-divider">
                <div className="flex items-center gap-2">
                  <span className="size-2 rounded-full bg-navy shrink-0" />
                  <span className="text-[11px] font-semibold text-navy">{tr(currentMaterial === "Polycarbonate" ? "High-Impact Resilient Polycarbonate" : "Anodized Aluminium Shell")}</span>
                </div>
                <span className="text-[10px] font-mono text-mid font-medium">{tr("Standard")}</span>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-1 rounded-xl bg-surface p-1 border border-divider">
                <button
                  type="button"
                  onClick={() => setSelectedMaterial("Aluminium")}
                  className={`rounded-lg py-1.5 text-center text-[11px] font-semibold transition-all ${
                    selectedMaterial === "Aluminium"
                      ? "bg-navy text-white shadow-xs"
                      : "text-mid hover:text-navy"
                  }`}
                >
                  {tr("Aluminium Alloy")}
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedMaterial("Polycarbonate")}
                  className={`rounded-lg py-1.5 text-center text-[11px] font-semibold transition-all ${
                    selectedMaterial === "Polycarbonate"
                      ? "bg-navy text-white shadow-xs"
                      : "text-mid hover:text-navy"
                  }`}
                >
                  {tr("Polycarbonate")}
                </button>
              </div>
            )}
          </div>

          {/* Color Swatch Options + Custom Color Palette Trigger */}
          <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-divider/60 pt-3">
            <div className="flex items-center gap-1.5">
              {collection.swatches.map((swatch) => {
                const isSelected = !isCustomColor && selectedSwatch.name === swatch.name;
                const isLightColor = swatch.color === "#f4f5f7" || swatch.color === "#c5cbd3";
                return (
                  <button
                    key={swatch.name}
                    type="button"
                    title={swatch.name}
                    onClick={() => {
                      setIsCustomColor(false);
                      setSelectedSwatch(swatch);
                      setPaletteOpen(false);
                    }}
                    className={`relative flex size-6 items-center justify-center rounded-full border transition-all ${
                      isSelected
                        ? "scale-120 border-navy ring-2 ring-navy/20 shadow-xs"
                        : "border-black/20 hover:scale-110"
                    }`}
                    style={{ backgroundColor: swatch.color }}
                  >
                    {isSelected && (
                      <Check
                        className={`size-2.5 ${
                          isLightColor ? "text-navy" : "text-white"
                        }`}
                      />
                    )}
                  </button>
                );
              })}

              {/* Custom Color Dot Indicator */}
              {isCustomColor && (
                <span
                  className="size-6 rounded-full border-2 border-brand ring-2 ring-brand/30 shadow-xs flex items-center justify-center"
                  style={{ backgroundColor: customHex }}
                  title={`Custom Hex: ${customHex}`}
                >
                  <Check className="size-2.5 text-white drop-shadow" />
                </span>
              )}
            </div>

            {/* Custom Palette Toggle */}
            <button
              type="button"
              onClick={() => setPaletteOpen(!paletteOpen)}
              className={`flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-all ${
                isCustomColor || paletteOpen
                  ? "border-navy bg-navy text-white shadow-xs"
                  : "border-divider bg-surface text-navy hover:border-mid"
              }`}
            >
              <Palette className="size-3" />
              <span>{tr("Custom Palette")}</span>
            </button>
          </div>

          {/* Expandable Custom Color Palette Popover */}
          {paletteOpen && (
            <div className="mt-2.5 rounded-2xl border border-divider bg-surface p-3 shadow-md animate-in fade-in zoom-in-95 duration-150">
              <div className="flex items-center justify-between gap-2 border-b border-divider pb-2">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-navy">
                  {tr("Bespoke Color")}
                </span>
                <label className="relative flex cursor-pointer items-center gap-1.5 rounded-lg border border-divider bg-white px-2 py-0.5 text-[11px] font-mono text-navy hover:border-navy">
                  <span
                    className="size-3.5 rounded-full border border-black/20"
                    style={{ backgroundColor: customHex }}
                  />
                  <span>{customHex.toUpperCase()}</span>
                  <input
                    type="color"
                    value={customHex}
                    onChange={(e) => {
                      setCustomHex(e.target.value);
                      setIsCustomColor(true);
                    }}
                    className="absolute inset-0 size-full cursor-pointer opacity-0"
                  />
                </label>
              </div>

              {/* Luxury Preset Pills */}
              <div className="mt-2 flex flex-wrap gap-1.5">
                {LUXURY_PALETTE_PRESETS.slice(0, 6).map((p) => (
                  <button
                    key={p.name}
                    type="button"
                    title={tr(p.name)}
                    onClick={() => {
                      setCustomHex(p.hex);
                      setIsCustomColor(true);
                    }}
                    className={`flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] transition-all ${
                      isCustomColor && customHex === p.hex
                        ? "border-navy bg-navy/10 font-bold text-navy"
                        : "border-divider text-mid hover:text-navy hover:bg-white"
                    }`}
                  >
                    <span className="size-2 rounded-full" style={{ backgroundColor: p.hex }} />
                    <span className="max-w-[100px] [overflow-wrap:anywhere]">{tr(p.name)}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Color, Material & Size Label */}
          <div className="mt-2 text-[11px] text-mid">
            <span className="font-semibold text-navy">
              {selectedSize === "both" ? tr("Travel Duo Set") : selectedSize === "checkin" ? "Check-In 68" : "Cabin 55"}
            </span>{" "}
            {tr("in")} <span className="text-navy">{tr(activeColorName)}</span> · <span className="font-semibold text-navy">{tr(currentMaterial)}</span> · {tr(currentDimensions)}
          </div>
        </div>

        {/* Price & Action Buttons */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-divider/60 pt-3">
          <div>
            <span className="text-h3-m font-bold text-navy xl:text-[20px]">
              {formatPrice(currentPrice)}
            </span>
            <span className="block text-[10px] text-mid">{tr("incl. tax & global shipping")}</span>
          </div>

          <div className="ml-auto flex min-w-0 flex-wrap items-center justify-end gap-2">
            <button
              type="button"
              onClick={handleSpecsClick}
              className="rounded-full border border-divider px-3 py-1.5 text-caption font-semibold text-navy hover:bg-surface transition-colors"
            >
              {tr("Specs")}
            </button>

            <button
              type="button"
              onClick={handleViewDetails}
              className="flex items-center gap-1.5 rounded-full bg-navy px-4 py-1.5 text-caption font-semibold text-white shadow-xs hover:bg-navy-deep active:scale-95 transition-all"
            >
              <ShoppingBag className="size-3.5" />
              <span>{tr("Details")}</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

function AccessoryCard({
  product,
  onAddToCart,
  onViewDetails,
}: {
  product: ShopProduct;
  onAddToCart: (compoundSku: string) => void;
  onViewDetails: (selection: ProductDetailSelection) => void;
}) {
  const { formatPrice } = useRegion();
  const { tr } = useI18n();
  const [selectedSwatch, setSelectedSwatch] = useState<ColorSwatch>(product.swatches[0]);
  const [addedNotice, setAddedNotice] = useState(false);

  const handleAdd = () => {
    const colorDesc = selectedSwatch.name;
    const cleanHex = selectedSwatch.color.replace("#", "");
    const compoundSku = `${product.sku}__${encodeURIComponent(colorDesc)}__${cleanHex}`;

    onAddToCart(compoundSku);
    setAddedNotice(true);
    setTimeout(() => setAddedNotice(false), 2000);
  };

  const handleViewDetails = () => {
    onViewDetails({
      product,
      colorName: selectedSwatch.name,
      colorHex: selectedSwatch.color,
      onPurchase: handleAdd,
    });
  };

  return (
    <article className="group flex flex-col justify-between rounded-3xl bg-white p-5 shadow-card transition-all duration-300 hover:shadow-xl border border-divider">
      {/* Real Product Image */}
      <div className="relative aspect-[1.3] overflow-hidden rounded-2xl bg-white">
        <button type="button" onClick={handleViewDetails} className="absolute inset-0 z-0" aria-label={`${tr("Details")} ${tr(product.name)}`}>
          <AccessoryVisual
            image={product.image}
            swatchImage={selectedSwatch.image}
            name={product.name}
            colorName={selectedSwatch.name}
          />
        </button>

        {/* Badge */}
        {product.badge && (
          <div className="absolute top-3 left-3 z-10">
            <span className="rounded-full bg-navy/5 border border-navy/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-navy backdrop-blur-sm">
              {tr(product.badge)}
            </span>
          </div>
        )}
      </div>

      {/* Info & Controls */}
      <div className="mt-4 flex flex-1 flex-col justify-between space-y-4">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-mid block">
            {tr(product.subtitle)}
          </span>
          <button type="button" onClick={handleViewDetails} className="mt-0.5 text-left text-small font-bold text-navy leading-snug hover:underline underline-offset-2">
            {tr(product.name)}
          </button>
          <p className="mt-1 text-caption text-mid [overflow-wrap:anywhere]">
            {tr(product.description)}
          </p>
        </div>

        {/* Swatches */}
        <div>
          <div className="flex items-center justify-between text-[11px] text-mid mb-1.5">
            <span>{tr("Color:")} <strong className="text-navy">{tr(selectedSwatch.name)}</strong></span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {product.swatches.map((swatch) => (
              <button
                key={swatch.name}
                type="button"
                onClick={() => setSelectedSwatch(swatch)}
                className={`flex size-6 items-center justify-center rounded-full border transition-all ${
                  selectedSwatch.name === swatch.name
                    ? "border-navy ring-1 ring-navy scale-110"
                    : "border-black/15 hover:border-black/40"
                }`}
                title={tr(swatch.name)}
              >
                <span className="size-4 rounded-full border border-black/10" style={{ backgroundColor: swatch.color }} />
              </button>
            ))}
          </div>
        </div>

        {/* Price & Action Buttons */}
        <div className="flex items-center justify-between border-t border-divider pt-3 mt-auto">
          <div>
            <span className="text-small font-bold text-navy">
              {formatPrice(product.price_minor)}
            </span>
            <span className="block text-[10px] text-mid">{tr("incl. VAT")}</span>
          </div>

          <div className="flex items-center gap-1.5">
            {addedNotice && (
              <span className="text-[11px] font-bold text-emerald-600 animate-in fade-in">
                {tr("✓ Added")}
              </span>
            )}
            <button
              type="button"
              onClick={handleViewDetails}
              className="flex items-center gap-1.5 rounded-full bg-navy px-3.5 py-1.5 text-caption font-semibold text-white shadow-xs hover:bg-navy-deep active:scale-95 transition-all"
            >
              <ShoppingBag className="size-3.5" />
              <span>{tr("Details")}</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

function FamilyBundleCard() {
  const { tr } = useI18n();
  const [pieceCount, setPieceCount] = useState(4);

  return (
    <article className="flex flex-col rounded-3xl border border-divider bg-white p-4 shadow-card">
      <div className="relative aspect-[1.3] overflow-hidden rounded-2xl bg-surface/50 p-4">
        <Image
          src="/images/trace/hero-pair.jpg"
          alt={tr("A matched AMORTRAV luggage set")}
          fill
          sizes="(min-width: 1024px) 380px, 90vw"
          className="object-contain"
        />
        <span className="absolute left-3 top-3 rounded-full border border-navy/10 bg-white/90 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-navy">
          {tr("Family bundle")}
        </span>
      </div>
      <div className="flex flex-1 flex-col pt-4">
        <h3 className="text-h3-m font-bold text-navy">{tr("Family bundle")}</h3>
        <p className="mt-2 text-caption leading-relaxed text-mid">
          {tr("Build a coordinated set for your household from 3 to 6 pieces. Choose your preferred set size and plan the case mix with our team.")}
        </p>
        <fieldset className="mt-4">
          <legend className="mb-2 text-[10px] font-mono uppercase tracking-wider text-mid">{tr("Number of pieces")}</legend>
          <div className="grid grid-cols-4 gap-1 rounded-xl border border-divider bg-surface p-1">
            {[3, 4, 5, 6].map((count) => (
              <button
                key={count}
                type="button"
                aria-pressed={pieceCount === count}
                onClick={() => setPieceCount(count)}
                className={`rounded-lg py-2 text-caption font-semibold transition-colors ${pieceCount === count ? "bg-navy text-white" : "text-mid hover:text-navy"}`}
              >
                {count}
              </button>
            ))}
          </div>
        </fieldset>
        <p className="mt-3 text-[11px] text-mid">{tr("Set of {count} coordinated cases", { count: pieceCount })}</p>
        <Link
          href={`/client-service?format=${encodeURIComponent(`family:family-${pieceCount}`)}`}
          className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-navy px-5 py-3 text-caption font-semibold text-white transition hover:bg-navy-deep"
        >
          {tr("Plan a family set")} <ArrowRight className="size-4" />
        </Link>
      </div>
    </article>
  );
}

function ProductDetailsModal({
  selection,
  onClose,
}: {
  selection: ProductDetailSelection;
  onClose: () => void;
}) {
  const { tr } = useI18n();
  const { formatPrice } = useRegion();
  const { product } = selection;

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6" role="dialog" aria-modal="true" aria-labelledby="product-details-title">
      <button type="button" onClick={onClose} className="absolute inset-0 bg-ink/70 backdrop-blur-sm" aria-label={tr("Close")} />
      <section className="relative z-10 grid max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-divider bg-white shadow-2xl md:grid-cols-2">
        <div className="relative min-h-64 bg-surface p-5 sm:min-h-80">
          <Image src={product.image} alt={tr(product.name)} fill sizes="(min-width: 768px) 400px, 90vw" className="object-contain p-5" />
          <span className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 text-caption font-medium text-navy shadow-sm">
            <span className="size-3 rounded-full border border-black/20" style={{ backgroundColor: selection.colorHex }} />
            {tr(selection.colorName)}
          </span>
        </div>
        <div className="flex flex-col p-6 sm:p-8">
          <div className="mb-5 flex items-start justify-between gap-4">
            <div>
              <span className="text-caption font-mono uppercase tracking-wider text-brand">{tr(product.collection)}</span>
              <h2 id="product-details-title" className="mt-1 text-h2-m font-bold text-navy">{tr(product.name)}</h2>
              <p className="mt-1 text-caption text-mid">{tr(product.subtitle)}</p>
            </div>
            <button type="button" onClick={onClose} className="rounded-full p-2 text-mid hover:bg-surface hover:text-navy" aria-label={tr("Close")}><X className="size-5" /></button>
          </div>
          <p className="text-body-m leading-relaxed text-mid">{tr(product.description)}</p>
          <div className="mt-5 grid grid-cols-2 gap-3 rounded-2xl bg-surface p-4 text-caption">
            <div><span className="block text-[10px] font-mono uppercase text-mid">{tr("Size")}</span><span className="font-semibold text-navy">{tr(product.sizeCategory)}</span></div>
            <div><span className="block text-[10px] font-mono uppercase text-mid">{tr("Shell Material")}</span><span className="font-semibold text-navy">{tr(product.material)}</span></div>
            <div><span className="block text-[10px] font-mono uppercase text-mid">{tr("Volume (Liters)")}</span><span className="font-semibold text-navy">{product.volumeL}L</span></div>
            <div><span className="block text-[10px] font-mono uppercase text-mid">{tr("Weight")}</span><span className="font-semibold text-navy">{product.weightKg} kg</span></div>
          </div>
          <div className="mt-5">
            <h3 className="text-caption font-bold uppercase tracking-wider text-navy">{tr("Details")}</h3>
            <ul className="mt-2 space-y-2">
              {product.features.map((feature) => <li key={feature} className="flex items-start gap-2 text-caption leading-relaxed text-mid"><Check className="mt-0.5 size-4 shrink-0 text-brand" />{tr(feature)}</li>)}
            </ul>
          </div>
          <div className="mt-auto flex items-center justify-between gap-4 border-t border-divider pt-5">
            <span className="text-h3-m font-bold text-navy">{formatPrice(product.price_minor)}</span>
            <button type="button" onClick={() => { onClose(); selection.onPurchase(); }} className="inline-flex items-center gap-2 rounded-full bg-navy px-5 py-3 text-caption font-semibold text-white hover:bg-navy-deep">
              <ShoppingBag className="size-4" />{tr("Reserve")}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function ShopView() {
  const router = useRouter();
  const { t, tr } = useI18n();
  const { isEcommerce } = useRegion();
  const [selectedProductForSpecs, setSelectedProductForSpecs] = useState<ShopProduct>(CATALOG[1]);
  const [cartOpen, setCartOpen] = useState(false);
  const [reservationProduct, setReservationProduct] = useState<ReservationProductProps | null>(null);
  const [productDetails, setProductDetails] = useState<ProductDetailSelection | null>(null);

  // Filters
  const [activeFilter, setActiveFilter] = useState<FilterType>("all");
  const [activeCollection, setActiveCollection] = useState<string>("all");
  const [activeAccessoryCategory, setActiveAccessoryCategory] = useState<
    "all" | "everyday" | "executive" | "hardware" | "bundles"
  >("all");
  const [sortBy, setSortBy] = useState<SortOption>("top-sellers");
  const [activeLuggageFamily, setActiveLuggageFamily] = useState<LuggageFamilyKey>("essential");
  const [selectedLuggageType, setSelectedLuggageType] = useState<LuggageTypeKey>("cabin-normal");

  const luggageTypeOptions = activeLuggageFamily === "essential"
    ? LUGGAGE_TYPE_OPTIONS.essential
    : activeLuggageFamily === "family"
    ? LUGGAGE_TYPE_OPTIONS.family
    : LUGGAGE_TYPE_OPTIONS.collection;
  const selectedLuggageOption = luggageTypeOptions.find((item) => item.id === selectedLuggageType) || luggageTypeOptions[0];
  const handleLuggageFamilyChange = (family: LuggageFamilyKey) => {
    setActiveLuggageFamily(family);
    const options = family === "essential"
      ? LUGGAGE_TYPE_OPTIONS.essential
      : family === "family"
      ? LUGGAGE_TYPE_OPTIONS.family
      : LUGGAGE_TYPE_OPTIONS.collection;
    setSelectedLuggageType(options.find((item) => item.id === "cabin-normal")?.id || options[0].id);
  };

  const handleLuggageTypeAction = () => {
    if (activeLuggageFamily === "family") {
      const format = `${activeLuggageFamily}:${selectedLuggageOption.id}`;
      router.push(`/client-service?format=${encodeURIComponent(format)}`);
      return;
    }
    setActiveCollection(activeLuggageFamily);
    const matchingSize = CATALOG_SIZE_BY_FORMAT[selectedLuggageOption.id];
    setActiveFilter(matchingSize || "all");
    document.getElementById("product-range-grid")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleAddToCart = (compoundSku: string) => {
    if (!isEcommerce) {
      router.push("/services/stores");
      return;
    }
    addToCart(compoundSku, 1);
    setCartOpen(true);
  };

  // Filtered collections
  const filteredCollections = useMemo(() => {
    let list = [...LUGGAGE_COLLECTIONS];
    if (activeCollection !== "all") {
      list = list.filter((c) => c.tier === activeCollection);
    }
    if (sortBy === "price-asc") {
      list.sort((a, b) => a.prices.cabin - b.prices.cabin);
    } else if (sortBy === "price-desc") {
      list.sort((a, b) => b.prices.cabin - a.prices.cabin);
    } else if (sortBy === "volume") {
      list.sort((a, b) => b.volumes.cabin - a.volumes.cabin);
    }
    return list;
  }, [activeCollection, sortBy]);

  // Filtered accessories
  const filteredAccessories = useMemo(() => {
    if (activeAccessoryCategory === "all") return ACCESSORIES_CATALOG;
    if (activeAccessoryCategory === "hardware") {
      return ACCESSORIES_CATALOG.filter(
        (a) => a.sku === "accessory-pet-carrier" || a.sku === "accessory-duffel-side-bag"
      );
    }
    if (activeAccessoryCategory === "everyday") {
      return ACCESSORIES_CATALOG.filter((a) =>
        [
          "accessory-compression-cubes",
          "accessory-luggage-cover",
          "accessory-toiletry-organiser",
          "accessory-tech-organiser",
          "accessory-shoe-laundry-set",
          "accessory-passport-wallet",
          "accessory-leather-tag",
          "accessory-foldable-day-bag",
        ].includes(a.sku)
      );
    }
    if (activeAccessoryCategory === "executive") {
      return ACCESSORIES_CATALOG.filter((a) =>
        [
          "accessory-jewellery-case",
          "accessory-watch-case",
          "accessory-valuables-case",
          "accessory-cross-body",
          "accessory-luxury-pouch",
          "accessory-vanity-case",
          "accessory-sunglasses-case",
          "accessory-executive-briefcase",
        ].includes(a.sku)
      );
    }
    if (activeAccessoryCategory === "bundles") {
      return ACCESSORIES_CATALOG.filter((a) => a.sku.startsWith("bundle-"));
    }
    return ACCESSORIES_CATALOG;
  }, [activeAccessoryCategory]);

  return (
    <>
      {/* 1. Clean AMORTRAV Hero Section with Video */}
      <section
        id="shop-hero-dark"
        data-theme="dark"
        aria-labelledby="shop-heading"
        className="relative flex min-h-[580px] flex-col justify-between gap-10 overflow-hidden rounded-3xl bg-navy px-5 pt-24 pb-6 sm:pt-28 md:px-10 md:pb-10 md:pt-28 xl:rounded-[32px] xl:px-14 xl:pt-36"
      >
        <ProductVideo />
        <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-ink/75 via-ink/65 to-navy/70" />
        <div className="relative mx-auto flex max-w-[980px] flex-col items-center gap-6 text-center">
          <h1
            id="shop-heading"
            className="text-display-m font-bold text-white md:text-[60px] md:leading-[1.04] md:tracking-[-0.04em] xl:text-[70px]"
          >
            {t("shop.heroTitle", "Pick your bag.")}
            <br />
            <span className="text-sky">
              {t("shop.heroSubtitle", "TRACE comes in every one.")}
            </span>
          </h1>
          <p className="max-w-[660px] text-small text-light-white md:text-lead md:leading-normal">
            {tr("Precision aerospace suitcases. Every case weighs itself, records each journey and protects your essentials for life.")}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button href="#range" label={t("nav.shop", "Shop the range")} style="sky" arrow />
            <Button href="#accessories" label={tr("Accessories")} style="outline" />
            <Button href="#3d-inspection" label={tr("3D Studio Inspection")} style="outline" />
          </div>
        </div>

        <ol className="relative grid grid-cols-2 gap-x-4 gap-y-5 rounded-3xl border border-line bg-white/10 p-5 text-white backdrop-blur-md md:grid-cols-4 md:gap-0 md:py-6">
          {[
            ["Journey Log", "Records each trip"],
            ["Impact detection", "Detects hard knocks"],
            ["Built-in weighing", "Weighs as you load"],
            ["Theft & tamper", "Alerts if moved or opened"],
          ].map(([name, detail], i) => (
            <li
              key={name}
              className="flex items-center gap-3 md:border-l md:border-line md:px-5 md:first:border-0"
            >
              <span className="shrink-0 whitespace-nowrap font-mono text-caption-m text-sky">0{i + 1}</span>
              <span className="flex flex-col gap-1">
                <span className="text-caption-m md:text-small">{tr(name)}</span>
                <span className="text-[12px] leading-normal text-light-white md:text-caption">
                  {tr(detail)}
                </span>
              </span>
            </li>
          ))}
        </ol>
      </section>

      {/* 2. Interactive 3D Model Explorer */}
      <section
        id="3d-inspection"
        className="scroll-mt-28 my-8 flex flex-col gap-6 rounded-3xl border border-divider bg-surface px-3.5 py-6 sm:px-6 sm:py-8 md:px-10 xl:rounded-[32px] xl:px-14 xl:py-12"
      >
        <div className="flex flex-col gap-2">
          <span className="text-caption font-mono uppercase tracking-wider text-brand">
            {tr("Real-Time 3D Inspection & Custom Color Studio")}
          </span>
          <h2 className="text-h2-m font-bold text-navy xl:text-h2">
            {tr("Examine Every Angle Before You Fly")}
          </h2>
          <p className="max-w-xl text-body-m text-mid xl:text-body">
            {tr("Rotate the bag in real-time 3D, compare Cabin 55, Check-In 68, or Both (The Pair Duo), preview finishes, and configure custom bespoke colors live.")}
          </p>
        </div>
        <BagViewer />
      </section>

      {/* 3. Clean RIMOWA-Inspired Product Range Grid & Refine Bar */}
      <section
        id="range"
        aria-labelledby="range-heading"
        className="scroll-mt-28 px-5 py-12 xl:px-14 xl:py-16"
      >
        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-divider pb-4 mb-6">
          <div>
            <h2 id="range-heading" className="text-h1-m font-bold text-navy xl:text-h1">
              {tr("Pick your silhouette.")}
            </h2>
            <p className="mt-2 text-small text-mid">
              {tr("Engineered for global airlines. All smart features and lifetime guarantee included.")}
            </p>
          </div>
          <Link
            href="/customise"
            className="text-small font-semibold text-brand underline underline-offset-4 hover:text-navy"
          >
            {tr("Launch Full AMORTRAV UNIQUE Studio Builder →")}
          </Link>
        </div>

        {/* RIMOWA-Inspired Horizontal Filter & Sort Bar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-divider bg-surface/60 p-3 backdrop-blur-sm">
          {/* Left: Size & Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-mono uppercase tracking-wider text-mid mr-1 hidden sm:inline">
              {tr("Filter:")}
            </span>
            {[
              { id: "all", label: "All Silhouettes" },
              { id: "cabin", label: "Cabin 55 (Carry-on)" },
              { id: "checkin", label: "Check-In 68" },
              { id: "both", label: "Complete Duo Sets (Both)" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveFilter(tab.id as FilterType)}
                className={`rounded-full px-3 py-1.5 text-caption font-semibold transition-all ${
                  activeFilter === tab.id
                    ? "bg-navy text-white shadow-xs"
                    : "bg-white text-navy border border-divider hover:bg-surface"
                }`}
              >
                {tr(tab.label)}
              </button>
            ))}
          </div>

          {/* Right: Collection Filter & Sort Selectors */}
          <div className="flex w-full items-center justify-between gap-2 sm:w-auto sm:justify-start">
            {/* Collection Dropdown */}
            <div className="flex flex-1 sm:flex-initial items-center gap-1.5">
              <span className="text-[11px] font-mono text-mid hidden md:inline">{tr("Collection:")}</span>
              <div className="relative w-full sm:w-auto">
                <select
                  value={activeCollection}
                  onChange={(e) => setActiveCollection(e.target.value)}
                  className="appearance-none w-full sm:w-auto rounded-full border border-divider bg-white pl-3.5 pr-8 py-1.5 text-caption font-semibold text-navy focus:outline-none focus:ring-1 focus:ring-navy cursor-pointer"
                >
                  <option value="all">{tr("All Collections")}</option>
                  <option value="essential">{tr("Essential (Polycarbonate)")}</option>
                  <option value="pro">{tr("Pro (Aluminium & Polycarbonate)")}</option>
                  <option value="executive">{tr("Executive (Aluminium & Polycarbonate)")}</option>
                  <option value="one">{tr("AMORTRAV One")}</option>
                  <option value="flagship">{tr("Flagship (Aluminium & Polycarbonate)")}</option>
                  <option value="family">{tr("Family bundle")}</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 size-3.5 text-navy/60" />
              </div>
            </div>

            {/* Sort Dropdown - With single sleek chevron */}
            <div className="flex flex-1 sm:flex-initial items-center gap-1.5">
              <span className="text-[11px] font-mono text-mid hidden md:inline">{tr("Sort:")}</span>
              <div className="relative w-full sm:w-auto">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="appearance-none w-full sm:w-auto rounded-full border border-divider bg-white pl-3.5 pr-8 py-1.5 text-caption font-semibold text-navy focus:outline-none focus:ring-1 focus:ring-navy cursor-pointer"
                >
                  <option value="top-sellers">{tr("Top Sellers")}</option>
                  <option value="price-asc">{tr("Price: Low to High")}</option>
                  <option value="price-desc">{tr("Price: High to Low")}</option>
                  <option value="volume">{tr("Volume (Liters)")}</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 size-3.5 text-navy/60" />
              </div>
            </div>
          </div>
        </div>

        <section aria-labelledby="luggage-types-heading" className="mb-8 overflow-hidden rounded-3xl border border-divider bg-white shadow-card">
          <header className="flex flex-wrap items-end justify-between gap-3 border-b border-divider px-5 py-5 sm:px-7">
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-brand">{tr("Choose Your Silhouette")}</span>
              <h3 id="luggage-types-heading" className="mt-1 text-h3-m font-bold text-navy">{tr("Luggage Type")}</h3>
              <p className="mt-1 text-caption text-mid">{tr("Choose your size & color")}</p>
            </div>
            <span className="hidden rounded-full border border-divider px-3 py-1 text-[10px] font-mono uppercase tracking-wider text-mid sm:inline-flex">{tr("Explore the range")}</span>
          </header>

          <div className="grid lg:grid-cols-[250px_minmax(0,1fr)]">
            <nav aria-label={tr("All Collections")} role="tablist" className="flex gap-2 overflow-x-auto border-b border-divider bg-surface/60 p-3 lg:flex-col lg:overflow-visible lg:border-b-0 lg:border-r lg:p-4">
              {(Object.keys(LUGGAGE_FAMILY_LABELS) as LuggageFamilyKey[]).map((family, index) => {
                const isActive = activeLuggageFamily === family;
                return (
                  <button
                    key={family}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleLuggageFamilyChange(family)}
                    className={`flex shrink-0 items-center gap-3 rounded-2xl px-3.5 py-3 text-left transition-colors lg:w-full ${isActive ? "bg-navy text-white shadow-sm" : "text-navy hover:bg-white"}`}
                  >
                    <span className={`font-mono text-[10px] ${isActive ? "text-sky" : "text-mid"}`}>0{index + 1}</span>
                    <span className="flex-1 text-caption font-semibold">{tr(LUGGAGE_FAMILY_LABELS[family])}</span>
                    <ArrowRight className={`size-3.5 transition-transform ${isActive ? "translate-x-0.5 text-sky" : "text-mid"}`} />
                  </button>
                );
              })}
            </nav>

            <div role="tabpanel" className="min-w-0 p-5 sm:p-7">
              <div className="mb-5 flex min-w-0 items-start justify-between gap-4">
                <div className="min-w-0">
                  <h4 className="text-h3-m font-bold text-navy">{tr(LUGGAGE_FAMILY_LABELS[activeLuggageFamily])}</h4>
                  <p className="mt-1 max-w-xl text-caption text-mid">{tr("Choose your size & color")}</p>
                </div>
                <Info className="mt-1 hidden size-5 shrink-0 text-brand sm:block" />
              </div>

              <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
                {luggageTypeOptions.map((item) => {
                  const isSelected = selectedLuggageType === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setSelectedLuggageType(item.id)}
                      className={`group flex min-h-16 items-center gap-3 rounded-2xl border px-4 py-3 text-left transition-all ${isSelected ? "border-navy bg-navy text-white shadow-sm" : "border-divider bg-white text-navy hover:border-navy/40 hover:bg-surface"}`}
                    >
                      <span className={`flex size-7 shrink-0 items-center justify-center rounded-full border ${isSelected ? "border-sky/50 bg-sky/15 text-sky" : "border-divider text-mid group-hover:border-navy/30"}`}>
                        {isSelected ? <Check className="size-3.5" /> : <span className="size-1.5 rounded-full bg-current" />}
                      </span>
                      <span className="min-w-0 text-caption font-semibold leading-snug [overflow-wrap:anywhere]">{luggageTypeLabel(item.id, tr)}</span>
                    </button>
                  );
                })}
              </div>

              <section aria-live="polite" aria-labelledby="selected-format-heading" className="mt-5 rounded-2xl bg-surface p-4 sm:p-5">
                <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                  <div className="min-w-0 flex-1">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-brand">{tr("Selected luggage")}</span>
                    <h5 id="selected-format-heading" className="mt-1 text-h3-m font-bold text-navy">
                      {tr(LUGGAGE_FAMILY_LABELS[activeLuggageFamily])} · {luggageTypeLabel(selectedLuggageOption.id, tr)}
                    </h5>
                    <p className="mt-1 max-w-2xl text-caption leading-relaxed text-mid">{tr(selectedLuggageOption.description)}</p>
                    {activeLuggageFamily === "family" && (
                      <p className="mt-2 text-caption font-semibold text-navy">
                        {tr("Choose a family set from 3 to 6 pieces. Final piece mix and pricing depend on the selected cases.")}
                      </p>
                    )}
                    <div className="mt-4 grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
                      {[
                        ["Collection", LUGGAGE_FAMILY_LABELS[activeLuggageFamily]],
                        ["Size", luggageTypeLabel(selectedLuggageOption.id, tr)],
                        ["Dimensions", LUGGAGE_TYPE_DETAILS[selectedLuggageOption.id]?.dimensions || "Details on request"],
                        ["Capacity", [LUGGAGE_TYPE_DETAILS[selectedLuggageOption.id]?.volume, LUGGAGE_TYPE_DETAILS[selectedLuggageOption.id]?.trip].filter(Boolean).join(" · ") || "Details on request"],
                      ].map(([label, value]) => (
                        <div key={label} className="rounded-xl border border-divider bg-white px-3 py-2.5">
                          <span className="block text-[9px] font-mono uppercase tracking-wider text-mid">{tr(label)}</span>
                          <span className="mt-1 block text-[11px] font-semibold text-navy">{tr(value)}</span>
                        </div>
                      ))}
                    </div>
                    {activeLuggageFamily !== "family" && (
                      <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                        {(LUGGAGE_COLLECTIONS.find((collection) => collection.tier === activeLuggageFamily)?.features || []).map((feature) => (
                          <li key={feature} className="flex items-center gap-1.5 text-[11px] text-mid">
                            <Check className="size-3.5 shrink-0 text-brand" />{tr(feature)}
                          </li>
                        ))}
                      </ul>
                    )}
                    {activeLuggageFamily !== "family" && <a
                      href="https://www.iata.org/bags/index"
                      target="_blank"
                      rel="noreferrer"
                      className="mt-3 inline-flex max-w-full text-[11px] font-semibold text-brand underline underline-offset-4 [overflow-wrap:anywhere] hover:text-navy"
                    >
                      {tr("Airline Limits:")} IATA ↗
                    </a>}
                  </div>
                  <button type="button" onClick={handleLuggageTypeAction} className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-full bg-navy px-5 py-2.5 text-caption font-semibold text-white transition hover:bg-navy-deep">
                    {tr(activeLuggageFamily === "family" ? "Plan a family set" : "See matching luggage")}
                    <ArrowRight className="size-4" />
                  </button>
                </div>
              </section>
            </div>
          </div>
        </section>

        {/* Product Cards Grid */}
        <div id="product-range-grid" className="scroll-mt-32 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {/* Interactive Luggage Collection Cards */}
          {filteredCollections.map((col) => {
            const initialSize: SizeOption =
              activeFilter === "both" ? "both" : activeFilter === "checkin" ? "checkin" : "cabin";

            return (
              <InteractiveLuggageCard
                key={`${col.tier}-${initialSize}`}
                collection={col}
                initialSize={initialSize}
                onSelectForSpecs={(prod) => setSelectedProductForSpecs(prod)}
                onViewDetails={setProductDetails}
                onAddToCart={handleAddToCart}
                onReserve={(prod) => setReservationProduct(prod)}
              />
            );
          })}
          {(activeCollection === "all" || activeCollection === "family") && <FamilyBundleCard />}
        </div>
      </section>

      {/* 4. AMORTRAV Official Accessories & Travel Collection */}
      <section
        id="accessories"
        className="scroll-mt-28 my-8 rounded-3xl border border-divider bg-surface px-5 py-8 md:px-10 xl:rounded-[32px] xl:px-14 xl:py-12"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-divider pb-6">
          <div>
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-brand">
              {tr("AMORTRAV Official Collection")}
            </span>
            <h2 className="text-display-m font-bold text-navy md:text-h1 tracking-tight mt-1">
              {tr("Accessories & Travel Essentials")}
            </h2>
            <p className="mt-2 text-small text-mid max-w-xl">
              {tr("Everyday travel essentials, premium valuables cases, executive business accessories, and smart hardware with built-in TRACE™ telemetry.")}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-navy/5 border border-divider px-3 py-1 text-caption font-mono text-navy font-semibold">
              {ACCESSORIES_CATALOG.length} {tr("Official Products")}
            </span>
          </div>
        </div>

        {/* 3 Featured Category Banners (Reference Inspiration) */}
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <div
            onClick={() => setActiveAccessoryCategory("everyday")}
            className={`cursor-pointer group relative overflow-hidden rounded-2xl p-5 text-white transition-all shadow-card border ${
              activeAccessoryCategory === "everyday"
                ? "bg-navy-deep ring-2 ring-brand"
                : "bg-navy hover:bg-navy-deep"
            }`}
          >
            <span className="text-[10px] font-mono font-bold tracking-wider uppercase text-sky">
              {tr("Everyday Travel Essentials")}
            </span>
            <h3 className="text-small font-bold mt-1 text-white group-hover:text-sky transition-colors">
              {tr("Organisers & Protection")}
            </h3>
            <p className="text-caption text-white/70 mt-1 [overflow-wrap:anywhere]">
              {tr("Compression packing cubes, tech organisers, hanging wash kits, passport wallets, and scuff covers.")}
            </p>
            <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold text-sky">
              {tr("Explore Essentials →")}
            </span>
          </div>

          <div
            onClick={() => setActiveAccessoryCategory("executive")}
            className={`cursor-pointer group relative overflow-hidden rounded-2xl p-5 text-white transition-all shadow-card border ${
              activeAccessoryCategory === "executive"
                ? "bg-navy-deep ring-2 ring-brand"
                : "bg-navy hover:bg-navy-deep"
            }`}
          >
            <span className="text-[10px] font-mono font-bold tracking-wider uppercase text-sky">
              {tr("Biometric Aluminium Range")}
            </span>
            <h3 className="text-small font-bold mt-1 text-white group-hover:text-sky transition-colors">
              {tr("Executive & Valuables")}
            </h3>
            <p className="text-caption text-white/70 mt-1 [overflow-wrap:anywhere]">
              {tr("Fingerprint biometric watch cases, executive valuables vaults, jewellery cases, and briefcases.")}
            </p>
            <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold text-sky">
              {tr("Explore Executive →")}
            </span>
          </div>

          <div
            onClick={() => setActiveAccessoryCategory("hardware")}
            className={`cursor-pointer group relative overflow-hidden rounded-2xl p-5 text-white transition-all shadow-card border ${
              activeAccessoryCategory === "hardware"
                ? "bg-navy-deep ring-2 ring-brand"
                : "bg-navy hover:bg-navy-deep"
            }`}
          >
            <span className="text-[10px] font-mono font-bold tracking-wider uppercase text-sky">
              {tr("TRACE™ Smart Core")}
            </span>
            <h3 className="text-small font-bold mt-1 text-white group-hover:text-sky transition-colors">
              {tr("Smart Bags & Carriers")}
            </h3>
            <p className="text-caption text-white/70 mt-1 [overflow-wrap:anywhere]">
              {tr("AMORTRAV Pet Carrier with real-time GPS tracking and Italian luxury suede duffel side bags.")}
            </p>
            <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold text-sky">
              {tr("Explore Carriers →")}
            </span>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-6 flex flex-wrap items-center gap-2 border-b border-divider pb-4">
          {[
            { id: "all", label: "All Items", count: ACCESSORIES_CATALOG.length },
            { id: "everyday", label: "Everyday Essentials", count: 8 },
            { id: "executive", label: "Executive Range", count: 8 },
            { id: "hardware", label: "Smart Carriers", count: 2 },
            { id: "bundles", label: "Launch Bundles", count: 2 },
          ].map((tab) => {
            const isActive = activeAccessoryCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveAccessoryCategory(tab.id as typeof activeAccessoryCategory)}
                className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-caption font-semibold transition-all ${
                  isActive
                    ? "bg-navy text-white shadow-xs"
                    : "bg-white text-navy border border-divider hover:bg-surface"
                }`}
              >
                <span>{tr(tab.label)}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                  isActive ? "bg-white/20 text-white" : "bg-navy/5 text-mid"
                }`}>
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Accessories Grid */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredAccessories.map((accessory) => (
            <AccessoryCard
              key={accessory.sku}
              product={accessory}
              onAddToCart={handleAddToCart}
              onViewDetails={setProductDetails}
            />
          ))}
        </div>
      </section>

      {/* 5. Technical Blueprint CAD Dimensions Section */}
      <section
        id="technical-specs"
        className="scroll-mt-28 my-8 rounded-3xl border border-divider bg-surface px-5 py-8 md:px-10 xl:rounded-[32px] xl:px-14 xl:py-12"
      >
        <TechnicalBlueprint product={selectedProductForSpecs} />
      </section>

      {/* 5. How Pre-Ordering & Reservations Work */}
      <section
        aria-labelledby="preorder-heading"
        className="my-8 grid items-center gap-8 rounded-3xl border border-divider px-5 py-8 md:grid-cols-[1.2fr_1fr] md:gap-12 md:px-10 xl:rounded-[32px] xl:px-14 xl:py-14"
      >
        <div>
          <h2 id="preorder-heading" className="text-h1-m font-bold text-navy xl:text-h1">
            {tr("How reservations work")}
          </h2>
          <p className="mt-4 text-small text-mid">
            {tr("Reserve today and your bag is prioritized from the earliest serialized production run with complimentary initial monogramming.")}
          </p>
          <ol className="mt-6 flex flex-col gap-3">
            {[
              ["Choose your size & color", "Cabin 55, Check-In 68, or Both with primary or custom color palette."],
              ["Place your reservation", "Your bag is reserved from the first production run."],
              ["Follow along", "We will email you dispatch, manufacturing milestones and tracking updates."],
            ].map(([name, detail], i) => (
              <li
                key={name}
                className="flex items-center gap-4 rounded-3xl bg-white px-4 py-4 shadow-xs border border-divider"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-navy text-white font-mono font-bold">
                  0{i + 1}
                </span>
                <span className="flex flex-col gap-1">
                  <span className="text-small font-semibold text-navy">{tr(name)}</span>
                  <span className="text-caption text-mid">{tr(detail)}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>

        <article className="min-w-0 rounded-3xl bg-white p-2 shadow-card border border-divider">
          <div className="relative aspect-[1.5] overflow-hidden rounded-2xl bg-surface/50 p-2">
            <Image
              src="/images/trace/hero-pair.jpg"
              alt={tr("AMORTRAV Travel Duo Set")}
              fill
              sizes="(min-width: 1280px) 520px, 90vw"
              className="object-contain"
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 p-4">
            <div>
              <span className="text-[10px] font-mono uppercase text-brand font-bold">{tr("Complete Travel System")}</span>
              <h3 className="text-h3 font-semibold text-navy">{tr("Matched Travel Duo Sets")}</h3>
              <p className="mt-0.5 text-caption text-mid">
                {tr("Cabin 55 + Check-In 68 · Synchronized TRACE Tracking")}
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                setReservationProduct({
                  sku: "essential-the-pair",
                  name: "Essential The Pair (Duo Set)",
                  subtitle: "Cabin 55 + Check-In 68 · Matched Travel Duo",
                  sizeName: "Cabin 55 + Check-In 68 Duo Set (100L)",
                  colorName: "Navy Blue",
                  colorHex: "#1e2d42",
                  priceMinor: 65900,
                })
              }
              className="flex items-center gap-1.5 rounded-full bg-navy px-4 py-2 text-caption font-semibold text-white shadow-xs hover:bg-navy-deep active:scale-95 transition-all"
            >
              <span>{tr("Reserve Set")}</span>
            </button>
          </div>
        </article>
      </section>

      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />

      {/* Luggage Reservation & Delivery Modal */}
      {productDetails && (
        <ProductDetailsModal selection={productDetails} onClose={() => setProductDetails(null)} />
      )}
      {reservationProduct && (
        <ReservationModal
          isOpen={!!reservationProduct}
          onClose={() => setReservationProduct(null)}
          product={reservationProduct}
          onSuccess={() => {
            setCartOpen(true);
          }}
        />
      )}
    </>
  );
}
