export const dynamic = "force-dynamic";

import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Section, SectionHeading } from "@/components/site/section";
import { CtaSection } from "@/components/site/cta-section";
import { CoverageReviewButton } from "@/components/site/coverage-review-button";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { JsonLd } from "@/components/site/json-ld";
import { serviceSchema, breadcrumbSchema, buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site-data";
import { ServicePageViewTracker } from "@/components/site/service-page-view-tracker";
import { PlatformLogos } from "@/components/site/platform-logos";

export const metadata: Metadata = buildMetadata({
  title: "Hotel Reservation Support & Bookings | Guest Squad",
  description:
    "Hotel reservation support for availability checks, rate quotes, direct bookings and reservation changes. Human agents working within your existing systems.",
  path: "/services/reservation-support",
  ogImage: `${SITE.url}/brand-assets/reservation-support-og.jpg`,
  ogImageAlt: "Guest Squad Reservation Support — hospitality-trained agents handling hotel booking inquiries and direct reservations.",
});

const PATH = "/services/reservation-support";

export default function ReservationSupportPage() {
  return (
    <>
      <ServicePageViewTracker serviceName="reservation-support" />
      <JsonLd
        data={[
          {
            ...serviceSchema({
              name: "Reservation Support",
              serviceType: "Hospitality Reservation Support",
              description:
                "Guest Squad provides human-managed reservation support for hotels and vacation rentals. Agents handle booking inquiries, availability checks, approved rate quotes, authorized reservations, modifications and cancellations within existing systems and property policies.",
              path: PATH,
              audienceTypes: ["Hotel", "BoutiqueHotel", "LodgingBusiness", "VacationRental"],
            }),
            category: "Managed Hospitality Operations",
          },
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": `${SITE.url}${PATH}#webpage`,
            url: `${SITE.url}${PATH}`,
            name: "Hotel Reservation Support & Bookings | Guest Squad",
            description:
              "Hotel reservation support for availability checks, rate quotes, direct bookings and reservation changes. Human agents working within your existing systems.",
            inLanguage: "en",
            dateModified: "2026-12-14",
            isPartOf: { "@id": `${SITE.url}/#website` },
            about: { "@id": `${SITE.url}${PATH}#service` },
            breadcrumb: { "@id": `${SITE.url}${PATH}#breadcrumb` },
            mainEntity: { "@id": `${SITE.url}${PATH}#service` },
            primaryImageOfPage: {
              "@type": "ImageObject",
              "@id": `${SITE.url}${PATH}#primaryimage`,
              url: `${SITE.url}/brand-assets/reservation-support-og.jpg`,
              width: 1200,
              height: 630,
            },
          },
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: "Reservation Support", path: PATH },
          ]),
        ]}
      />

      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "Reservation Support", path: PATH },
        ]}
      />

      {/* HERO */}
      <section className="border-b border-line bg-paper">
        <div className="container grid items-center gap-10 py-12 md:grid-cols-2 md:py-16">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              Live Human Agents · Managed Reservation Support
            </p>
            <h1 className="text-4xl font-medium leading-[1.08] tracking-tight text-ink md:text-5xl">
              Reservation Support for Hotels and Vacation Rentals
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-ink-soft">
              Guest Squad provides hotel reservation support through hospitality-trained human agents who handle booking inquiries, check availability, quote approved rates and process reservations within your existing systems and property policies.
            </p>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-ink-soft">
              Available 24/7, after-hours or as overflow support during periods of high booking demand.
            </p>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2">
              {[
                "Live booking inquiries and rate quotes",
                "Direct booking and reservation processing",
                "Reservation changes and cancellations",
                "Documented booking actions and escalations",
              ].map((point) => (
                <li key={point} className="flex items-center gap-2 text-sm text-ink-soft">
                  <span className="font-semibold text-gold-dark">✓</span>
                  {point}
                </li>
              ))}
            </ul>
            <div className="mt-7">
              <CoverageReviewButton variant="gold" size="lg" ctaLocation="reservation_hero">
                Get a Coverage Quote
              </CoverageReviewButton>
            </div>
            <p className="mt-4 text-xs text-ink-muted">Your systems. Your policies. Our people.</p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-line">
            <Image
              src="/images/reservation-support-hero.webp"
              alt="Hospitality-trained reservation agent handling hotel booking inquiries and direct reservations"
              fill
              unoptimized
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* REASSURANCE STRIP */}
      <section className="border-b border-white/10 bg-ink">
        <div className="container py-5">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {[
              {
                icon: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z",
                label: "Hospitality-Trained Human Agents",
                note: "Real people handling your reservation inquiries.",
              },
              {
                icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-2 10v-5a1 1 0 00-1-1h-2a1 1 0 00-1 1v5m4 0H9",
                label: "Your Property Brand and Policies",
                note: "Agents follow your approved booking procedures.",
              },
              {
                icon: "M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18",
                label: "Existing Reservation Systems",
                note: "Works with compatible PMS and booking platforms.",
              },
              {
                icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2",
                label: "Defined Booking Permissions",
                note: "Agreed authority limits and escalation procedures.",
              },
            ].map((item) => (
              <div key={item.label} className="flex items-start gap-3">
                <span className="mt-0.5 shrink-0 text-gold-dark">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d={item.icon} />
                  </svg>
                </span>
                <div>
                  <p className="text-sm font-semibold text-paper">{item.label}</p>
                  <p className="mt-0.5 text-xs text-paper/55">{item.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PLATFORM LOGOS */}
      <PlatformLogos channelsLabel="Reservation communication channels" />

      {/* CAPABILITIES */}
      <Section surface id="scope">
        <h2 className="text-xl font-medium tracking-tight text-ink md:text-2xl">
          What Our Reservation Support Includes
        </h2>
        <p className="mt-2 text-sm text-ink-soft">
          Our agents support the reservation lifecycle, from initial booking inquiries to confirmed reservations and subsequent changes.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z",
              label: "Booking Inquiries",
              body: "Answer booking calls and written inquiries about room types, accommodation options, amenities and property policies.",
            },
            {
              icon: "M9 17v-2m3 2v-4m3 4v-6M5 17v-2M3 7h14M3 11h14",
              label: "Availability and Rate Quotes",
              body: "Check available dates, room inventory and approved rates using your existing reservation systems and operating procedures.",
            },
            {
              icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7l2 2 4-4",
              label: "Direct Booking Processing",
              body: "Complete authorized reservations in your PMS or booking engine and provide confirmation details through approved workflows.",
            },
            {
              icon: "M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1z",
              label: "Reservation Changes and Cancellations",
              body: "Handle permitted date changes, booking modifications and cancellation requests according to your property policies.",
            },
            {
              icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0",
              label: "Group and Special Requests",
              body: "Receive and acknowledge group booking inquiries, special requests and rate exceptions, routing decisions requiring approval to your designated team.",
            },
            {
              icon: "M15 17H5a2 2 0 01-2-2V6a2 2 0 012-2h3l2-2 2 2h3a2 2 0 012 2v9a2 2 0 01-2 2zM9 11l2 2 4-4",
              label: "Reservation Follow-Up",
              body: "Manage agreed booking follow-ups, confirmation messages and outstanding reservation inquiries across supported channels.",
            },
          ].map((cap) => (
            <div key={cap.label} className="rounded-lg border border-line bg-paper p-4 md:p-5">
              <span className="text-gold-dark">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d={cap.icon} />
                </svg>
              </span>
              <h3 className="mt-3 text-sm font-semibold text-ink">{cap.label}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{cap.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* SYSTEMS */}
      <Section surface id="systems">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Systems Compatibility</p>
            <h2 className="mt-3 text-3xl font-medium leading-tight tracking-tight text-ink md:text-4xl">
              We Work Within Your Existing Reservation Systems
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-ink-soft">
              Guest Squad provides human-managed reservation support rather than another booking software platform. Our agents work within authorized property management systems (PMS), booking engines and reservation channels using your approved rates, policies and availability information.
            </p>
            <ul className="mt-6 flex flex-col gap-5">
              {[
                {
                  label: "Property management systems",
                  body: "Agents check availability and process permitted booking actions within compatible systems such as Cloudbeds, Mews, Oracle OPERA, ResNexus, Guesty, Hostaway and Hospitable, subject to confirmation during onboarding.",
                  href: null,
                },
                {
                  label: "Booking engines and channel managers",
                  body: "Use authorized access to existing booking engines, channel managers or property-provided availability schedules.",
                  href: null,
                },
                {
                  label: "OTA reservation inquiries",
                  body: "Handle booking-related inquiries received through supported online travel agencies, including reservation questions and permitted changes.",
                  href: "/services/ota-inbox-management",
                  linkLabel: "OTA inbox management →",
                },
                {
                  label: "Direct guest communication",
                  body: "Manage reservation-related conversations through agreed phone, email and messaging channels.",
                  href: "/services/guest-messaging",
                  linkLabel: "Guest messaging service →",
                },
                {
                  label: "AI-assisted reservation workflows",
                  body: "Human agents can handle designated reservation inquiries and operational exceptions alongside existing automation.",
                  href: "/services/ai-human-escalation",
                  linkLabel: "AI-human escalation →",
                },
              ].map((item) => (
                <li key={item.label} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold-dark/10 text-gold-dark">
                    <svg width="10" height="10" viewBox="0 0 16 16" fill="none">
                      <path d="M3 8l3.5 3.5L13 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-ink">{item.label}</h3>
                    <p className="mt-0.5 text-sm leading-relaxed text-ink-soft">{item.body}</p>
                    {item.href && (
                      <Link href={item.href} className="mt-1 inline-block text-xs text-gold-dark underline underline-offset-2 hover:text-gold">
                        {item.linkLabel}
                      </Link>
                    )}
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs text-ink-muted">
              System access, booking permissions and guest information handling procedures are agreed before coverage begins.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-line">
            <Image
              src="/images/reservation-support-systems.webp"
              alt="Reservation workstation displaying hotel availability and booking management information"
              fill
              unoptimized
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </Section>

      {/* OPERATIONAL AUTHORITY */}
      <Section surface id="handle-escalate">
        <SectionHeading
          eyebrow="Operational Scope"
          title="We Handle the Booking. You Retain Control."
          description="Our agents operate within the authority limits agreed with your property. Revenue strategy, financial exceptions and decisions outside approved booking procedures remain with your designated team."
        />
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          <div className="rounded-lg border border-line bg-paper p-6">
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">Handled by our agents</h3>
            <ul className="flex flex-col gap-2.5">
              {[
                "Booking inquiries and property information",
                "Approved availability and rate quotes",
                "Authorized direct reservation creation",
                "Permitted reservation modifications",
                "Cancellation handling within agreed policies",
                "Booking confirmations and follow-ups",
                "Acknowledgment of group and special requests",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-ink-soft">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-line bg-paper p-6">
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">Escalated to your team</h3>
            <ul className="flex flex-col gap-2.5">
              {[
                "Unauthorized rates or pricing exceptions",
                "Group contracts and commercial negotiations",
                "Refunds, compensation and chargebacks",
                "Overbooking and conflicting availability records",
                "Exceptions to cancellation and deposit policies",
                "System access or reservation processing issues",
                "Requests outside agreed booking authority",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-ink-soft">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-4 border-t border-line pt-4 text-xs text-ink-muted">
              Guest payment handling, deposits and reservation guarantees follow separately approved procedures and available system permissions. Reservation support does not include revenue management or independent pricing decisions.
            </p>
          </div>
        </div>
      </Section>

      {/* RESERVATION WORKFLOW */}
      <Section id="call-flow">
        <SectionHeading
          eyebrow="Reservation Workflow"
          title="From Booking Inquiry to Confirmed Reservation"
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { step: "01", title: "Receive the Inquiry", body: "Agents answer booking calls and messages under your property brand during agreed coverage hours." },
            { step: "02", title: "Check Availability", body: "Agents check authorized reservation systems for the requested dates, accommodation type and available rates." },
            { step: "03", title: "Quote and Confirm", body: "Agents communicate approved rates and booking conditions, then complete authorized reservation actions when the guest confirms." },
            { step: "04", title: "Record and Escalate", body: "Booking actions, outcomes and exceptions are recorded and routed according to your agreed operating procedures." },
          ].map((s) => (
            <div key={s.step} className="rounded-lg border border-line bg-paper p-4 md:p-5">
              <p className="text-xs font-medium text-ink-muted">{s.step}</p>
              <h3 className="mt-2 text-sm font-semibold text-ink">{s.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{s.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* FLAGSHIP SERVICE RELATIONSHIPS */}
      <Section surface id="which-service">
        <SectionHeading
          eyebrow="Our Hospitality Solutions"
          title="Reservation Support Across Our Hospitality Services"
          description="Our reservation capabilities support independent hotels, hotel groups and vacation rental operators, with coverage tailored to their operational requirements."
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {[
            {
              icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-2 10v-5a1 1 0 00-1-1h-2a1 1 0 00-1 1v5m4 0H9",
              label: "Independent and Boutique Hotels",
              body: "Extend your front desk with live booking inquiries, availability checks, direct booking processing and reservation follow-up.",
              href: "/services/hotel-answering-service",
              linkLabel: "Hotel Answering Service",
            },
            {
              icon: "M3 21h18M3 7v1m18-1v1M3 14h18M3 10h18M9 21V7m6 14V7",
              label: "Hotel Groups and Portfolios",
              body: "Centralize booking inquiries and reservation operations across multiple properties while maintaining property-specific rates, policies and operating procedures.",
              href: "/services/central-reservations",
              linkLabel: "Central Reservations Desk",
            },
            {
              icon: "M3 9l7-7 7 7v9a1 1 0 01-1 1H4a1 1 0 01-1-1V9zM9 21V13h4v8",
              label: "Vacation Rental Operators",
              body: "Support booking inquiries and permitted reservation actions across vacation rental properties and existing booking channels.",
              href: "/services/vacation-rental-answering-service",
              linkLabel: "Vacation Rental Answering Service",
            },
          ].map((card) => (
            <div key={card.label} className="rounded-lg border border-line bg-paper p-5">
              <span className="text-gold-dark">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d={card.icon} />
                </svg>
              </span>
              <h3 className="mt-3 text-sm font-semibold text-ink">{card.label}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{card.body}</p>
              <Link href={card.href} className="mt-3 inline-block text-xs text-gold-dark underline underline-offset-2 hover:text-gold">
                {card.linkLabel} →
              </Link>
            </div>
          ))}
        </div>
      </Section>

      {/* MID-PAGE CTA */}
      <section className="border-y border-line bg-ink">
        <div className="container py-10 md:py-12">
          <div className="flex flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Get a Coverage Quote</p>
              <p className="mt-2 text-xl font-medium text-paper md:text-2xl">Keep booking inquiries covered when your team is unavailable.</p>
              <p className="mt-1.5 text-sm leading-relaxed text-paper/65">Reservation support scoped to your systems, booking policies and coverage requirements.</p>
            </div>
            <div className="shrink-0">
              <CoverageReviewButton variant="gold" size="default" ctaLocation="reservation_mid_cta">
                Get a Coverage Quote
              </CoverageReviewButton>
            </div>
          </div>
        </div>
      </section>

      {/* ONBOARDING */}
      <Section surface id="onboarding">
        <SectionHeading
          eyebrow="Getting Started"
          title="From Onboarding to Managed Reservation Support"
        />
        <span id="how-it-works" aria-hidden="true" />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { step: "01", title: "Define Reservation Coverage", body: "Confirm your reservation requirements, booking channels, expected inquiry volume and required coverage hours." },
            { step: "02", title: "Build Your Reservation Brief", body: "Document room types, approved rates, minimum stays, blackout dates, booking policies and escalation contacts." },
            { step: "03", title: "Configure Access and Permissions", body: "Establish authorized system access and define which reservation actions agents may perform." },
            { step: "04", title: "Begin Coverage", body: "Handle agreed booking inquiries and reservation actions, recording outcomes and escalating exceptions." },
          ].map((s) => (
            <div key={s.step} className="rounded-lg border border-line bg-paper p-4 md:p-5">
              <p className="text-xs font-medium text-ink-muted">{s.step}</p>
              <h3 className="mt-2 text-sm font-semibold text-ink">{s.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{s.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-lg border border-line bg-paper px-6 py-5">
          <h3 className="text-sm font-semibold text-ink">Operational accountability</h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">
            Response objectives, quality review procedures, booking action records and reporting requirements are agreed during onboarding based on your service scope. For overnight and after-hours booking coverage, see our{" "}
            <Link href="/services/after-hours-support" className="text-gold-dark underline underline-offset-2 hover:text-gold">
              after-hours hotel support
            </Link>
            .
          </p>
        </div>

        {/* Illustrative reservation action log */}
        <div className="mt-6" id="log">
          <div className="overflow-hidden rounded-lg border border-line">
            <table className="w-full text-sm" aria-label="Illustrative Reservation Action Log">
              <caption className="border-b border-line bg-paper px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
                Illustrative Reservation Action Log
              </caption>
              <thead>
                <tr className="border-b border-line bg-surface">
                  <th scope="col" className="w-28 px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-[0.1em] text-ink-muted">Channel</th>
                  <th scope="col" className="px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-[0.1em] text-ink-muted">Reservation request</th>
                  <th scope="col" className="px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-[0.1em] text-ink-muted">Outcome</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { channel: "Phone",        request: "Availability inquiry for a three-night stay",       outcome: { label: "Booking confirmed",             cls: "text-emerald-700 bg-emerald-50" } },
                  { channel: "Booking.com",  request: "Request to extend an existing reservation",         outcome: { label: "Modified within policy",        cls: "text-emerald-700 bg-emerald-50" } },
                  { channel: "Email",        request: "Group inquiry for eight rooms",                     outcome: { label: "Escalated to reservations manager", cls: "text-amber-700 bg-amber-50" } },
                  { channel: "Phone",        request: "Cancellation request within approved policy",       outcome: { label: "Processed",                     cls: "text-emerald-700 bg-emerald-50" } },
                ].map((row) => (
                  <tr key={row.request} className="border-b border-line last:border-b-0">
                    <td className="w-28 px-4 py-3 text-xs font-semibold text-ink-soft align-top">{row.channel}</td>
                    <td className="px-4 py-3 leading-relaxed text-ink-soft align-top">{row.request}</td>
                    <td className="px-4 py-3 align-top">
                      <span className={`whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium ${row.outcome.cls}`}>{row.outcome.label}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Section>

      {/* PRICING */}
      <Section id="pricing">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
          <div className="rounded-lg border border-line bg-paper p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Pricing</p>
            <h2 className="mt-3 text-2xl font-medium text-ink">Reservation Support Tailored to Your Operations</h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              Reservation support is tailored to your booking workload, coverage hours, supported channels and operational requirements. We provide a written proposal confirming your scope and pricing before onboarding.
            </p>
            <div className="mt-5 border-t border-line pt-5">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">What&apos;s included</p>
              <ul className="flex flex-col gap-2">
                {[
                  "Hospitality-trained human agents",
                  "Agreed reservation channels and coverage hours",
                  "Property-specific booking procedures",
                  "Authorized reservation processing and escalation",
                  "Booking action records and operational handovers",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-ink-soft">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-dark" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-5 border-t border-line pt-4 flex flex-col gap-3">
              <p className="text-xs text-ink-muted">Month-to-month · 30 days&apos; notice</p>
              <CoverageReviewButton variant="gold" ctaLocation="reservation_price_cta" className="w-full justify-center">
                Get a Coverage Quote
              </CoverageReviewButton>
              <p className="text-xs text-ink-muted">✓ Agreed scope · ✓ Flexible coverage</p>
            </div>
          </div>

          <div className="rounded-lg border border-line bg-surface p-7">
            <p className="text-sm font-semibold text-ink mb-3">What shapes your pricing:</p>
            <ul className="flex flex-col gap-2.5">
              {[
                "Number of properties or listings",
                "Reservation inquiry and booking volume",
                "Supported channels and reservation systems",
                "Required coverage hours",
                "Reservation responsibilities and staffing requirements",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-ink-soft">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink-muted/50" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* RESOURCES */}
      <Section surface id="guides">
        <SectionHeading
          eyebrow="Resources"
          title="Related Services and Resources"
        />
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            {
              label: "Missed Booking Calculator",
              description: "Estimate the potential revenue impact of unanswered hotel reservation calls.",
              href: "/resources/missed-booking-calculator",
            },
            {
              label: "Hotel Front Desk Overflow Support",
              description: "Understand how hotels can extend reservation coverage during busy periods.",
              href: "/resources/hotel-front-desk-overflow-support",
            },
            {
              label: "Hotel Answering Service vs. Call Center",
              description: "Explore differences in hospitality training, property knowledge and operational coverage.",
              href: "/resources/hotel-answering-service-vs-call-center",
            },
          ].map((resource) => (
            <Link
              key={resource.label}
              href={resource.href}
              className="group rounded-lg border border-line bg-paper px-5 py-5 transition-colors hover:border-gold-dark/40"
            >
              <p className="text-sm font-semibold text-ink group-hover:text-gold-dark">{resource.label} →</p>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">{resource.description}</p>
            </Link>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <span className="text-xs text-ink-muted">Related services:</span>
          {[
            { label: "Hotel Answering Service", href: "/services/hotel-answering-service" },
            { label: "Central Reservations Desk", href: "/services/central-reservations" },
            { label: "Vacation Rental Answering", href: "/services/vacation-rental-answering-service" },
            { label: "Guest Messaging", href: "/services/guest-messaging" },
            { label: "OTA Inbox Management", href: "/services/ota-inbox-management" },
            { label: "After-Hours Support", href: "/services/after-hours-support" },
            { label: "AI Human Escalation", href: "/services/ai-human-escalation" },
            { label: "Dedicated Staffing", href: "/services/dedicated-staffing" },
          ].map((s) => (
            <Link
              key={s.label}
              href={s.href}
              className="text-xs text-gold-dark underline underline-offset-2 hover:text-gold"
            >
              {s.label}
            </Link>
          ))}
        </div>
      </Section>

      {/* FINAL CTA */}
      <CtaSection
        title="Extend Your Reservation Coverage"
        description="Tell us about your property, booking channels and reservation requirements. We will help identify the appropriate hospitality service and confirm the scope in writing."
      />
    </>
  );
}
