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
  title: "OTA Inbox Management Service | Guest Squad",
  description:
    "Outsource OTA inbox management to hospitality-trained human agents. 24/7 Booking.com, Expedia, Airbnb and Vrbo guest messaging support.",
  path: "/services/ota-inbox-management",
  ogImage: `${SITE.url}/brand-assets/ota-inbox-management-og.jpg`,
  ogImageAlt: "Guest Squad OTA inbox management — hospitality-trained agents managing OTA guest messaging 24/7.",
});

const PATH = "/services/ota-inbox-management";

export default function OtaInboxManagementPage() {
  return (
    <>
      <ServicePageViewTracker serviceName="ota-inbox-management" />
      <JsonLd
        data={[
          {
            ...serviceSchema({
              name: "OTA Inbox Management Service",
              description:
                "Outsource OTA inbox management to hospitality-trained human agents. 24/7 Booking.com, Expedia, Airbnb and Vrbo guest messaging support.",
              path: PATH,
              audienceTypes: ["Hotel", "LodgingBusiness", "VacationRental"],
            }),
            category: "Managed hospitality guest communication",
          },
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": `${SITE.url}${PATH}#webpage`,
            url: `${SITE.url}${PATH}`,
            name: "OTA Inbox Management Service | Guest Squad",
            description:
              "Outsource OTA inbox management to hospitality-trained human agents. 24/7 Booking.com, Expedia, Airbnb and Vrbo guest messaging support.",
            inLanguage: "en",
            dateModified: "2026-12-14",
            isPartOf: { "@id": `${SITE.url}/#website` },
            about: { "@id": `${SITE.url}${PATH}#service` },
            breadcrumb: { "@id": `${SITE.url}${PATH}#breadcrumb` },
            mainEntity: { "@id": `${SITE.url}${PATH}#service` },
            primaryImageOfPage: {
              "@type": "ImageObject",
              "@id": `${SITE.url}${PATH}#primaryimage`,
              url: `${SITE.url}/brand-assets/ota-inbox-management-og.jpg`,
              width: 1200,
              height: 630,
            },
          },
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: "OTA Inbox Management", path: PATH },
          ]),
        ]}
      />

      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "OTA Inbox Management", path: PATH },
        ]}
      />

      {/* HERO */}
      <section className="border-b border-line bg-paper">
        <div className="container grid items-center gap-10 py-12 md:grid-cols-2 md:py-16">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              Live Human Agents · Managed OTA Operations
            </p>
            <h1 className="text-4xl font-medium leading-[1.08] tracking-tight text-ink md:text-5xl">
              24/7 OTA Inbox Management for Hotels and Vacation Rentals
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-ink-soft">
              Guest Squad provides outsourced OTA inbox management for hotels and vacation rentals. Our hospitality-trained human agents manage Booking.com, Expedia, Airbnb and Vrbo guest conversations using your existing systems, property policies and brand voice.
            </p>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-ink-soft">
              Available as standalone OTA inbox coverage or as part of a broader hospitality guest operations service.
            </p>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2">
              {[
                "24/7, after-hours and overflow coverage",
                "Pre-booking and reservation inquiries",
                "Arrival coordination and in-stay support",
                "Documented escalations and handovers",
              ].map((point) => (
                <li key={point} className="flex items-center gap-2 text-sm text-ink-soft">
                  <span className="font-semibold text-gold-dark">✓</span>
                  {point}
                </li>
              ))}
            </ul>
            <div className="mt-7">
              <CoverageReviewButton variant="gold" size="lg" ctaLocation="ota_hero">
                Get a Coverage Quote
              </CoverageReviewButton>
            </div>
            <p className="mt-4 text-xs text-ink-muted">Your systems. Your policies. Our people.</p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-line">
            <Image
              src="/images/ota-inbox-management-hero.webp"
              alt="Hospitality-trained agent managing OTA inbox messages for hotels and vacation rentals"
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
                note: "Real people managing guest conversations.",
              },
              {
                icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-2 10v-5a1 1 0 00-1-1h-2a1 1 0 00-1 1v5m4 0H9",
                label: "Your Property Brand and Policies",
                note: "Agents follow your approved procedures",
              },
              {
                icon: "M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18",
                label: "Existing OTA and PMS Systems",
                note: "Works with compatible existing systems.",
              },
              {
                icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2",
                label: "Defined Escalation Procedures",
                note: "Agreed handovers and follow-up",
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
      <PlatformLogos />

      {/* OTA PLATFORM COVERAGE */}
      <Section id="platforms">
        <SectionHeading
          eyebrow="Platform Coverage"
          title="OTA Inbox Management Across Your Booking Platforms"
        />
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              logo: { src: "/images/platforms/booking-com.svg", name: "Booking.com" },
              label: "Booking.com Inbox Management",
              body: "Guest inquiries, arrival instructions, reservation modifications and cancellation questions.",
              href: null,
            },
            {
              logo: { src: "/images/platforms/expedia.ico", name: "Expedia" },
              label: "Expedia Guest Messaging",
              body: "Partner Central access for reservation inquiries, booking changes and arrival coordination.",
              href: null,
            },
            {
              logo: { src: "/images/platforms/airbnb.png", name: "Airbnb" },
              label: "Airbnb Inbox Management",
              body: "House rules, arrival instructions, in-stay requests and agreed review responses.",
              href: "/services/airbnb-guest-support",
              linkLabel: "Airbnb guest support",
            },
            {
              logo: { src: "/images/platforms/vrbo.ico", name: "Vrbo" },
              label: "Vrbo Inbox Management",
              body: "Property inquiries, arrival coordination, cancellation explanations and in-stay requests.",
              href: null,
            },
          ].map((p) => (
            <div key={p.label} className="rounded-lg border border-line bg-paper p-4 md:p-5">
              <img src={p.logo.src} alt={p.logo.name} width={20} height={20} className="object-contain opacity-80" />
              <h3 className="mt-3 text-sm font-semibold text-ink">{p.label}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{p.body}</p>
              {p.href && (
                <Link href={p.href} className="mt-3 inline-block text-xs text-gold-dark underline underline-offset-2 hover:text-gold">
                  {p.linkLabel} →
                </Link>
              )}
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-ink-muted">
          Hotels.com and other channels may be supported where compatible access and operating procedures are agreed.
        </p>
      </Section>

      {/* CAPABILITIES */}
      <Section surface id="what-is-ota-inbox-management">
        <h2 className="text-xl font-medium tracking-tight text-ink md:text-2xl" id="scope">
          What Our OTA Inbox Management Service Includes
        </h2>
        <p className="mt-2 text-sm text-ink-soft">Our hotel OTA messaging and vacation rental guest messaging service covers every stage of the reservation lifecycle.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z",
              label: "Pre-Booking Inquiries",
              body: "Respond to questions about availability, room types, amenities, rates and property policies using approved information.",
            },
            {
              icon: "M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1z",
              label: "Reservation Requests",
              body: "Handle reservation modifications, cancellation requests and special requests within agreed property policies and system permissions.",
              href: "/services/reservation-support",
              linkLabel: "Hotel reservation support",
            },
            {
              icon: "M3 9l7-7 7 7v9a1 1 0 01-1 1H4a1 1 0 01-1-1V9z",
              label: "Arrival Coordination",
              body: "Provide approved check-in instructions, coordinate late arrivals and assist with guest access inquiries.",
            },
            {
              icon: "M2 5a2 2 0 012-2h12a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V5zm3 1h6m-6 3h4",
              label: "In-Stay Guest Support",
              body: "Answer property questions, record guest requests and coordinate housekeeping or maintenance escalations with designated local teams.",
            },
            {
              icon: "M9 17v-2m3 2v-4m3 4v-6M5 17v-2M3 7h14M3 11h14",
              label: "Post-Stay Communication",
              body: "Manage agreed follow-up inquiries and review responses where included in the service scope.",
            },
            {
              icon: "M15 17H5a2 2 0 01-2-2V6a2 2 0 012-2h3l2-2 2 2h3a2 2 0 012 2v9a2 2 0 01-2 2zM9 11l2 2 4-4",
              label: "Operational Escalation",
              body: "Document requests requiring management approval or local intervention and route them through agreed escalation procedures.",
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
              {"href" in cap && cap.href && (
                <Link href={cap.href} className="mt-3 inline-block text-xs text-gold-dark underline underline-offset-2 hover:text-gold">
                  {cap.linkLabel} →
                </Link>
              )}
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
              We Work Within Your Existing OTA and PMS Systems
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-ink-soft">
              Guest Squad is a managed human service, not another messaging software platform. Our agents operate within authorized online travel agency (OTA) extranets, compatible property management systems and existing unified guest inboxes. Your property does not necessarily need to change its software. OTA inbox management focuses on guest communication and operational requests rather than OTA distribution management, which typically covers rates, inventory and channel strategy.
            </p>
            <ul className="mt-6 flex flex-col gap-5">
              {[
                {
                  label: "Native OTA extranets",
                  body: "Authorized access to supported property-facing OTA messaging environments.",
                },
                {
                  label: "Property management systems",
                  body: "Compatible workflows using systems such as Cloudbeds, Mews, Guesty, Hostaway, Hospitable, Oracle OPERA and ResNexus, subject to confirmation during onboarding.",
                },
                {
                  label: "Unified guest messaging inboxes",
                  body: "Agents can work within compatible existing centralized inboxes.",
                },
                {
                  label: "Guest messaging channels",
                  body: (
                    <>
                      OTA inbox management covers conversations through booking platforms. Direct SMS, WhatsApp, email and live chat are available as additional or bundled services through our{" "}
                      <Link href="/services/guest-messaging" className="text-gold-dark underline underline-offset-2 hover:text-gold">
                        guest messaging service →
                      </Link>
                    </>
                  ),
                },
                {
                  label: "AI-assisted workflows",
                  body: (
                    <>
                      Human agents can handle designated conversations and exceptions alongside existing messaging automation.{" "}
                      <Link href="/services/ai-human-escalation" className="text-gold-dark underline underline-offset-2 hover:text-gold">
                        AI-human escalation →
                      </Link>
                    </>
                  ),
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
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs text-ink-muted">
              Agents follow property-approved account access arrangements, permitted actions and guest information handling procedures.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-line">
            <Image
              src="/images/ota-inbox-management-systems.webp"
              alt="Agent working at a reservations workstation managing OTA messaging systems"
              fill
              unoptimized
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </Section>

      {/* ESCALATION */}
      <Section surface id="handle-escalate">
        <SectionHeading
          eyebrow="Operational Scope"
          title="We Handle the Conversation. You Retain Control."
          description="Guest Squad follows the authority limits agreed with your property. Our agents handle routine guest requests and escalate decisions requiring additional approval."
        />
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          <div className="rounded-lg border border-line bg-paper p-6">
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">Handled by our agents</h3>
            <ul className="flex flex-col gap-2.5">
              {[
                "Pre-booking inquiries and property information",
                "Approved rates and availability information",
                "Permitted reservation modifications",
                "Cancellation policy explanations",
                "Arrival instructions and guest access assistance",
                "Routine guest requests and follow-up",
                "Agreed review responses",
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
                "Refunds, compensation and chargebacks",
                "Cancellation disputes and unauthorized rate changes",
                "Conflicting reservation or availability records",
                "OTA account restrictions",
                "Serious complaints and security concerns",
                "Matters requiring physical intervention",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-ink-soft">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-4 border-t border-line pt-4 text-xs text-ink-muted">
              Non-urgent unresolved requests are recorded for follow-up. Urgent requests follow approved escalation procedures, including secondary contacts where agreed.
            </p>
          </div>
        </div>
      </Section>

      {/* PROPERTY TYPES */}
      <Section id="coverage">
        <SectionHeading
          eyebrow="Who We Support"
          title="OTA Inbox Management for Your Property Type"
        />
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" id="by-property-type">
          {[
            {
              icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-2 10v-5a1 1 0 00-1-1h-2a1 1 0 00-1 1v5m4 0H9",
              label: "Independent & Boutique Hotels",
              body: "Extend your front desk with remote Booking.com, Expedia and OTA guest messaging coverage, 24/7, after-hours or overflow.",
              href: "/services/hotel-answering-service",
              linkLabel: "Hotel answering service",
            },
            {
              icon: "M3 21h18M3 7v1m18-1v1M3 14h18M3 10h18M9 21V7m6 14V7",
              label: "Hotel Groups & Portfolios",
              body: "Centralize OTA guest communication across properties while maintaining separate policies and escalation contacts.",
              href: "/services/central-reservations",
              linkLabel: "Central reservations",
            },
            {
              icon: "M3 9l7-7 7 7v9a1 1 0 01-1 1H4a1 1 0 01-1-1V9zM9 21V13h4v8",
              label: "Vacation Rental Operators",
              body: "Manage Airbnb, Vrbo and other OTA conversations across multiple listings without outsourcing your entire operation.",
              href: "/services/vacation-rental-answering-service",
              linkLabel: "Vacation rental answering service",
            },
            {
              icon: "M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z",
              label: "Serviced Apartments",
              body: "Support reservation inquiries, arrival instructions and guest communication during agreed coverage hours.",
              href: null,
              linkLabel: null,
            },
          ].map((card) => (
            <div key={card.label} className="rounded-lg border border-line bg-paper p-4 md:p-5">
              <span className="text-gold-dark">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d={card.icon} />
                </svg>
              </span>
              <h3 className="mt-3 text-sm font-semibold text-ink">{card.label}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{card.body}</p>
              {card.href && (
                <Link href={card.href} className="mt-3 inline-block text-xs text-gold-dark underline underline-offset-2 hover:text-gold">
                  {card.linkLabel} →
                </Link>
              )}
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
              <p className="mt-2 text-xl font-medium text-paper md:text-2xl">24/7, after-hours or overflow OTA coverage.</p>
              <p className="mt-1.5 text-sm leading-relaxed text-paper/65">Scoped, priced and confirmed in writing.</p>
            </div>
            <div className="shrink-0">
              <CoverageReviewButton variant="gold" size="default" ctaLocation="ota_mid_cta">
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
          title="From Onboarding to Managed Coverage"
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { step: "01", title: "Define coverage", body: "Review your properties, OTA channels, message workload and required hours." },
            { step: "02", title: "Build your property brief", body: "Document policies, brand voice, approved responses and escalation contacts." },
            { step: "03", title: "Configure access", body: "Establish authorized system access and permitted workflows." },
            { step: "04", title: "Begin coverage", body: "Manage guest conversations, record outcomes and coordinate operational exceptions." },
          ].map((s) => (
            <div key={s.step} className="rounded-lg border border-line bg-paper p-4 md:p-5">
              <p className="text-xs font-medium text-ink-muted">{s.step}</p>
              <h3 className="mt-2 text-sm font-semibold text-ink">{s.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{s.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-lg border border-line bg-paper px-6 py-5" id="response-times">
          <h3 className="text-sm font-semibold text-ink">Operational accountability</h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">
            Quality review procedures, response objectives, interaction records and shift handover requirements are agreed during onboarding based on supported platforms, coverage hours and anticipated workload. Coverage is available 24/7, after-hours or as overflow support during busy periods, with schedules confirmed during the coverage review.
          </p>
        </div>

        {/* Handover table */}
        <div className="mt-6" id="handover">
          <div className="overflow-hidden rounded-lg border border-line">
            <table className="w-full text-sm" aria-label="Illustrative OTA Inbox Handover">
              <caption className="px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted border-b border-line bg-paper">
                Illustrative OTA Inbox Handover
              </caption>
              <thead>
                <tr className="border-b border-line bg-surface">
                  <th scope="col" className="w-24 px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-[0.1em] text-ink-muted">Platform</th>
                  <th scope="col" className="px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-[0.1em] text-ink-muted">Request summary</th>
                  <th scope="col" className="px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-[0.1em] text-ink-muted">Outcome</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { platform: "Booking.com", request: "Guest asking about early check-in at 11am for anniversary stay", outcome: { label: "Resolved", cls: "text-emerald-700 bg-emerald-50" } },
                  { platform: "Airbnb",      request: "Requesting extra towels and pillow — in-stay request night 2",   outcome: { label: "Resolved", cls: "text-emerald-700 bg-emerald-50" } },
                  { platform: "Expedia",     request: "Cancellation request citing change of travel plans, seeks refund", outcome: { label: "Escalated", cls: "text-amber-700 bg-amber-50" } },
                  { platform: "Vrbo",        request: "Query about parking availability and self check-in code",         outcome: { label: "Resolved", cls: "text-emerald-700 bg-emerald-50" } },
                ].map((row) => (
                  <tr key={row.platform} className="border-b border-line last:border-b-0">
                    <td className="w-24 px-4 py-3 text-xs font-semibold text-ink-soft align-top">{row.platform}</td>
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
            <h2 className="mt-3 text-2xl font-medium text-ink">OTA Inbox Management Service Pricing</h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              OTA inbox management pricing depends on your property&apos;s message volume and coverage requirements. We provide a tailored written proposal before onboarding.
            </p>
            <div className="mt-5 border-t border-line pt-5">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">What&apos;s included</p>
              <ul className="flex flex-col gap-2">
                {[
                  "Hospitality-trained human agents",
                  "Agreed OTA platforms and coverage hours",
                  "Property-specific operating procedures",
                  "Guest request handling and escalation",
                  "Interaction records and shift handovers",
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
              <CoverageReviewButton variant="gold" ctaLocation="ota_price_cta" className="w-full justify-center">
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
                "Supported OTA platforms",
                "Expected message volume",
                "24/7, after-hours or overflow coverage",
                "Staffing requirements",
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
      <Section id="guides">
        <SectionHeading
          eyebrow="Resources"
          title="Related Services and Resources"
        />
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {[
            {
              label: "Booking.com Message Support",
              description: "How to manage Booking.com guest messages effectively.",
              href: "/resources/booking-com-message-support",
            },
            {
              label: "Hotel Guest Messaging SOP Template",
              description: "A starting framework for guest messaging operating procedures.",
              href: "/resources/hotel-guest-messaging-sop-template",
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
            { label: "Guest Messaging", href: "/services/guest-messaging" },
            { label: "After-Hours Support", href: "/services/after-hours-support" },
            { label: "Reservation Support", href: "/services/reservation-support" },
            { label: "Vacation Rental Answering", href: "/services/vacation-rental-answering-service" },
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
        title="Get Your OTA Inboxes Covered"
        description="Keep guest conversations moving across Booking.com, Expedia, Airbnb and Vrbo with hospitality-trained human agents working within your existing operations."
      />
    </>
  );
}
