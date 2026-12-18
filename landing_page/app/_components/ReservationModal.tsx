"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { Check, ShoppingBag, X } from "lucide-react";
import { useRegion } from "@/lib/region";

const subscribe = () => () => {};

export interface ReservationProductProps {
  sku: string;
  name: string;
  subtitle?: string;
  sizeName: string;
  colorName: string;
  colorHex: string;
  priceMinor: number;
  initialTagAddon?: boolean;
  initialTagInitials?: string;
  initialTagFoil?: string;
  initialTagColor?: string;
  initialTagHex?: string;
}

export default function ReservationModal({
  isOpen,
  onClose,
  product,
}: {
  isOpen: boolean;
  onClose: () => void;
  product: ReservationProductProps;
  onSuccess?: (referenceId: string) => void;
}) {
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  const { formatPrice, country } = useRegion();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [isOpen]);

  if (!mounted || !isOpen) return null;

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          kind: "product-enquiry",
          name: name.trim(),
          email: email.trim(),
          country: country.name,
          product: product.sku,
          message: [
            product.name,
            product.sizeName,
            product.colorName,
            message.trim(),
          ].filter(Boolean).join(" · "),
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.ok) throw new Error(result.error || "Your enquiry could not be delivered. Please try again.");
      setSent(true);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Your enquiry could not be delivered. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return createPortal(
    <div role="dialog" aria-modal="true" aria-labelledby="enquiry-title" className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-navy/75 p-4 backdrop-blur-sm">
      <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />
      <div className="relative my-auto w-full max-w-xl overflow-hidden rounded-3xl border border-divider bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-divider bg-surface px-6 py-5">
          <div className="flex items-center gap-3">
            <ShoppingBag className="size-5 text-brand" />
            <h2 id="enquiry-title" className="text-h3-m font-bold text-navy">Ask about this luggage</h2>
          </div>
          <button type="button" onClick={onClose} aria-label="Close enquiry" className="rounded-full p-2 text-mid hover:bg-white hover:text-navy"><X className="size-5" /></button>
        </div>
        <div className="space-y-5 p-6 sm:p-8">
          <div className="flex items-center justify-between gap-4 rounded-2xl border border-divider bg-surface/60 p-4">
            <div className="min-w-0">
              <p className="font-semibold text-navy">{product.name}</p>
              <p className="text-caption text-mid">{product.sizeName} · {product.colorName}</p>
            </div>
            <p className="shrink-0 font-semibold text-navy">{product.priceMinor > 0 ? formatPrice(product.priceMinor) : "Price on enquiry"}</p>
          </div>
          {sent ? (
            <div role="status" className="space-y-3 rounded-2xl bg-emerald-50 p-6 text-center text-navy">
              <Check className="mx-auto size-8 text-emerald-600" />
              <h3 className="text-h3-m font-bold">Enquiry sent</h3>
              <p className="text-small text-mid">Thank you. We’ll contact you at {email} about availability and confirmed pricing. No reservation or payment has been made.</p>
              <button type="button" onClick={onClose} className="rounded-full bg-navy px-6 py-2.5 text-caption font-semibold text-white">Done</button>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-4">
              <p className="text-small leading-relaxed text-mid">Tell us which design interests you. Product specifications, prices and launch availability are indicative until confirmed by the team.</p>
              <label className="block text-caption font-semibold text-navy">Name
                <input required maxLength={100} autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} className="mt-1 w-full rounded-xl border border-divider px-4 py-3 text-small focus:border-brand focus:outline-none" />
              </label>
              <label className="block text-caption font-semibold text-navy">Email
                <input required type="email" maxLength={254} autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} className="mt-1 w-full rounded-xl border border-divider px-4 py-3 text-small focus:border-brand focus:outline-none" />
              </label>
              <label className="block text-caption font-semibold text-navy">Anything you’d like to know? <span className="font-normal text-mid">(optional)</span>
                <textarea rows={3} maxLength={1000} value={message} onChange={(event) => setMessage(event.target.value)} className="mt-1 w-full resize-y rounded-xl border border-divider px-4 py-3 text-small focus:border-brand focus:outline-none" />
              </label>
              {error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-caption text-red-700">{error}</p>}
              <button type="submit" disabled={busy} className="w-full rounded-full bg-navy px-6 py-3.5 text-small font-semibold text-white transition-colors hover:bg-navy-deep disabled:opacity-60">{busy ? "Sending enquiry…" : "Send availability enquiry"}</button>
            </form>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}
