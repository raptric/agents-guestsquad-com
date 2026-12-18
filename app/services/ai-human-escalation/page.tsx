import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  Check,
  ArrowRight,
  Phone,
  MessageSquare,
  AlertCircle,
  FileText,
  Zap,
  PhoneForwarded,
  Inbox,
  Mail,
  Webhook,
  ChevronDown,
} from "lucide-react";
import { Section, SectionHeading } from "@/components/site/section";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { JsonLd } from "@/components/site/json-ld";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { ServicePageViewTracker } from "@/components/site/service-page-view-tracker";
import { EscalationCalculator } from "@/components/site/escalation-calculator";
import { PartnershipButton } from "@/components/site/partnership-button";
import { buildMetadata, serviceSchema, webPageSchema, breadcrumbSchema, faqSchema } from "@/lib/seo";
import { SITE } from "@/lib/site-data";

export const dynamic = "force-dynamic";

const PATH = "/services/ai-human-escalation";

export const metadata: Metadata = buildMetadata({
  title: "Human Fallback for Hospitality AI & Escalation Services | Guest Squad",
  description:
    "Add 24/7 human fallback to your hotel AI receptionist, chatbot or voice agent. Managed guest escalations, live agent handoff and white-label support.",
  path: PATH,
  ogImage: `${SITE.url}/brand-assets/ai-human-escalation-og.webp`,
  ogImageAlt: "Guest Squad AI Human Fallback — seamless handoff from AI to hospitality-trained human agents.",
});

const FAQS = [
  {
    q: "What is human fallback for hospitality AI?",
    a: "Human fallback for hospitality AI is a managed service where trained human agents receive and assist with guest interactions transferred from an AI receptionist, chatbot or voice agent. When your AI cannot handle a request, it routes the interaction to Guest Squad. A hospitality-trained agent assists the guest using your approved procedures and coordinates further action where required.",
  },
  {
    q: "Does this work with my existing AI receptionist or chatbot?",
    a: "Guest Squad is AI-agnostic and designed to work alongside existing hospitality AI platforms without replacing them. Supported connection methods include call forwarding, warm transfers, shared inboxes, email routing and API webhooks. Specific integration approaches are confirmed during onboarding. Guest Squad does not claim native integrations with third-party platforms.",
  },
  {
    q: "How much does human escalation cost?",
    a: "The Starter plan is $29 per month plus $1.49 per text escalation and $2.99 per voice escalation. The Shared Desk plan is $59 per month plus $0.99 per text escalation and $2.49 per voice escalation. Additional active handling beyond the included time per case is billed at $0.50 per minute. Standard onboarding is free. There is no minimum usage and no long-term commitment required.",
  },
  {
    q: "How do I connect my AI platform?",
    a: "During onboarding you provide your property information, escalation procedures and authorized contacts. You then configure your AI platform to route eligible escalations to Guest Squad using your agreed method — call forwarding, shared inbox, ticket routing or webhook. Guest Squad supports routing tests before go-live. Service activation is subject to completed onboarding and successful routing tests.",
  },
  {
    q: "Do you offer white-label human support?",
    a: "Yes. Hospitality AI companies can partner with Guest Squad to deliver human escalation capabilities under their own brand. Technology Partner arrangements include wholesale interaction rates, pooled multi-property usage, shared or dedicated teams, white-label delivery and agreed service levels. Contact Guest Squad to discuss a partnership arrangement.",
  },
];

const CAPABILITIES = [
  {
    icon: PhoneForwarded,
    title: "Voice AI Human Backup",
    description: "Receive transferred calls from AI receptionists and voice agents when automated handling reaches its limits.",
  },
  {
    icon: MessageSquare,
    title: "Chatbot Human Handoff",
    description: "Assist guests when automated messaging cannot resolve their requests, taking ownership of the conversation.",
  },
  {
    icon: FileText,
    title: "Reservations & Booking Exceptions",
    description: "Assist with reservation changes, booking exceptions and special requests using approved procedures and authorized property management system (PMS) access.",
  },
  {
    icon: AlertCircle,
    title: "Guest Complaints & Service Recovery",
    description: "Handle sensitive guest complaints, billing inquiries and refund escalations within approved policies and authorized service recovery procedures.",
  },
  {
    icon: Phone,
    title: "Property & Access Coordination",
    description: "Assist with guest lockouts, self-check-in difficulties, housekeeping requests and maintenance coordination through approved property contacts.",
  },
  {
    icon: Zap,
    title: "AI Service Continuity",
    description: "Provide agreed human backup during AI interruptions and periods when internal staff are unavailable.",
  },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Choose Your Plan",
    description: "Select coverage and estimate monthly costs using the calculator below.",
  },
  {
    step: "02",
    title: "Complete Onboarding",
    description: "Provide property information, procedures and escalation contacts.",
  },
  {
    step: "03",
    title: "Connect Your AI",
    description: "Configure approved voice transfers, shared inboxes or ticket routing.",
  },
  {
    step: "04",
    title: "Go Live",
    description: "Begin routing eligible escalations after onboarding and routing tests are complete.",
  },
];

const PARTNER_BENEFITS = [
  "White-label human support",
  "Shared or dedicated agents",
  "Multi-property coverage",
  "Pooled usage and wholesale pricing",
  "Custom service levels",
  "Escalation reporting",
];

const PLANS = [
  {
    id: "starter" as const,
    name: "Starter",
    price: "$29",
    period: "/month",
    textRate: "$1.49 per text escalation",
    voiceRate: "$2.99 per voice escalation",
    features: [
      "24/7 shared human fallback",
      "Voice and messaging support",
      "No minimum usage",
      "Monthly reporting",
      "Free standard onboarding",
      "Month-to-month subscription",
    ],
    cta: "Select Starter",
    featured: false,
  },
  {
    id: "shared" as const,
    name: "Shared Desk",
    price: "$59",
    period: "/month",
    textRate: "$0.99 per text escalation",
    voiceRate: "$2.49 per voice escalation",
    features: [
      "All Starter capabilities",
      "Lower interaction rates",
      "Weekly reporting",
      "Standard integration assistance",
      "Free standard onboarding",
      "Month-to-month subscription",
    ],
    cta: "Select Shared Desk",
    featured: true,
  },
  {
    id: "partner" as const,
    name: "Technology Partner",
    price: "Custom",
    period: "",
    textRate: "Wholesale interaction rates",
    voiceRate: "Pooled multi-property usage",
    features: [
      "White-label delivery",
      "Shared or dedicated teams",
      "Agreed service levels",
      "Custom technical onboarding",
      "Escalation reporting",
    ],
    cta: "Become a Partner",
    featured: false,
  },
];

const INTEGRATION_METHODS = [
  { icon: PhoneForwarded, label: "Call forwarding and warm transfers" },
  { icon: Inbox, label: "Shared inboxes and agent consoles" },
  { icon: Mail, label: "Email and ticket routing" },
  { icon: Webhook, label: "API and webhooks, subject to technical assessment" },
];

const BILLING_TERMS = [
  "Text escalation includes up to 3 minutes of active agent handling.",
  "Voice escalation includes up to 5 minutes of active agent handling.",
  "Additional active handling is billed at $0.50 per minute.",
  "Multiple messages relating to the same issue are treated as one case within agreed billing rules.",
  "A reopened case concerning the same issue within 24 hours does not incur another base case charge; additional handling charges may apply.",
  "Unattended waiting time is not billed.",
  "Standard onboarding is free during launch.",
  "Custom integrations are separately quoted.",
  "Monthly subscriptions renew until cancelled.",
  "Actual usage charges are billed separately.",
];

const breadcrumbs = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "AI Human Escalation Desk", path: PATH },
];

const baseService = serviceSchema({
  name: "AI Human Escalation Desk for Hospitality",
  serviceType: "Managed Human Fallback and AI Escalation Services",
  description:
    "Guest Squad provides 24/7 managed human fallback for hotel AI receptionists, chatbots and voice agents. Hospitality-trained agents handle guest escalations, service recovery and operational exceptions transferred from AI systems.",
  path: PATH,
  audienceTypes: [
    "Independent and boutique hotels",
    "Hotel groups and management companies",
    "Vacation rental operators",
    "Hospitality AI technology companies",
    "Serviced apartment operators",
  ],
});

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      ...baseService,
      availableChannel: {
        "@type": "ServiceChannel",
        name: "Request AI Escalation Service",
        serviceUrl: `${SITE.url}/contact`,
      },
      category: "Hospitality AI human escalation services",
      hoursAvailable: { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"], opens: "00:00", closes: "23:59" },
      areaServed: ["United States", "United Kingdom", "Canada", "Australia", "New Zealand", "Ireland", "South Africa", "United Arab Emirates"],
      offers: [
        {
          "@type": "Offer",
          name: "Starter — base monthly subscription plus usage charges",
          description: "Base subscription $29/month. Text escalations $1.49 each. Voice escalations $2.99 each. Additional handling $0.50/min. No minimum usage.",
          price: "29",
          priceCurrency: "USD",
          priceSpecification: { "@type": "UnitPriceSpecification", price: "29", priceCurrency: "USD", unitCode: "MON" },
        },
        {
          "@type": "Offer",
          name: "Shared Desk — base monthly subscription plus usage charges",
          description: "Base subscription $59/month. Text escalations $0.99 each. Voice escalations $2.49 each. Additional handling $0.50/min. No minimum usage.",
          price: "59",
          priceCurrency: "USD",
          priceSpecification: { "@type": "UnitPriceSpecification", price: "59", priceCurrency: "USD", unitCode: "MON" },
        },
      ],
    },
    webPageSchema({
      name: "Human Fallback for Hospitality AI & Escalation Services | Guest Squad",
      description: "Add 24/7 human fallback to your hotel AI receptionist, chatbot or voice agent. Managed guest escalations, live agent handoff and white-label support.",
      path: PATH,
      dateModified: "2026-12-14",
      mainEntityId: `${SITE.url}${PATH}#service`,
    }),
    breadcrumbSchema(breadcrumbs),
    faqSchema(FAQS),
  ],
};

export default function AiHumanEscalationPage() {
  return (
    <>
      <JsonLd data={schema} />
      <ServicePageViewTracker serviceName="ai-human-escalation" />

      {/* Breadcrumbs */}
      <div className="container pt-4">
        <Breadcrumbs items={breadcrumbs} />
      </div>

      {/* Hero */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              AI Human Escalation Desk
            </p>
            <h1 className="text-4xl font-medium leading-tight text-ink md:text-5xl">
              24/7 Human Fallback for Hospitality AI
            </h1>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Connect your AI receptionist, chatbot or voice agent to hospitality-trained human support. Built for hotels, vacation rental operators and hospitality AI platforms. We handle the exceptions when your AI cannot.
            </p>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-2xl font-semibold text-ink">From $29</span>
              <span className="text-sm text-ink-soft">/month</span>
            </div>
            <p className="mt-1 text-sm text-ink-soft">
              A small monthly subscription plus usage-based charges. No minimum usage. No long-term commitment.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#pricing"
                className="inline-flex items-center gap-2 rounded-lg bg-gold-dark px-6 py-3 text-sm font-semibold text-paper transition-opacity hover:opacity-90"
              >
                Get Started
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#partnership"
                className="inline-flex items-center gap-2 rounded-lg bg-ink px-6 py-3 text-sm font-semibold text-paper transition-colors hover:bg-ink/80"
              >
                Become a Partner
              </a>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line">
            <Image
              src="/images/ai-human-escalation-hero.webp"
              alt="AI chatbot handing off a guest escalation ticket to a smiling hospitality-trained human agent wearing a headset — representing Guest Squad's AI human fallback service"
              fill
              unoptimized
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </Section>

      {/* Trust strip */}
      <section className="bg-ink py-8">
        <div className="container">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {[
              { label: "24/7 Human Fallback", sub: "Round-the-clock coverage" },
              { label: "Hospitality-Trained Agents", sub: "Industry-focused, not generic" },
              { label: "Works With Your Existing AI", sub: "No replacement required" },
              { label: "White-Label Options", sub: "Available for technology partners" },
            ].map(({ label, sub }) => (
              <div key={label} className="flex flex-col gap-1">
                <p className="text-sm font-semibold text-paper">{label}</p>
                <p className="text-xs text-paper/60">{sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <Section>
        <SectionHeading
          eyebrow="Human fallback capabilities"
          title="Human Escalation Services for Hospitality AI"
          description="Guest Squad provides outsourced AI escalation support for hotels, vacation rentals and hospitality technology companies. Hospitality-trained human agents receive AI-to-human handoffs, assist guests using approved procedures and coordinate operational exceptions when further intervention is required."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CAPABILITIES.map(({ icon: Icon, title, description }) => (
            <div key={title} className="rounded-xl border border-line bg-paper p-6">
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-surface">
                <Icon className="h-5 w-5 text-gold-dark" />
              </div>
              <h3 className="mb-2 text-sm font-semibold text-ink">{title}</h3>
              <p className="text-sm leading-relaxed text-ink-soft">{description}</p>
            </div>
          ))}
        </div>
        <p className="mt-5 text-sm text-ink-soft">
          Agents have access to available conversation context and authorized PMS or CRM access, subject to customer approval during onboarding. Escalation records document actions taken, outcomes and cases requiring further involvement from your property team. Guest Squad also provides{" "}
          <Link href="/services/hotel-answering-service" className="text-gold-dark underline underline-offset-2 hover:text-gold">hotel answering services</Link>,{" "}
          <Link href="/services/guest-messaging" className="text-gold-dark underline underline-offset-2 hover:text-gold">hotel guest messaging</Link>,{" "}
          <Link href="/services/vacation-rental-answering-service" className="text-gold-dark underline underline-offset-2 hover:text-gold">vacation rental answering</Link> and{" "}
          <Link href="/services/after-hours-support" className="text-gold-dark underline underline-offset-2 hover:text-gold">after-hours support</Link> for hospitality operators.
        </p>
      </Section>

      {/* White Label Partnership + Getting Started */}
      <Section surface id="partnership">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-start">

          {/* Left — white card: partnership */}
          <div className="rounded-lg border border-line bg-paper p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">For AI technology companies</p>
            <h2 className="mt-3 text-2xl font-medium text-ink">The Human Operations Layer Behind Your Hospitality AI</h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              Add white-label human escalation to your hospitality AI platform without building your own round-the-clock team. Guest Squad provides trained agents, managed workflows and operational support under agreed arrangements. We also offer{" "}
              <Link href="/services/dedicated-staffing" className="text-gold-dark underline underline-offset-2 hover:text-gold">dedicated remote staffing</Link> and{" "}
              <Link href="/services/central-reservations" className="text-gold-dark underline underline-offset-2 hover:text-gold">central reservations desk</Link> services.
            </p>
            <div className="mt-5 border-t border-line pt-5">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">What&apos;s included</p>
              <ul className="flex flex-col gap-2">
                {PARTNER_BENEFITS.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-sm text-ink-soft">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-dark" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-5 border-t border-line pt-4 flex flex-col gap-3">
              <p className="text-xs text-ink-muted">Custom pricing · Agreed service levels · Wholesale rates</p>
              <PartnershipButton />
              <p className="text-xs text-ink-muted">✓ White-label ready · ✓ Wholesale pricing · ✓ Dedicated support</p>
            </div>
          </div>

          {/* Right — two stacked cards */}
          <div className="flex flex-col gap-6">

            {/* What's available */}
            <div className="rounded-lg border border-line bg-paper p-7">
              <p className="mb-3 text-sm font-semibold text-ink">What shapes your partnership:</p>
              <ul className="flex flex-col gap-2.5">
                {[
                  "Agreed coverage hours and escalation workflows",
                  "Branded agent greetings and service standards",
                  "Shared or dedicated agent arrangements",
                  "Wholesale interaction rates by volume",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-ink-soft">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink-muted/50" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Getting started */}
            <div className="rounded-lg border border-line bg-paper p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark mb-4">Getting Started</p>
              <div className="flex flex-col divide-y divide-line">
                {HOW_IT_WORKS.map(({ step, title, description }) => (
                  <div key={step} className="flex items-start gap-4 py-3 first:pt-0 last:pb-0">
                    <p className="text-xs font-medium text-ink-muted w-5 shrink-0 mt-0.5">{step}</p>
                    <div>
                      <p className="text-sm font-semibold text-ink">{title}</p>
                      <p className="text-xs text-ink-soft mt-0.5">{description}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap gap-2 border-t border-line pt-4">
                {INTEGRATION_METHODS.map(({ icon: Icon, label }) => (
                  <span key={label} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1 text-xs text-ink-soft">
                    <Icon className="h-3 w-3 text-gold-dark" />
                    {label}
                  </span>
                ))}
              </div>
              <p className="mt-3 text-[11px] text-ink-muted">
                Integration approaches confirmed during onboarding. Guest Squad does not claim native integrations with third-party platforms.
              </p>
            </div>

          </div>
        </div>
      </Section>

      {/* Pricing */}
      <Section id="pricing">
        <SectionHeading
          eyebrow="Pricing"
          title="Simple, Usage-Based Human Escalation Pricing"
          description="Choose your plan and pay for the human escalations you use. Monthly subscriptions are base fees — usage charges are additional. All prices are USD."
          align="center"
        />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`flex flex-col rounded-2xl border p-8 ${plan.featured ? "border-gold bg-surface" : "border-line bg-paper"}`}
            >
              {plan.featured && (
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
                  For Higher Volumes
                </p>
              )}
              <h3 className="text-xl font-medium text-ink">{plan.name}</h3>
              <div className="mt-2 flex items-baseline gap-1">
                <span className="text-3xl font-semibold text-ink">{plan.price}</span>
                {plan.period && <span className="text-sm text-ink-muted">{plan.period}</span>}
              </div>
              <p className="mt-2 text-xs text-ink-soft">{plan.textRate}</p>
              <p className="text-xs text-ink-soft">{plan.voiceRate}</p>
              <ul className="mt-6 flex flex-1 flex-col gap-2.5">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-ink-soft">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href={plan.id === "partner" ? "#partnership" : `?plan=${plan.id}#calculator`}
                className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors ${
                  plan.featured
                    ? "bg-gold-dark text-paper hover:bg-gold"
                    : "border border-line text-ink hover:bg-surface"
                }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-xs text-ink-muted">
          Text escalation includes up to 3 minutes of active agent handling. Voice escalation includes up to 5 minutes.
          Additional active handling is $0.50/min. No long-term contract required.
        </p>
      </Section>

      {/* Calculator */}
      <Section surface id="calculator">
        <SectionHeading
          eyebrow="Pricing calculator"
          title="Calculate Your Monthly Cost"
          description="Choose your plan and enter your estimated monthly human escalations."
        />
        <div className="mt-8">
          <EscalationCalculator />
        </div>

        {/* Billing terms */}
        <details className="mt-6 rounded-xl border border-line bg-paper">
          <summary className="flex cursor-pointer items-center justify-between px-5 py-4 text-sm font-medium text-ink hover:text-gold-dark">
            How Usage Billing Works
            <ChevronDown className="h-4 w-4 shrink-0 text-ink-muted transition-transform [[open]_&]:rotate-180" />
          </summary>
          <ul className="space-y-2 px-5 pb-5 pt-1">
            {BILLING_TERMS.map((t) => (
              <li key={t} className="flex items-start gap-2 text-sm text-ink-soft">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-dark" />
                {t}
              </li>
            ))}
          </ul>
        </details>
      </Section>

      {/* Review strip */}
      <section className="border-y border-white/10 bg-ink">
        <div className="container py-5">
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-4">
            <div className="flex -space-x-2">
              {[
                { initials: "GM", bg: "bg-paper/20" },
                { initials: "OP", bg: "bg-gold/30" },
                { initials: "MG", bg: "bg-paper/15" },
                { initials: "OW", bg: "bg-gold/20" },
              ].map((av) => (
                <div
                  key={av.initials}
                  className={`flex h-8 w-8 items-center justify-center rounded-full border-2 border-ink ${av.bg} text-[10px] font-semibold text-paper`}
                >
                  {av.initials}
                </div>
              ))}
            </div>
            <p className="text-sm text-paper/70">
              Trusted by hotel and vacation rental operators —{" "}
              <a
                href="https://www.trustpilot.com/review/guestsquad.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-gold-dark underline underline-offset-2 hover:text-gold"
              >
                see what they say on Trustpilot
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <Section surface>
        <div className="grid gap-10 lg:grid-cols-[1fr_320px] lg:items-start">
          <div>
            <SectionHeading
              eyebrow="Frequently asked questions"
              title="FAQs About Hospitality AI Human Fallback"
            />
            <div className="mt-8">
              <FaqAccordion items={FAQS} defaultOpenCount={1} />
            </div>
          </div>
          <div className="lg:sticky lg:top-24">
            <div className="rounded-2xl border border-line bg-paper p-8">
              <h3 className="mb-3 text-lg font-medium text-ink">Ready to add human backup?</h3>
              <p className="mb-5 text-sm leading-relaxed text-ink-soft">
                Start from $29/month. No minimum usage, no long-term commitment.
              </p>
              <a
                href="#pricing"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gold-dark px-5 py-2.5 text-sm font-semibold text-paper transition-opacity hover:opacity-90"
              >
                See Pricing
                <ArrowRight className="h-4 w-4" />
              </a>
              <p className="mt-4 text-center text-xs text-ink-muted">Month-to-month · No obligation</p>
            </div>
            <div className="mt-6 rounded-xl border border-line bg-paper p-6">
              <p className="mb-3 text-sm font-semibold text-ink">Related services</p>
              <ul className="space-y-2 text-sm">
                <li><Link href="/services/hotel-answering-service" className="text-gold-dark underline underline-offset-2 hover:text-gold">Hotel Answering Service</Link></li>
                <li><Link href="/services/guest-messaging" className="text-gold-dark underline underline-offset-2 hover:text-gold">Hotel Guest Messaging</Link></li>
                <li><Link href="/services/central-reservations" className="text-gold-dark underline underline-offset-2 hover:text-gold">Central Reservations Desk</Link></li>
                <li><Link href="/services/vacation-rental-answering-service" className="text-gold-dark underline underline-offset-2 hover:text-gold">Vacation Rental Answering Service</Link></li>
                <li><Link href="/services/after-hours-support" className="text-gold-dark underline underline-offset-2 hover:text-gold">After-Hours Support</Link></li>
                <li><Link href="/services/dedicated-staffing" className="text-gold-dark underline underline-offset-2 hover:text-gold">Dedicated Hospitality Staffing</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* Final CTA */}
      <section className="bg-ink py-20">
        <div className="container text-center">
          <h2 className="text-3xl font-medium text-paper md:text-4xl">
            Your AI Handles the Routine. Our People Handle the Exceptions.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-paper/70">
            Add 24/7 human backup to your hospitality AI from $29/month.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href="#pricing"
              className="inline-flex items-center gap-2 rounded-lg bg-gold-dark px-8 py-4 text-sm font-semibold text-paper transition-opacity hover:opacity-90"
            >
              Get Started
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#partnership"
              className="inline-flex items-center gap-2 rounded-lg border border-paper/30 px-8 py-4 text-sm font-semibold text-paper transition-colors hover:border-paper/60"
            >
              Become a Partner
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
