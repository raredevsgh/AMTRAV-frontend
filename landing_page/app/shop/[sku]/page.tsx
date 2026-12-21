import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CATALOG, type ShopProduct } from "@/lib/shop";
import ProductDetailView from "./ProductDetailView";

const familyBundle: ShopProduct = {
  ...CATALOG.find((product) => product.sku === "essential-the-pair")!,
  sku: "family-bundle",
  name: "AMORTRAV Family bundle",
  subtitle: "A coordinated luggage concept for shared journeys",
  description: "Explore a coordinated set of three to six cases. The final mix, finishes and indicative price are planned with our team.",
  image: "/images/trace/hero-pair.jpg",
  price_minor: 0,
  available: 0,
  features: ["Choose three to six pieces", "Explore coordinated finishes", "Discuss the case mix with our team"],
};

const products = [
  ...CATALOG.map((item): ShopProduct => {
    if (!["cabin-55", "checkin-68", "the-pair"].includes(item.sku)) return item;
    return {
      ...item,
      name: item.sku === "cabin-55" ? "AMORTRAV One Cabin 55" : item.sku === "checkin-68" ? "AMORTRAV One Check-In 68" : "AMORTRAV One Travel Duo",
      collection: "Original",
      material: "Aluminium",
      swatches: CATALOG.find((entry) => entry.sku === "pro-cabin-55")!.swatches,
    };
  }),
  familyBundle,
];

export function generateStaticParams() {
  return products.map(({ sku }) => ({ sku }));
}

export async function generateMetadata({ params }: { params: Promise<{ sku: string }> }): Promise<Metadata> {
  const { sku } = await params;
  const product = products.find((item) => item.sku === sku);
  if (!product) return { title: "Product concept" };
  return {
    title: `${product.name} | Collection concept`,
    description: `${product.name}: explore the design, proposed options and indicative specifications. Availability and final details are pending confirmation.`,
    alternates: { canonical: `/shop/${sku}` },
    openGraph: { title: `${product.name} | AMORTRAV`, images: [product.image] },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ sku: string }> }) {
  const { sku } = await params;
  const product = products.find((item) => item.sku === sku);
  if (!product) notFound();
  return <ProductDetailView product={product} />;
}
