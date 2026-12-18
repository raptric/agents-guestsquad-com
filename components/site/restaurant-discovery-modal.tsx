"use client";

import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { X, Loader2, Check } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { CalendlyInlineWidget } from "@/components/site/calendly-inline-widget";

const RESTAURANT_TYPES = [
  "Independent Restaurant",
  "Fine Dining Venue",
  "Multi-Location Restaurant Group",
  "Hotel or Resort Restaurant",
  "Private Dining or Event Venue",
  "Bar, Lounge or Rooftop Venue",
  "Beach Club or Lifestyle Venue",
  "Quick-Service or Takeaway Restaurant",
  "Catering or Banqueting Business",
  "Other",
];

const LOCATION_COUNTS = [
  "1 location",
  "2–5 locations",
  "6–20 locations",
  "20+ locations",
];

const COVERAGE_OPTIONS = [
  "After-hours & overflow answering",
  "Reservations & table booking management",
  "Full 24/7 guest support",
  "Private dining & event enquiries",
  "Omnichannel guest communications",
  "Dedicated remote reservations team",
  "AI human escalation support",
  "Not sure — I'd like a recommendation",
];

function getUtmParam(search: string, key: string): string {
  return new URLSearchParams(search).get(key) ?? "";
}

interface RestaurantDiscoveryModalProps {
  open: boolean;
  onClose: () => void;
  ctaLocation?: string;
}

export function RestaurantDiscoveryModal({ open, onClose, ctaLocation }: RestaurantDiscoveryModalProps) {
  const [mounted, setMounted] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");
  const startedRef = useRef(false);
  const [prefill, setPrefill] = useState<{ name: string; email: string }>({ name: "", email: "" });
  const [tracking, setTracking] = useState({
    source_page: "",
    referrer: "",
    utm_source: "",
    utm_medium: "",
    utm_campaign: "",
  });

  function handleFormStart() {
    if (startedRef.current) return;
    startedRef.current = true;
    trackEvent("restaurant_discovery_form_start", { cta_location: ctaLocation || "unknown", page_path: window.location.pathname });
  }

  useEffect(() => {
    if (!open) return;
    startedRef.current = false;
    const search = window.location.search;
    setTracking({
      source_page: window.location.pathname,
      referrer: document.referrer,
      utm_source: getUtmParam(search, "utm_source"),
      utm_medium: getUtmParam(search, "utm_medium"),
      utm_campaign: getUtmParam(search, "utm_campaign"),
    });
  }, [open]);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  function handleClose() {
    if (status === "loading") return;
    onClose();
  }

  function resetAndClose() {
    setStatus("idle");
    onClose();
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");

    const form = e.currentTarget;
    const get = (name: string) =>
      (form.elements.namedItem(name) as HTMLInputElement | HTMLSelectElement)?.value ?? "";

    const name = get("name");
    const email = get("email");

    const data = {
      name,
      email,
      restaurantName: get("restaurantName"),
      restaurantType: get("restaurantType"),
      locationCount: get("locationCount"),
      coverageNeeded: get("coverageNeeded"),
      phone: get("phone"),
      businessWebsite: get("businessWebsite"),
      website: get("website"),
      ...tracking,
    };

    try {
      const res = await fetch("/api/restaurant-discovery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Server error");
      trackEvent("restaurant_discovery_submit", {
        restaurant_type: data.restaurantType || "unknown",
        location_count: data.locationCount || "unknown",
        coverage_needed: data.coverageNeeded || "unknown",
        cta_location: ctaLocation || "unknown",
        page_path: window.location.pathname,
      });
      trackEvent("restaurant_discovery_calendly_shown", { cta_location: ctaLocation || "unknown", page_path: window.location.pathname });
      setPrefill({ name, email });
      setStatus("done");
    } catch {
      setStatus("error");
      trackEvent("restaurant_discovery_form_error", {
        cta_location: ctaLocation || "unknown",
        page_path: window.location.pathname,
      });
    }
  }

  if (!open || !mounted) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[200] overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Book a Restaurant Discovery Call"
    >
      <div className="fixed inset-0 bg-ink/60 backdrop-blur-sm" onClick={handleClose} />
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative z-10 w-full max-w-2xl rounded-xl border border-line bg-paper shadow-xl">
          <div className="flex items-start justify-between border-b border-line px-6 py-5">
            <div className="text-left">
              <p className="text-base font-semibold text-ink">Book a Discovery Call</p>
              <p className="mt-0.5 text-xs text-ink-soft">Tell us about your restaurant and we&rsquo;ll confirm a time within one business day.</p>
            </div>
            <button
              onClick={handleClose}
              className="ml-4 shrink-0 rounded-md p-1 text-ink-muted transition-colors hover:bg-surface hover:text-ink"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="px-6 py-5">
            {status === "done" ? (
              <div className="flex flex-col gap-4">
                <div className="rounded-lg border border-line bg-surface px-5 py-4">
                  <div className="flex items-start gap-3">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" />
                    <div>
                      <p className="text-sm font-medium text-ink">Your request has been received.</p>
                      <p className="mt-1 text-xs leading-relaxed text-ink-soft">
                        Select a time below to schedule your discovery call. One of our restaurant operations specialists will reach out to confirm your slot and answer any questions beforehand.
                      </p>
                    </div>
                  </div>
                </div>
                <CalendlyInlineWidget prefill={prefill} />
                <p className="text-center text-xs text-ink-muted">
                  Can&rsquo;t find a time that works?{" "}
                  <a
                    href="mailto:info@guestsquad.com"
                    className="text-gold-dark underline underline-offset-2 hover:text-gold"
                    onClick={() => trackEvent("restaurant_discovery_email_click", { cta_location: ctaLocation || "unknown" })}
                  >
                    Email us directly
                  </a>{" "}
                  and we&rsquo;ll find something that fits.
                </p>
                <button
                  onClick={resetAndClose}
                  className="text-center text-xs text-ink-muted underline underline-offset-2 hover:text-ink"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} onFocus={handleFormStart} className="flex flex-col gap-4">
                <input type="text" name="website" tabIndex={-1} aria-hidden="true" className="hidden" />

                <div className="grid gap-4 grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-medium text-ink text-left">Name <span className="text-gold-dark">*</span></label>
                    <input
                      name="name"
                      required
                      placeholder="Your full name"
                      className="rounded-md border border-line bg-surface px-3 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-gold-dark focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-medium text-ink text-left">Work Email <span className="text-gold-dark">*</span></label>
                    <input
                      name="email"
                      type="email"
                      required
                      placeholder="you@yourrestaurant.com"
                      className="rounded-md border border-line bg-surface px-3 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-gold-dark focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-medium text-ink text-left">Phone <span className="text-ink-muted font-normal">(optional)</span></label>
                    <input
                      name="phone"
                      type="tel"
                      placeholder="+1 555 000 0000"
                      className="rounded-md border border-line bg-surface px-3 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-gold-dark focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-medium text-ink text-left">Restaurant Website <span className="text-ink-muted font-normal">(optional)</span></label>
                    <input
                      name="businessWebsite"
                      type="text"
                      placeholder="https://yourrestaurant.com"
                      className="rounded-md border border-line bg-surface px-3 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-gold-dark focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-medium text-ink text-left">Restaurant Name <span className="text-gold-dark">*</span></label>
                    <input
                      name="restaurantName"
                      required
                      placeholder="The Grand Dining Room"
                      className="rounded-md border border-line bg-surface px-3 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-gold-dark focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-medium text-ink text-left">Restaurant Type <span className="text-gold-dark">*</span></label>
                    <select
                      name="restaurantType"
                      required
                      defaultValue=""
                      className="rounded-md border border-line bg-surface px-3 py-2.5 text-sm text-ink focus:border-gold-dark focus:outline-none"
                    >
                      <option value="" disabled>Select type</option>
                      {RESTAURANT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                </div>

                <div className="grid gap-4 grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-medium text-ink text-left">Number of Locations <span className="text-gold-dark">*</span></label>
                    <select
                      name="locationCount"
                      required
                      defaultValue=""
                      className="rounded-md border border-line bg-surface px-3 py-2.5 text-sm text-ink focus:border-gold-dark focus:outline-none"
                    >
                      <option value="" disabled>Select locations</option>
                      {LOCATION_COUNTS.map((l) => <option key={l} value={l}>{l}</option>)}
                    </select>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-medium text-ink text-left">Coverage Needed <span className="text-gold-dark">*</span></label>
                    <select
                      name="coverageNeeded"
                      required
                      defaultValue=""
                      className="rounded-md border border-line bg-surface px-3 py-2.5 text-sm text-ink focus:border-gold-dark focus:outline-none"
                    >
                      <option value="" disabled>Select coverage</option>
                      {COVERAGE_OPTIONS.map((c) => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                </div>

                {status === "error" && (
                  <p className="rounded-md bg-red-50 px-3 py-2 text-xs text-red-600">
                    Something went wrong. Please try again or email us at info@guestsquad.com.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-gold-dark px-4 py-3 text-sm font-medium text-paper transition-colors hover:bg-gold disabled:opacity-60"
                >
                  {status === "loading" ? (
                    <><Loader2 className="h-4 w-4 animate-spin" /> Submitting…</>
                  ) : (
                    "Book My Discovery Call"
                  )}
                </button>

                <p className="text-center text-xs text-ink-muted">
                  By submitting this form you agree to our{" "}
                  <a href="/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-gold-dark underline underline-offset-2 hover:text-gold">
                    Privacy Policy
                  </a>
                  .
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
