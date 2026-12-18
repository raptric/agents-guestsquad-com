"use client";

import { useState, useEffect } from "react";
import { ArrowRight, RefreshCw } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

type Plan = "starter" | "shared";

const CONFIG = {
  starter: {
    label: "Starter",
    monthlyFeeCents: 2900,
    textCents: 149,
    voiceCents: 299,
    handlingCents: 50,
  },
  shared: {
    label: "Shared Desk",
    monthlyFeeCents: 5900,
    textCents: 99,
    voiceCents: 249,
    handlingCents: 50,
  },
};

function formatUSD(cents: number): string {
  return "$" + (cents / 100).toFixed(2);
}

function clampInt(val: number): number {
  return Math.max(0, Math.floor(isNaN(val) ? 0 : val));
}

function calcTotal(plan: Plan, text: number, voice: number, minutes: number): number {
  const c = CONFIG[plan];
  return c.monthlyFeeCents + text * c.textCents + voice * c.voiceCents + minutes * c.handlingCents;
}

export interface EscalationCalculatorProps {
  initialPlan?: Plan;
  onGetStarted?: (plan: Plan, text: number, voice: number, minutes: number) => void;
}

export function EscalationCalculator({ initialPlan, onGetStarted }: EscalationCalculatorProps) {
  const [plan, setPlan] = useState<Plan>(initialPlan ?? "starter");
  const [text, setText] = useState(50);
  const [voice, setVoice] = useState(25);
  const [minutes, setMinutes] = useState(0);
  const [tracked, setTracked] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const p = params.get("plan");
    if (p === "starter" || p === "shared") setPlan(p);
  }, []);

  function handlePlan(p: Plan) {
    setPlan(p);
    trackEvent("escalation_plan_selected", { plan: p });
  }

  function handleInput(setter: (v: number) => void) {
    return (e: React.ChangeEvent<HTMLInputElement>) => {
      setter(clampInt(Number(e.target.value)));
      if (!tracked) {
        trackEvent("escalation_calculator_used", {});
        setTracked(true);
      }
    };
  }

  const starterTotal = calcTotal("starter", text, voice, minutes);
  const sharedTotal = calcTotal("shared", text, voice, minutes);
  const currentTotal = plan === "starter" ? starterTotal : sharedTotal;
  const altPlan: Plan = plan === "starter" ? "shared" : "starter";
  const altTotal = plan === "starter" ? sharedTotal : starterTotal;
  const savings = currentTotal - altTotal;
  const showSwitch = savings > 0;

  function handleSwitch() {
    setPlan(altPlan);
    trackEvent("escalation_recommended_plan_switched", { switched_to: altPlan });
  }

  function handleGetStarted() {
    trackEvent("escalation_get_started_clicked", { plan, text_cases: text, voice_calls: voice, extra_minutes: minutes });
    onGetStarted?.(plan, text, voice, minutes);
  }

  const c = CONFIG[plan];

  const inputClass =
    "w-full rounded-md border border-line bg-paper px-3 py-2 text-sm text-ink focus:border-gold-dark focus:outline-none";
  const labelClass = "mb-1.5 block text-xs font-medium text-ink";

  return (
    <div className="rounded-xl border border-line bg-paper">
      <div className="grid gap-0 lg:grid-cols-2">

        {/* Left — inputs */}
        <div className="p-6 lg:p-8">
          <p className="mb-5 text-sm font-semibold text-ink">Configure your estimate</p>

          {/* Plan selector */}
          <div className="mb-5" role="group" aria-labelledby="calc-plan-label">
            <p id="calc-plan-label" className={labelClass}>Plan</p>
            <div className="grid grid-cols-2 gap-2">
              {(["starter", "shared"] as Plan[]).map((p) => (
                <button
                  key={p}
                  onClick={() => handlePlan(p)}
                  aria-pressed={plan === p}
                  className={`rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors ${
                    plan === p
                      ? "border-gold-dark bg-gold-dark/5 text-ink"
                      : "border-line bg-paper text-ink-soft hover:border-ink-muted"
                  }`}
                >
                  {CONFIG[p].label}
                </button>
              ))}
            </div>
          </div>

          {/* Text escalations */}
          <div className="mb-4">
            <label htmlFor="calc-text" className={labelClass}>
              Estimated monthly text escalations
            </label>
            <input
              id="calc-text"
              type="number"
              min={0}
              step={1}
              value={text}
              onChange={handleInput(setText)}
              className={inputClass}
            />
            <input
              type="range"
              min={0}
              max={300}
              step={1}
              value={text}
              onChange={handleInput(setText)}
              className="mt-2 w-full accent-gold-dark"
              aria-label="Text escalations slider"
              tabIndex={-1}
            />
          </div>

          {/* Voice escalations */}
          <div className="mb-4">
            <label htmlFor="calc-voice" className={labelClass}>
              Estimated monthly voice escalations
            </label>
            <input
              id="calc-voice"
              type="number"
              min={0}
              step={1}
              value={voice}
              onChange={handleInput(setVoice)}
              className={inputClass}
            />
            <input
              type="range"
              min={0}
              max={150}
              step={1}
              value={voice}
              onChange={handleInput(setVoice)}
              className="mt-2 w-full accent-gold-dark"
              aria-label="Voice escalations slider"
              tabIndex={-1}
            />
          </div>

          {/* Additional minutes */}
          <div className="mb-2">
            <label htmlFor="calc-minutes" className={labelClass}>
              Additional handling minutes{" "}
              <span className="font-normal text-ink-muted">(optional)</span>
            </label>
            <input
              id="calc-minutes"
              type="number"
              min={0}
              step={1}
              value={minutes}
              onChange={handleInput(setMinutes)}
              className={inputClass}
            />
            <p className="mt-1 text-[11px] text-ink-muted">
              Billed at $0.50/min beyond included handling time per case.
            </p>
          </div>
        </div>

        {/* Right — bill */}
        <div className="flex flex-col border-t border-line p-6 lg:border-l lg:border-t-0 lg:p-8">
          <p className="mb-5 text-sm font-semibold text-ink">
            Estimated monthly bill — {c.label}
          </p>

          <div className="flex flex-1 flex-col gap-2 text-sm">
            <div className="flex justify-between text-ink-soft">
              <span>{c.label} subscription</span>
              <span>{formatUSD(c.monthlyFeeCents)}</span>
            </div>
            <div className="flex justify-between text-ink-soft">
              <span>Text escalations ({text} × {formatUSD(c.textCents)})</span>
              <span>{formatUSD(text * c.textCents)}</span>
            </div>
            <div className="flex justify-between text-ink-soft">
              <span>Voice escalations ({voice} × {formatUSD(c.voiceCents)})</span>
              <span>{formatUSD(voice * c.voiceCents)}</span>
            </div>
            {minutes > 0 && (
              <div className="flex justify-between text-ink-soft">
                <span>Additional handling ({minutes} min × $0.50)</span>
                <span>{formatUSD(minutes * c.handlingCents)}</span>
              </div>
            )}
            <div className="flex justify-between text-ink-soft">
              <span>Standard onboarding</span>
              <span className="text-gold-dark">Free</span>
            </div>
            <div className="mt-3 flex justify-between border-t border-line pt-3 text-base font-semibold text-ink">
              <span>Estimated monthly total</span>
              <span aria-live="polite" aria-atomic="true">{formatUSD(currentTotal)}</span>
            </div>
          </div>

          {/* Plan recommendation */}
          {showSwitch && (
            <div className="mt-4 rounded-lg border border-gold-dark/30 bg-gold-dark/5 px-4 py-3">
              <p className="text-xs text-ink-soft">
                You could save{" "}
                <span className="font-semibold text-ink">{formatUSD(savings)}/month</span> with the{" "}
                <span className="font-semibold text-ink">{CONFIG[altPlan].label}</span> plan.
              </p>
              <button
                onClick={handleSwitch}
                className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-gold-dark hover:text-gold"
              >
                <RefreshCw className="h-3 w-3" />
                Switch to {CONFIG[altPlan].label}
              </button>
            </div>
          )}

          <p className="mt-4 text-[11px] leading-relaxed text-ink-muted">
            This estimate is based on your selected package and expected usage. Your actual bill
            depends on actual escalations and additional handling time. Taxes excluded.
          </p>

          <button
            onClick={handleGetStarted}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gold-dark px-5 py-3 text-sm font-semibold text-paper transition-colors hover:bg-gold"
          >
            Get Started With {c.label}
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
