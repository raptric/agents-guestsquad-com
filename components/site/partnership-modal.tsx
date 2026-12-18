"use client";

import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { X, Loader2, Check } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { CalendlyInlineWidget } from "@/components/site/calendly-inline-widget";

const PLATFORM_TYPES = [
  "AI receptionist / voice agent",
  "Hotel chatbot / messaging platform",
  "Property management system (PMS)",
  "Guest experience platform",
  "Vacation rental / STR platform",
  "Other hospitality tech",
];

const ACTIVE_PROPERTIES = [
  "Pre-launch / pilot stage",
  "1–10 properties",
  "11–50 properties",
  "51–200 properties",
  "200+ properties",
];

const PARTNERSHIP_GOALS = [
  "Add human fallback to my AI product",
  "White-label escalation under my brand",
  "Wholesale escalation rates for my clients",
  "Explore partnership options",
];

function getUtmParam(search: string, key: string): string {
  return new URLSearchParams(search).get(key) ?? "";
}

interface PartnershipModalProps {
  open: boolean;
  onClose: () => void;
}

export function PartnershipModal({ open, onClose }: PartnershipModalProps) {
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

  useEffect(() => { setMounted(true); }, []);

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

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  function handleFormStart() {
    if (startedRef.current) return;
    startedRef.current = true;
    trackEvent("partnership_form_start", { page_path: window.location.pathname });
  }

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
      companyName: get("companyName"),
      platformName: get("platformName"),
      platformType: get("platformType"),
      activeProperties: get("activeProperties"),
      partnershipGoal: get("partnershipGoal"),
      phone: get("phone"),
      website: get("website"),
      ...tracking,
    };

    try {
      const res = await fetch("/api/partnership", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Server error");
      trackEvent("partnership_form_submit", {
        platform_type: data.platformType || "unknown",
        partnership_goal: data.partnershipGoal || "unknown",
        page_path: window.location.pathname,
      });
      setPrefill({ name, email });
      setStatus("done");
    } catch {
      setStatus("error");
      trackEvent("partnership_form_error", { page_path: window.location.pathname });
    }
  }

  if (!open || !mounted) return null;

  const inputClass = "rounded-md border border-line bg-surface px-3 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-gold-dark focus:outline-none";
  const labelClass = "text-xs font-medium text-ink text-left";

  return createPortal(
    <div
      className="fixed inset-0 z-[200] overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Become a Technology Partner"
    >
      <div className="fixed inset-0 bg-ink/60 backdrop-blur-sm" onClick={handleClose} />
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative z-10 w-full max-w-2xl rounded-xl border border-line bg-paper shadow-xl">

          {/* Header */}
          <div className="flex items-start justify-between border-b border-line px-6 py-5">
            <div className="text-left">
              <p className="text-base font-semibold text-ink">Become a Technology Partner</p>
              <p className="mt-0.5 text-xs text-ink-soft">Tell us about your platform and we&rsquo;ll reach out to arrange a call.</p>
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
                      <p className="text-sm font-medium text-ink">Your enquiry has been received.</p>
                      <p className="mt-1 text-xs leading-relaxed text-ink-soft">
                        Select a time below to schedule your partnership call. One of our team will reach out to confirm and answer any questions beforehand.
                      </p>
                    </div>
                  </div>
                </div>
                <CalendlyInlineWidget prefill={prefill} />
                <p className="text-center text-xs text-ink-muted">
                  Can&rsquo;t find a time?{" "}
                  <a href="mailto:info@guestsquad.com" className="text-gold-dark underline underline-offset-2 hover:text-gold">
                    Email us directly
                  </a>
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
                {/* Honeypot */}
                <input type="text" name="website" tabIndex={-1} aria-hidden="true" className="hidden" />

                {/* Row 1: Name + Email */}
                <div className="grid gap-4 grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <label className={labelClass}>Name <span className="text-gold-dark">*</span></label>
                    <input name="name" required placeholder="Your full name" className={inputClass} />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className={labelClass}>Work Email <span className="text-gold-dark">*</span></label>
                    <input name="email" type="email" required placeholder="you@yourplatform.com" className={inputClass} />
                  </div>
                </div>

                {/* Row 2: Company + Phone */}
                <div className="grid gap-4 grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <label className={labelClass}>Company Name <span className="text-gold-dark">*</span></label>
                    <input name="companyName" required placeholder="Acme AI Inc." className={inputClass} />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className={labelClass}>Phone <span className="text-ink-muted font-normal">(optional)</span></label>
                    <input name="phone" type="tel" placeholder="+1 555 000 0000" className={inputClass} />
                  </div>
                </div>

                {/* Row 3: Platform Name + Type */}
                <div className="grid gap-4 grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <label className={labelClass}>Product / Platform Name <span className="text-ink-muted font-normal">(optional)</span></label>
                    <input name="platformName" placeholder="e.g. HotelBot Pro" className={inputClass} />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className={labelClass}>Platform Type <span className="text-gold-dark">*</span></label>
                    <select name="platformType" required defaultValue="" className={inputClass}>
                      <option value="" disabled>Select type</option>
                      {PLATFORM_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                </div>

                {/* Row 4: Active Properties + Goal */}
                <div className="grid gap-4 grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <label className={labelClass}>Active Properties / Clients <span className="text-gold-dark">*</span></label>
                    <select name="activeProperties" required defaultValue="" className={inputClass}>
                      <option value="" disabled>Select range</option>
                      {ACTIVE_PROPERTIES.map((p) => <option key={p} value={p}>{p}</option>)}
                    </select>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className={labelClass}>Partnership Goal <span className="text-gold-dark">*</span></label>
                    <select name="partnershipGoal" required defaultValue="" className={inputClass}>
                      <option value="" disabled>Select goal</option>
                      {PARTNERSHIP_GOALS.map((g) => <option key={g} value={g}>{g}</option>)}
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
                    "Submit Partnership Enquiry"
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
