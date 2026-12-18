// Force dynamic so Vercel edge middleware runs before CDN cache (required for AI router UA detection)
export const dynamic = "force-dynamic";

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CoverageReviewButton } from "@/components/site/coverage-review-button";
import { ButtonLink } from "@/components/site/button-link";
import { Section, SectionHeading } from "@/components/site/section";
import { PlatformLogos } from "@/components/site/platform-logos";
import { buildMetadata, faqSchema, webPageSchema, organizationSchema, websiteSchema } from "@/lib/seo";
import { JsonLd } from "@/components/site/json-ld";
import { FaqAccordion } from "@/components/site/faq-accordion";

export const metadata: Metadata = {
  ...buildMetadata({
    title: "Hospitality Call Center & Guest Operations | Guest Squad",
    description:
      "Managed hospitality call center and outsourcing services for hotels and vacation rentals. 24/7 guest support, reservations, messaging and back office operations.",
    path: "",
  }),
  other: {
    "business-profile-verification": "_NqK7AdymdqB-hRtWbUbkM-JWaGh1jNfTBIo6vGA8i8",
  },
};

const HOME_FAQS = [
  {
    q: "What is a hospitality call center?",
    a: "A hospitality call center provides guest communication and reservation support for hotels, resorts and vacation rental businesses. Guest Squad extends this model through managed guest messaging, OTA inbox management and approved operational support within existing property systems.",
  },
  {
    q: "What hospitality operations can I outsource to Guest Squad?",
    a: "Guest Squad supports guest calls, reservations, messaging, OTA inbox management, after-hours coverage and agreed back-office activities. Coverage is customized according to your property requirements and operating procedures.",
  },
  {
    q: "Can Guest Squad work within our existing PMS and under our brand?",
    a: "Yes. Our teams work within approved property management and communication systems, following your brand guidelines, property procedures and escalation requirements. System access and workflows are agreed during onboarding.",
  },
  {
    q: "How much does hospitality outsourcing cost?",
    a: "Pricing depends on coverage hours, workload, communication channels, service scope and whether you require shared or dedicated agents. Guest Squad provides coverage proposals based on your operational requirements.",
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={[
          organizationSchema(),
          websiteSchema(),
          webPageSchema({
            name: "Hospitality Call Center & Guest Operations | Guest Squad",
            description: "Managed hospitality call center and outsourcing services for hotels and vacation rentals. 24/7 guest support, reservations, messaging and back office operations.",
            path: "/",
            inLanguage: "en",
            dateModified: "2026-12-14",
            primaryImageUrl: "https://guestsquad.com/brand-assets/og-image.jpg",
            primaryImageAlt: "Guest Squad — Hospitality Call Center & Guest Operations",
            about: { "@id": "https://guestsquad.com/#organization" },
            mainEntityId: "https://guestsquad.com/#organization",
            mentions: [
              { "@type": "Organization", "name": "Booking.com", "sameAs": "https://en.wikipedia.org/wiki/Booking.com" },
              { "@type": "Organization", "name": "Expedia", "sameAs": "https://en.wikipedia.org/wiki/Expedia_Group" },
              { "@type": "Organization", "name": "Airbnb", "sameAs": "https://en.wikipedia.org/wiki/Airbnb" },
              { "@type": "Organization", "name": "Vrbo" },
            ],
          }),
          faqSchema(HOME_FAQS),
        ]}
      />

      {/* HERO */}
      <section className="border-b border-line bg-paper">
        <div className="container grid items-center gap-10 py-16 md:grid-cols-2 md:py-22">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              Managed Hospitality Outsourcing
            </p>
            <h1 className="text-4xl font-medium leading-[1.08] tracking-tight text-ink md:text-5xl">
              24/7 Hospitality Call Center &amp; Guest Operations
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-ink-soft">
              Capture more booking opportunities, deliver responsive guest support and reduce the operational workload on your property teams.
            </p>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-ink-soft">
              Guest Squad provides hospitality-trained teams for hotels, hotel groups and vacation rental operators, managing guest calls, reservations, messaging and back-office operations within your existing systems.
            </p>
            <div className="mt-7 flex flex-col gap-4 sm:flex-row">
              <CoverageReviewButton variant="gold" size="lg" ctaLocation="homepage_hero">
                Get a Coverage Quote
              </CoverageReviewButton>
              <a
                href="#solutions"
                className="inline-flex items-center justify-center rounded-lg border border-line px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-ink/40 hover:bg-surface"
              >
                Explore Our Services
              </a>
            </div>
            <p className="mt-6 text-xs font-medium tracking-wide text-ink-muted">Your brand. Your systems. Our people.</p>
          </div>

          <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-line bg-surface md:aspect-[4/3]">
            <Image
              src="/hotel-lobby-hero.webp"
              alt="Lively boutique hotel lobby and reception desk with staff at the front desk"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/10 via-transparent to-transparent" />
          </div>
        </div>
      </section>

      {/* REASSURANCE STRIP */}
      <section className="border-b border-line bg-ink">
        <div className="container py-6">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {[
              {
                icon: (
                  <svg className="h-5 w-5 text-gold" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" /></svg>
                ),
                label: "24/7 Coverage",
                sub: "Flexible service hours",
              },
              {
                icon: (
                  <svg className="h-5 w-5 text-gold" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" /></svg>
                ),
                label: "Hospitality-Trained Teams",
                sub: "Real human support",
              },
              {
                icon: (
                  <svg className="h-5 w-5 text-gold" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 0 1-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0 1 15 18.257V17.25m6-12V15a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 15V5.25m18 0A2.25 2.25 0 0 0 18.75 3H5.25A2.25 2.25 0 0 0 3 5.25m18 0H3" /></svg>
                ),
                label: "Your Existing Systems",
                sub: "No mandatory software migration",
              },
              {
                icon: (
                  <svg className="h-5 w-5 text-gold" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z" /></svg>
                ),
                label: "Your Brand & Procedures",
                sub: "Property-specific service delivery",
              },
            ].map((item) => (
              <div key={item.label} className="flex items-start gap-3">
                <div className="mt-0.5 shrink-0">{item.icon}</div>
                <div>
                  <p className="text-sm font-semibold text-paper">{item.label}</p>
                  <p className="mt-0.5 text-xs text-paper/50">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FLAGSHIP SOLUTIONS */}
      <Section id="solutions">
        <SectionHeading
          eyebrow="Our Services"
          title="Hospitality Outsourcing Solutions Built Around Your Business"
          align="center"
          className="mx-auto"
        />
        <p className="mt-4 text-center text-sm leading-relaxed text-ink-soft max-w-2xl mx-auto">
          From independent hotels to multi-property portfolios, Guest Squad provides managed hospitality support aligned with your operating model, guest requirements and coverage needs.
        </p>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">

          {/* For independent hotels */}
          <div className="flex flex-col rounded-lg border border-line bg-paper p-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-gold-dark">For independent hotels</p>
            <h3 className="mt-2 text-lg font-medium text-ink">
              <Link href="/services/hotel-answering-service" className="hover:text-gold transition-colors">
                Hotel Answering Service
              </Link>
            </h3>
            <p className="mt-3 grow text-sm leading-relaxed text-ink-soft">
              Extend your front desk with live guest support, reservation assistance, after-hours coverage and overflow call handling.
            </p>
            <div className="mt-5">
              <Link href="/services/hotel-answering-service" className="text-sm font-medium text-gold-dark underline underline-offset-2 hover:text-gold">
                Explore Hotel Answering Service →
              </Link>
            </div>
          </div>

          {/* For hotel groups */}
          <div className="flex flex-col rounded-lg border border-gold/40 bg-paper p-7 shadow-sm">
            <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-gold-dark">For hotel groups &amp; portfolios</p>
            <h3 className="mt-2 text-lg font-medium text-ink">
              <Link href="/services/central-reservations" className="hover:text-gold transition-colors">
                Central Reservations Desk
              </Link>
            </h3>
            <p className="mt-3 grow text-sm leading-relaxed text-ink-soft">
              Centralize reservation inquiries, direct bookings and guest communication across multiple properties through a managed reservations team.
            </p>
            <div className="mt-5">
              <Link href="/services/central-reservations" className="text-sm font-medium text-gold-dark underline underline-offset-2 hover:text-gold">
                Explore Central Reservations →
              </Link>
            </div>
          </div>

          {/* For vacation rentals */}
          <div className="flex flex-col rounded-lg border border-line bg-paper p-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-gold-dark">For vacation rental operators</p>
            <h3 className="mt-2 text-lg font-medium text-ink">
              <Link href="/services/vacation-rental-answering-service" className="hover:text-gold transition-colors">
                Vacation Rental Answering Service
              </Link>
            </h3>
            <p className="mt-3 grow text-sm leading-relaxed text-ink-soft">
              Manage guest communication, booking inquiries, check-in assistance and operational escalations across your short-term rental portfolio.
            </p>
            <div className="mt-5">
              <Link href="/services/vacation-rental-answering-service" className="text-sm font-medium text-gold-dark underline underline-offset-2 hover:text-gold">
                Explore Vacation Rental Answering Service →
              </Link>
            </div>
          </div>

        </div>
      </Section>

      {/* OPERATIONAL CAPABILITIES */}
      <Section id="capabilities" surface>
        <SectionHeading
          eyebrow="Hospitality Contact Center"
          title="More Than a Hospitality Answering Service"
          align="center"
          className="mx-auto"
        />
        <p className="mt-4 text-center text-sm leading-relaxed text-ink-soft max-w-2xl mx-auto">
          Our hospitality contact center teams support guest-facing and back-office workflows, working within your approved systems and operating procedures.
        </p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" /></svg>,
              title: "Reservation Support",
              desc: "Handle booking inquiries, approved reservation changes and guest confirmations.",
              href: "/services/reservation-support",
              cta: "Explore Reservation Support",
            },
            {
              icon: <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 0 1 .865-.501 48.172 48.172 0 0 0 3.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z" /></svg>,
              title: "Guest Messaging",
              desc: "Respond to guest inquiries across email, SMS, WhatsApp and supported messaging platforms.",
              href: "/services/guest-messaging",
              cta: "Explore Guest Messaging",
            },
            {
              icon: <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253M3.284 14.253A8.962 8.962 0 0 1 3 12c0-1.272.263-2.483.738-3.582" /></svg>,
              title: "OTA Inbox Management",
              desc: "Manage guest communication across Booking.com, Expedia, Airbnb and supported OTA channels.",
              href: "/services/ota-inbox-management",
              cta: "Explore OTA Inbox Management",
            },
            {
              icon: <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z" /></svg>,
              title: "After-Hours Support",
              desc: "Maintain guest support outside normal operating hours, including urgent escalation handling.",
              href: "/services/after-hours-support",
              cta: "Explore After-Hours Support",
            },
            {
              icon: <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" /></svg>,
              title: "Airbnb Guest Support",
              desc: "Assist with Airbnb guest messages, check-in questions and approved operational workflows.",
              href: "/services/airbnb-guest-support",
              cta: "Explore Airbnb Guest Support",
            },
            {
              icon: <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 0 0 6 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0 1 18 16.5h-2.25m-7.5 0h7.5m-7.5 0-1 3m8.5-3 1 3m0 0 .5 1.5m-.5-1.5h-9.5m0 0-.5 1.5" /></svg>,
              title: "Back Office Operations",
              desc: "Support remote night audits, reconciliation, billing administration and exception reporting.",
              href: "/services/back-office-operations",
              cta: "Explore Back Office Operations",
            },
          ].map((item) => (
            <div key={item.title} className="flex flex-col rounded-lg border border-line bg-paper p-6">
              <div className="mb-3 text-gold-dark">{item.icon}</div>
              <h3 className="text-sm font-semibold text-ink">{item.title}</h3>
              <p className="mt-2 grow text-sm leading-relaxed text-ink-soft">{item.desc}</p>
              <div className="mt-4">
                <Link href={item.href} className="text-xs font-medium text-gold-dark underline underline-offset-2 hover:text-gold">
                  {item.cta} →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* COVERAGE & DELIVERY MODELS */}
      <Section id="coverage" surface>
        <SectionHeading
          eyebrow="Coverage Options"
          title="Flexible Hospitality Support, Built Around Your Operations"
          align="center"
          className="mx-auto"
        />
        <div className="mt-8 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4 rounded-lg overflow-hidden">
          {[
            { label: "24/7 Managed Support", line: "Continuous guest communication and agreed operational coverage." },
            { label: "After-Hours & Overnight", line: "Extend your team beyond normal operating hours." },
            { label: "Overflow & Seasonal Support", line: "Additional capacity during peak demand and busy periods." },
            { label: "Dedicated Hospitality Teams", line: "Assigned agents for consistent, property-specific workflows." },
          ].map((item) => (
            <div key={item.label} className="flex flex-col gap-2 bg-paper px-6 py-7">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark">{item.label}</p>
              <p className="text-sm leading-relaxed text-ink-soft">{item.line}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          <div className="rounded-lg border border-line bg-paper p-6">
            <h3 className="text-sm font-semibold text-ink">Dedicated Hospitality Staffing</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              Build an assigned remote team trained around your property operations, systems and service requirements.
            </p>
            <Link href="/services/dedicated-staffing" className="mt-4 inline-block text-sm font-medium text-gold-dark underline underline-offset-2 hover:text-gold">
              Explore Dedicated Staffing →
            </Link>
          </div>
          <div className="rounded-lg border border-line bg-paper p-6">
            <h3 className="text-sm font-semibold text-ink">AI Human Escalation Desk</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              Connect your existing AI-powered guest communication workflows with trained human agents who can handle approved exceptions and complex guest requests.
            </p>
            <Link href="/services/ai-human-escalation" className="mt-4 inline-block text-sm font-medium text-gold-dark underline underline-offset-2 hover:text-gold">
              Explore AI Human Escalation →
            </Link>
          </div>
        </div>
        <p className="mt-5 text-center text-xs text-ink-muted">
          Guest Squad provides human escalation support. Supported handoff methods are confirmed during onboarding.
        </p>
      </Section>

      {/* BUSINESS OUTCOMES */}
      <Section id="outcomes">
        <SectionHeading
          eyebrow="Why Operators Choose Guest Squad"
          title="Hospitality Outsourcing That Supports Your Bottom Line"
          align="center"
          className="mx-auto"
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {[
            {
              icon: <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" /></svg>,
              title: "Capture More Booking Opportunities",
              body: "Provide responsive reservation handling when your property team is busy, unavailable or outside normal operating hours.",
            },
            {
              icon: <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z" /></svg>,
              title: "Maintain a Consistent Guest Experience",
              body: "Deliver responsive guest communication under your property brand and according to your approved service standards.",
            },
            {
              icon: <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" /></svg>,
              title: "Reduce Operational Workload",
              body: "Move repetitive guest inquiries, reservations and administrative tasks away from your on-site teams.",
            },
            {
              icon: <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 0 0 6 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0 1 18 16.5h-2.25m-7.5 0h7.5m-7.5 0-1 3m8.5-3 1 3m0 0 .5 1.5m-.5-1.5h-9.5m0 0-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6" /></svg>,
              title: "Scale Without Expanding Your Front Desk",
              body: "Extend coverage across properties, communication channels and seasonal demand without building an entirely new internal team.",
            },
          ].map((item) => (
            <div key={item.title} className="flex gap-5 rounded-lg border border-line bg-paper p-6">
              <div className="mt-0.5 shrink-0 text-gold-dark">{item.icon}</div>
              <div>
                <h3 className="text-sm font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.body}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* HOW COVERAGE STARTS */}
      <Section id="how-it-works" surface>
        <SectionHeading
          eyebrow="Getting started"
          title="How coverage starts."
          align="center"
          className="mx-auto"
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {[
            { n: "01", title: "Property brief", body: "We cover your rates, policies, escalation rules and how you talk to guests." },
            { n: "02", title: "System access", body: "You give us access to your PMS, inbox and booking tools." },
            { n: "03", title: "Go-live", body: "Coverage starts once your brief, system access and escalation contacts are agreed." },
          ].map((step) => (
            <div key={step.n} className="flex gap-4 rounded-lg border border-line bg-paper p-6">
              <span className="mt-0.5 text-xs font-semibold tabular-nums text-ink-muted">{step.n}</span>
              <div>
                <p className="text-sm font-medium text-ink">{step.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{step.body}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-8 flex justify-center">
          <CoverageReviewButton variant="gold" ctaLocation="homepage_how_it_works">
            Get a Coverage Quote
          </CoverageReviewButton>
        </div>
      </Section>

      {/* TECHNOLOGY COMPATIBILITY */}
      <PlatformLogos
        heading="We Work Within Your Existing Hospitality Systems"
        description="Your technology stays yours. Our teams work within approved property management systems, reservation platforms, OTA extranets and guest communication tools, using the access and procedures agreed during onboarding."
        pmsFirst
      />

      {/* SOCIAL PROOF STRIP */}
      <section id="reviews" className="border-y border-line bg-surface">
        <div className="container py-5">
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-4">
            {/* Avatar stack */}
            <div className="flex -space-x-2">
              {[
                { initials: "GM", bg: "bg-ink/20" },
                { initials: "OP", bg: "bg-gold/30" },
                { initials: "MG", bg: "bg-ink/15" },
                { initials: "OW", bg: "bg-gold/20" },
              ].map((av) => (
                <div
                  key={av.initials}
                  className={`flex h-8 w-8 items-center justify-center rounded-full border-2 border-surface ${av.bg} text-[10px] font-semibold text-ink-soft`}
                >
                  {av.initials}
                </div>
              ))}
            </div>
            {/* Text */}
            <p className="text-sm text-ink-soft">
              Trusted by independent hotel operators —{" "}
              <a
                href="https://www.trustpilot.com/review/guestsquad.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-ink underline underline-offset-2 hover:text-gold-dark"
              >
                see what they say on Trustpilot
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* PRICING & ONBOARDING */}
      <Section id="pricing">
        <SectionHeading
          eyebrow="Getting Started"
          title="Start With the Coverage You Need"
          align="center"
          className="mx-auto"
        />
        <p className="mt-4 text-center text-sm leading-relaxed text-ink-soft max-w-2xl mx-auto">
          Whether you need overnight guest support, reservation overflow or a fully managed hospitality team, we help define a coverage model based on your operating hours, workload, communication channels and service requirements.
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {[
            { n: "01", title: "Define Your Scope", body: "Review properties, channels, coverage and operating requirements." },
            { n: "02", title: "Train & Configure", body: "Establish approved system access, procedures and escalation rules." },
            { n: "03", title: "Launch & Review", body: "Begin agreed coverage and review operational performance." },
          ].map((step) => (
            <div key={step.n} className="flex gap-4 rounded-lg border border-line bg-paper p-6">
              <span className="mt-0.5 text-xs font-semibold tabular-nums text-ink-muted">{step.n}</span>
              <div>
                <p className="text-sm font-medium text-ink">{step.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{step.body}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-8 flex justify-center">
          <CoverageReviewButton variant="gold" size="lg" ctaLocation="homepage_pricing_cta">
            Get a Coverage Quote
          </CoverageReviewButton>
        </div>
        <p className="mt-5 text-center text-xs text-ink-muted">
          Flexible pricing based on your operations. Pilot engagements may be available depending on the agreed scope and coverage requirements.
        </p>
      </Section>

      {/* FAQ + STICKY */}
      <Section id="guides" surface>
        <div className="grid gap-10 lg:grid-cols-[1fr_320px] lg:items-start">
          {/* Left column: FAQ only */}
          <div id="faq" className="rounded-lg border border-line bg-paper p-7">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Common Questions</p>
            <h2 className="text-2xl font-medium text-ink">Frequently Asked Questions</h2>
            <div className="mt-6">
              <FaqAccordion items={HOME_FAQS} defaultOpenCount={2} />
            </div>
          </div>

          {/* Sticky card */}
          <div className="rounded-lg border border-line bg-paper p-7 h-fit lg:sticky lg:top-8">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-gold-dark mb-2">Next Step</p>
            <h3 className="text-xl font-medium text-ink mb-3">
              Not sure which service fits?
            </h3>
            <p className="text-sm leading-relaxed text-ink-soft mb-5">
              Tell us about your property and coverage gaps. We&apos;ll identify the right service and coverage hours for your operation.
            </p>
            <CoverageReviewButton variant="gold" ctaLocation="homepage_guides_sticky" className="w-full justify-center">
              Get a Coverage Quote
            </CoverageReviewButton>
            <div className="mt-6 border-t border-line pt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted mb-3">Guides</p>
              <div className="flex flex-col divide-y divide-line">
                {[
                  { label: "Answering service cost", detail: "What coverage costs and what drives the price.", href: "/resources/hotel-answering-service-cost" },
                  { label: "Human vs AI answering", detail: "Where each one fits.", href: "/resources/hotel-answering-service-vs-ai-voice" },
                  { label: "Hotel missed call revenue calculator", detail: "Estimate what unanswered calls cost you.", href: "/resources/missed-booking-calculator" },
                ].map((guide) => (
                  <Link key={guide.href} href={guide.href} className="flex flex-col py-3 hover:opacity-80 transition-opacity">
                    <p className="text-sm text-gold-dark underline underline-offset-2">{guide.label}</p>
                    <p className="mt-0.5 text-xs text-ink-soft">{guide.detail}</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* FINAL CTA */}
      <section className="border-t border-line bg-ink">
        <div className="container py-16 text-center md:py-20">
          <h2 className="text-3xl font-medium text-paper md:text-4xl">Extend Your Hospitality Team Without Expanding Your Front Desk</h2>
          <p className="mt-4 mx-auto max-w-xl text-base leading-relaxed text-paper/60">
            Tell us about your properties, guest communication requirements and coverage needs. We will help define a managed support model around your operations.
          </p>
          <div className="mt-8">
            <CoverageReviewButton variant="gold" size="lg" ctaLocation="homepage_final_cta">
              Get a Coverage Quote
            </CoverageReviewButton>
          </div>
          <p className="mt-5 text-xs text-paper/40">Flexible coverage. Hospitality-trained people. Your existing systems.</p>
        </div>
      </section>
    </>
  );
}
