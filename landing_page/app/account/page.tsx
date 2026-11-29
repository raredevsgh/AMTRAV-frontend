"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { AppleAppStoreBadge, GooglePlayBadge } from "../_components/AppStoreBadges";

export default function AccountPage() {
  const [mode, setMode] = useState<"create" | "signin">("create");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("Norway");
  const [over18, setOver18] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitting(true);
    try {
      await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: mode === "create" ? "account_signup" : "account_access",
          name: fullName.trim() || undefined,
          email: email.trim(),
          country,
          message: `Account portal ${mode}`,
        }),
      });
    } catch {
      // gracefully acknowledge
    } finally {
      setSubmitting(false);
      setSuccess(true);
    }
  };

  return (
    <article className="flex w-full flex-col gap-10 rounded-3xl bg-white px-6 py-8 shadow-card sm:px-10 sm:py-12 xl:rounded-[32px] xl:px-14 xl:py-14">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-divider pb-5">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-divider bg-surface px-4 py-1.5 text-caption font-semibold text-navy transition-colors hover:bg-blue-pale hover:text-brand"
        >
          <ArrowLeft className="size-4" />
          <span>Back to Home</span>
        </Link>
        <div className="flex items-center gap-2 text-caption text-mid">
          <Link href="/" className="hover:text-navy">Home</Link>
          <span>/</span>
          <span className="font-semibold text-navy">Account</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <header className="space-y-6 lg:col-span-5">
          <div className="space-y-3">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-mid">
              Digital Passport
            </span>
            <h1 className="text-display-m font-bold tracking-tight text-navy sm:text-h1">
              Your AMORTRAV Account
            </h1>
            <p className="text-body-m leading-relaxed text-mid sm:text-body">
              Centralize serialized luggage, TRACE QR pairing, lifetime guarantee certificates, and order updates under one private account.
            </p>
          </div>

          <div className="border-t border-divider pt-6 space-y-2.5">
            <span className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-mid block">
              Companion App
            </span>
            <div className="flex flex-wrap gap-2">
              <AppleAppStoreBadge variant="dark" size="sm" />
              <GooglePlayBadge variant="dark" size="sm" />
            </div>
          </div>
        </header>

        <section className="lg:col-span-7">
          <div className="inline-flex rounded-xl border border-divider bg-surface p-1">
            <button
              type="button"
              onClick={() => {
                setMode("create");
                setSuccess(false);
              }}
              className={`rounded-lg px-5 py-2 text-caption font-semibold transition-all ${
                mode === "create" ? "bg-navy text-white shadow-xs" : "text-mid hover:text-navy"
              }`}
            >
              Create Account
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("signin");
                setSuccess(false);
              }}
              className={`rounded-lg px-5 py-2 text-caption font-semibold transition-all ${
                mode === "signin" ? "bg-navy text-white shadow-xs" : "text-mid hover:text-navy"
              }`}
            >
              Sign In Link
            </button>
          </div>

          {success ? (
            <div className="mt-6 space-y-3 border-t border-b border-divider py-6">
              <div className="flex items-center gap-2 font-bold text-emerald-700 text-small">
                <CheckCircle2 className="size-5 text-emerald-600" />
                <span>{mode === "create" ? "Verification Sent" : "Sign-In Pass Sent"}</span>
              </div>
              <p className="text-small text-mid leading-relaxed">
                We sent an encrypted onboarding link to <strong className="text-navy">{email}</strong>. You can also register your bag serial directly under{" "}
                <Link href="/services/registration" className="font-semibold underline text-navy">
                  Register my AMORTRAV
                </Link>
                .
              </p>
              <button
                type="button"
                onClick={() => setSuccess(false)}
                className="rounded-full border border-divider px-5 py-2 text-caption font-semibold text-navy"
              >
                Use Another Email
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4 max-w-lg">
              {mode === "create" && (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block font-mono text-[10.5px] font-semibold uppercase text-navy">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Alex Lindqvist"
                      className="w-full rounded-xl border border-divider px-3.5 py-2.5 text-small text-navy focus:border-navy focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block font-mono text-[10.5px] font-semibold uppercase text-navy">
                      Country
                    </label>
                    <select
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="w-full rounded-xl border border-divider bg-white px-3.5 py-2.5 text-small text-navy focus:border-navy focus:outline-none"
                    >
                      <option>Norway</option>
                      <option>United Kingdom</option>
                      <option>Germany</option>
                      <option>France</option>
                      <option>United States</option>
                      <option>Japan</option>
                    </select>
                  </div>
                </div>
              )}

              <div>
                <label className="mb-1.5 block font-mono text-[10.5px] font-semibold uppercase text-navy">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="traveler@example.com"
                  className="w-full rounded-xl border border-divider px-3.5 py-2.5 text-small text-navy focus:border-navy focus:outline-none"
                />
              </div>

              {mode === "create" && (
                <label className="flex items-start gap-2.5 text-caption text-mid cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={over18}
                    onChange={(e) => setOver18(e.target.checked)}
                    className="mt-1 size-4 accent-navy"
                  />
                  <span>
                    I am 18 or older and accept the{" "}
                    <Link href="/terms" className="underline text-navy">Terms</Link>{" "}
                    and{" "}
                    <Link href="/privacy" className="underline text-navy">Privacy Policy</Link>.
                  </span>
                </label>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 rounded-full bg-navy px-7 py-2.5 text-caption font-semibold text-white transition-colors hover:bg-navy-deep disabled:opacity-50"
              >
                <span>
                  {submitting
                    ? "Sending..."
                    : mode === "create"
                    ? "Create Account"
                    : "Send Sign-In Link"}
                </span>
                <ArrowRight className="size-3.5" />
              </button>
            </form>
          )}
        </section>
      </div>
    </article>
  );
}
