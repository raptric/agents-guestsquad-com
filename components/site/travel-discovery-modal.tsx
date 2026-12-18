"use client";

import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { X, Loader2, Check } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { CalendlyInlineWidget } from "@/components/site/calendly-inline-widget";
import { TRAVEL_SITE } from "@/lib/travel-data";

export type TravelServiceKey =
  | "airline-operations"
  | "tours-activities"
  | "marine-cruise"
  | "ground-transportation"
  | "travel-agencies"
  | "rail-operations"
  | "general";

type ServiceConfig = {
  modalTitle: string;
  modalSubtitle: string;
  businessLabel: string;
  businessPlaceholder: string;
  types: string[];
  scaleLabel: string;
  scaleOptions: string[];
  coverageLabel: string;
  coverageOptions: string[];
};

const SERVICE_CONFIG: Record<TravelServiceKey, ServiceConfig> = {
  "airline-operations": {
    modalTitle: "Book a Discovery Call",
    modalSubtitle: "Tell us about your aviation business — we'll confirm a time within one business day.",
    businessLabel: "Aviation Business Name",
    businessPlaceholder: "Global Charter Services",
    types: [
      "Commercial Airline",
      "Regional Airline",
      "Private Jet Operator",
      "Charter Brokerage",
      "Aircraft Management Company",
      "Business Aviation Organisation",
      "Other",
    ],
    scaleLabel: "Fleet / Operation Scale",
    scaleOptions: ["1–5 aircraft", "6–20 aircraft", "21–50 aircraft", "50+ aircraft"],
    coverageLabel: "Support Area",
    coverageOptions: [
      "Passenger experience & customer service",
      "Reservations & booking administration",
      "Charter sales support",
      "VIP & executive client services",
      "Aviation back-office operations",
      "Not sure — I'd like a recommendation",
    ],
  },
  "tours-activities": {
    modalTitle: "Book a Discovery Call",
    modalSubtitle: "Tell us about your tours business — we'll confirm a time within one business day.",
    businessLabel: "Business / Tour Operator Name",
    businessPlaceholder: "Summit Adventures",
    types: [
      "Day Tour Operator",
      "Multi-day Tour Company",
      "Activity & Adventure Provider",
      "Attraction or Visitor Experience",
      "Food & Walking Tours",
      "Cultural Experience Business",
      "Other",
    ],
    scaleLabel: "Monthly Booking Volume",
    scaleOptions: [
      "Under 100 bookings/month",
      "100–500/month",
      "500–2,000/month",
      "2,000+/month",
    ],
    coverageLabel: "Coverage Needed",
    coverageOptions: [
      "Booking & availability inquiries",
      "24/7 customer support",
      "Cancellation & rescheduling",
      "Group & corporate inquiries",
      "After-hours overflow coverage",
      "Not sure — I'd like a recommendation",
    ],
  },
  "marine-cruise": {
    modalTitle: "Book a Discovery Call",
    modalSubtitle: "Tell us about your marine or cruise operation — we'll confirm a time within one business day.",
    businessLabel: "Business / Vessel Operator Name",
    businessPlaceholder: "Azure Yacht Charters",
    types: [
      "Cruise Line",
      "Ferry Operator",
      "Yacht Charter Company",
      "Boat Tour Operator",
      "Water Sports Provider",
      "Marine Tourism Business",
      "Other",
    ],
    scaleLabel: "Fleet Size",
    scaleOptions: ["1–2 vessels", "3–10 vessels", "11–30 vessels", "30+ vessels"],
    coverageLabel: "Support Needed",
    coverageOptions: [
      "Passenger communication & guest support",
      "Reservation & booking support",
      "Shore excursion coordination",
      "24/7 operations support",
      "Not sure — I'd like a recommendation",
    ],
  },
  "ground-transportation": {
    modalTitle: "Book a Discovery Call",
    modalSubtitle: "Tell us about your transport business — we'll confirm a time within one business day.",
    businessLabel: "Transport Business Name",
    businessPlaceholder: "Premier Transfer Group",
    types: [
      "Car Service / Chauffeur",
      "Airport Transfer Operator",
      "Shuttle & Coach Service",
      "Limousine Fleet",
      "Tour Coach Operator",
      "Other",
    ],
    scaleLabel: "Fleet Size",
    scaleOptions: ["1–5 vehicles", "6–20 vehicles", "21–50 vehicles", "50+ vehicles"],
    coverageLabel: "Support Needed",
    coverageOptions: [
      "Dispatch & booking management",
      "Passenger communication",
      "After-hours & overnight coverage",
      "24/7 operations support",
      "Not sure — I'd like a recommendation",
    ],
  },
  "travel-agencies": {
    modalTitle: "Book a Discovery Call",
    modalSubtitle: "Tell us about your agency — we'll confirm a time within one business day.",
    businessLabel: "Agency / Company Name",
    businessPlaceholder: "Meridian Travel Group",
    types: [
      "Retail Travel Agency",
      "Destination Management Company (DMC)",
      "Inbound Tour Operator",
      "Corporate Travel Management",
      "Online Travel Agency",
      "Other",
    ],
    scaleLabel: "Monthly Client Inquiry Volume",
    scaleOptions: [
      "Under 50 inquiries/month",
      "50–200/month",
      "200–1,000/month",
      "1,000+/month",
    ],
    coverageLabel: "Support Needed",
    coverageOptions: [
      "Client services & inquiry handling",
      "Booking changes & amendments",
      "Itinerary & destination support",
      "24/7 client communication",
      "Not sure — I'd like a recommendation",
    ],
  },
  "rail-operations": {
    modalTitle: "Rail Outsourcing Requirements",
    modalSubtitle: "Tell us about your current operations and the areas where additional outsourcing capacity may be required.",
    businessLabel: "Company Name",
    businessPlaceholder: "Your Rail Business",
    types: [
      "Luxury or Scenic Rail Operator",
      "Rail Tour Operator",
      "Rail Ticketing Platform",
      "Heritage or Tourist Railway",
      "Private Passenger Rail Operator",
      "Regional Rail Operator",
      "Rail Travel Agency",
      "Multimodal Travel Business",
      "Other",
    ],
    scaleLabel: "Approximate Monthly Contact or Reservation Volume",
    scaleOptions: [
      "Under 200/month",
      "200–1,000/month",
      "1,000–5,000/month",
      "5,000+/month",
    ],
    coverageLabel: "Required Operational Functions",
    coverageOptions: [
      "Rail reservations & booking administration",
      "Passenger contact centre",
      "Commercial & group sales support",
      "Rail ticketing administration",
      "After-hours or disruption coverage",
      "Dedicated operations team",
      "Not yet determined",
    ],
  },
  "general": {
    modalTitle: "Book a Discovery Call",
    modalSubtitle: "Tell us about your travel business — we'll confirm a time within one business day.",
    businessLabel: "Business Name",
    businessPlaceholder: "Your Travel Business",
    types: [
      "Airline or Aviation Operator",
      "Travel Agency or OTA",
      "Tour Operator",
      "Marine or Cruise Business",
      "Ground Transportation",
      "Other",
    ],
    scaleLabel: "Monthly Inquiry Volume",
    scaleOptions: [
      "Under 100/month",
      "100–500/month",
      "500–2,000/month",
      "2,000+/month",
    ],
    coverageLabel: "Support Needed",
    coverageOptions: [
      "Customer service & reservations",
      "After-hours & overnight coverage",
      "24/7 operations support",
      "Back-office operations",
      "Not sure — I'd like a recommendation",
    ],
  },
};

function getUtmParam(search: string, key: string): string {
  return new URLSearchParams(search).get(key) ?? "";
}

interface TravelDiscoveryModalProps {
  open: boolean;
  onClose: () => void;
  service: TravelServiceKey;
  ctaLocation?: string;
}

export function TravelDiscoveryModal({ open, onClose, service, ctaLocation }: TravelDiscoveryModalProps) {
  const config = SERVICE_CONFIG[service];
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
    trackEvent("travel_discovery_form_start", {
      service,
      cta_location: ctaLocation || "unknown",
      page_path: typeof window !== "undefined" ? window.location.pathname : "",
    });
  }

  useEffect(() => {
    if (!open) return;
    startedRef.current = false;
    setStatus("idle");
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
      service,
      name,
      email,
      businessName: get("businessName"),
      businessType: get("businessType"),
      scale: get("scale"),
      coverageNeeded: get("coverageNeeded"),
      phone: get("phone"),
      businessWebsite: get("businessWebsite"),
      website: get("website"), // honeypot
      ...tracking,
    };

    try {
      const res = await fetch("/api/travel-discovery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Server error");
      trackEvent("travel_discovery_submit", {
        service,
        business_type: data.businessType || "unknown",
        coverage_needed: data.coverageNeeded || "unknown",
        cta_location: ctaLocation || "unknown",
        page_path: window.location.pathname,
      });
      trackEvent("travel_discovery_calendly_shown", {
        service,
        cta_location: ctaLocation || "unknown",
        page_path: window.location.pathname,
      });
      setPrefill({ name, email });
      setStatus("done");
    } catch {
      setStatus("error");
      trackEvent("travel_discovery_form_error", {
        service,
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
      aria-label={config.modalTitle}
    >
      <div className="fixed inset-0 bg-ink/60 backdrop-blur-sm" onClick={handleClose} />
      <div className="flex min-h-full items-center justify-center p-4">
        <div className={`relative z-10 w-full rounded-xl border border-line bg-paper shadow-xl transition-all ${status === "done" ? "max-w-3xl" : "max-w-2xl"}`}>
          {/* Header */}
          <div className="flex items-start justify-between border-b border-line px-6 py-5">
            <div className="text-left">
              <p className="text-base font-semibold text-ink">{config.modalTitle}</p>
              <p className="mt-0.5 text-xs text-ink-soft">{config.modalSubtitle}</p>
            </div>
            <button
              onClick={handleClose}
              className="ml-4 shrink-0 rounded-md p-1 text-ink-muted transition-colors hover:bg-surface hover:text-ink"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Body */}
          <div className="px-6 py-5">
            {status === "done" ? (
              <div className="flex flex-col gap-4">
                <div className="rounded-lg border border-line bg-surface px-5 py-4">
                  <div className="flex items-start gap-3">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" />
                    <div>
                      <p className="text-sm font-medium text-ink">Your request has been received.</p>
                      <p className="mt-1 text-xs leading-relaxed text-ink-soft">
                        Select a time below to schedule your discovery call. One of our travel operations specialists will reach out to confirm your slot and answer any questions beforehand.
                      </p>
                    </div>
                  </div>
                </div>
                <CalendlyInlineWidget
                  prefill={prefill}
                  url={TRAVEL_SITE.calendlyUrl !== "TRAVEL_CALENDLY_URL" ? TRAVEL_SITE.calendlyUrl : undefined}
                />
                <p className="text-center text-xs text-ink-muted">
                  Can&rsquo;t find a time that works?{" "}
                  <a
                    href={`mailto:${TRAVEL_SITE.email}`}
                    className="text-gold-dark underline underline-offset-2 hover:text-gold"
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
                      placeholder="you@yourbusiness.com"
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
                    <label className="text-xs font-medium text-ink text-left">Business Website <span className="text-ink-muted font-normal">(optional)</span></label>
                    <input
                      name="businessWebsite"
                      type="text"
                      placeholder="https://yourbusiness.com"
                      className="rounded-md border border-line bg-surface px-3 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-gold-dark focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-medium text-ink text-left">{config.businessLabel} <span className="text-gold-dark">*</span></label>
                    <input
                      name="businessName"
                      required
                      placeholder={config.businessPlaceholder}
                      className="rounded-md border border-line bg-surface px-3 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-gold-dark focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-medium text-ink text-left">Business Type <span className="text-gold-dark">*</span></label>
                    <select
                      name="businessType"
                      required
                      defaultValue=""
                      className="rounded-md border border-line bg-surface px-3 py-2.5 text-sm text-ink focus:border-gold-dark focus:outline-none"
                    >
                      <option value="" disabled>Select type</option>
                      {config.types.map((t) => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                </div>

                <div className="grid gap-4 grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-medium text-ink text-left">{config.scaleLabel} <span className="text-gold-dark">*</span></label>
                    <select
                      name="scale"
                      required
                      defaultValue=""
                      className="rounded-md border border-line bg-surface px-3 py-2.5 text-sm text-ink focus:border-gold-dark focus:outline-none"
                    >
                      <option value="" disabled>Select</option>
                      {config.scaleOptions.map((o) => <option key={o} value={o}>{o}</option>)}
                    </select>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-medium text-ink text-left">{config.coverageLabel} <span className="text-gold-dark">*</span></label>
                    <select
                      name="coverageNeeded"
                      required
                      defaultValue=""
                      className="rounded-md border border-line bg-surface px-3 py-2.5 text-sm text-ink focus:border-gold-dark focus:outline-none"
                    >
                      <option value="" disabled>Select</option>
                      {config.coverageOptions.map((c) => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                </div>

                {status === "error" && (
                  <p className="rounded-md bg-red-50 px-3 py-2 text-xs text-red-600">
                    Something went wrong. Please try again or email us at {TRAVEL_SITE.email}.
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
