export const dynamic = "force-dynamic";

import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Section, SectionHeading } from "@/components/site/section";
import { CtaSection } from "@/components/site/cta-section";
import { CoverageReviewButton } from "@/components/site/coverage-review-button";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { JsonLd } from "@/components/site/json-ld";
import { ServicePageViewTracker } from "@/components/site/service-page-view-tracker";
import { breadcrumbSchema, buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site-data";
import { PlatformLogos } from "@/components/site/platform-logos";

export const metadata: Metadata = buildMetadata({
  title: "Hotel Reservation Call Center & Outsourcing | Guest Squad",
  description:
    "Outsourced hotel reservation call center for hotel groups and portfolios. Managed teams handle direct bookings, central reservations and 24/7 coverage.",
  path: "/services/central-reservations",
  ogImage: `${SITE.url}/brand-assets/central-reservations-desk-og.jpg`,
  ogImageAlt: "Guest Squad Central Reservations Desk — hotel reservation call center for hotel groups and portfolios.",
});

const PATH = "/services/central-reservations";

export default function CentralReservationsPage() {
  return (
    <>
      <ServicePageViewTracker serviceName="central-reservations" />
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            "@id": `${SITE.url}${PATH}#service`,
            name: "Central Reservations Desk",
            serviceType: "Managed Hotel Reservation Outsourcing",
            alternateName: [
              "Hotel Reservation Call Center",
              "Hotel Reservation Outsourcing",
              "Central Reservations Office",
            ],
            category: "Hospitality Business Process Outsourcing",
            description:
              "Guest Squad provides outsourced central reservations operations and hotel reservation call center services for hotel groups, hospitality management companies and multi-property operators. Hospitality-trained teams manage reservation inquiries, approved rate quotes, authorized bookings, reservation modifications and related operational workflows across participating properties.",
            url: `${SITE.url}${PATH}`,
            provider: { "@id": `${SITE.url}/#organization` },
            areaServed: "Worldwide",
            audience: [
              { "@type": "BusinessAudience", audienceType: "Hotel Groups" },
              { "@type": "BusinessAudience", audienceType: "Hospitality Management Companies" },
              { "@type": "BusinessAudience", audienceType: "Multi-Property Hotel Operators" },
              { "@type": "BusinessAudience", audienceType: "Resort Portfolios" },
              { "@type": "BusinessAudience", audienceType: "Serviced Apartment Groups" },
            ],
            hoursAvailable: {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
              opens: "00:00",
              closes: "23:59",
            },
            availableChannel: {
              "@type": "ServiceChannel",
              serviceUrl: `${SITE.url}/contact`,
              availableLanguage: { "@type": "Language", name: "English" },
            },
            mainEntityOfPage: { "@id": `${SITE.url}${PATH}#webpage` },
            subjectOf: [
              { "@id": `${SITE.url}/resources/hotel-answering-service-vs-call-center#article` },
              { "@id": `${SITE.url}/resources/hotel-answering-service-cost#article` },
              { "@id": `${SITE.url}/resources/missed-booking-calculator#webapp` },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": `${SITE.url}${PATH}#webpage`,
            url: `${SITE.url}${PATH}`,
            name: "Hotel Reservation Call Center & Outsourcing | Guest Squad",
            description:
              "Outsourced hotel reservation call center for hotel groups and portfolios. Managed teams handle direct bookings, central reservations and 24/7 coverage.",
            inLanguage: "en",
            dateModified: "2026-12-14",
            isPartOf: { "@id": `${SITE.url}/#website` },
            about: { "@id": `${SITE.url}${PATH}#service` },
            breadcrumb: { "@id": `${SITE.url}${PATH}#breadcrumb` },
            mainEntity: { "@id": `${SITE.url}${PATH}#service` },
            primaryImageOfPage: {
              "@type": "ImageObject",
              "@id": `${SITE.url}${PATH}#primaryimage`,
              url: `${SITE.url}/brand-assets/central-reservations-desk-og.jpg`,
              width: 1200,
              height: 630,
            },
          },
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: "Central Reservations Desk", path: PATH },
          ]),
        ]}
      />

      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "Central Reservations Desk", path: PATH },
        ]}
      />

      {/* SECTION 01 — HERO */}
      <section className="border-b border-line bg-paper">
        <div className="container grid items-center gap-10 py-12 md:grid-cols-2 md:py-16">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              Managed Hotel Reservation Outsourcing
            </p>
            <h1 className="text-4xl font-medium leading-[1.08] tracking-tight text-ink md:text-5xl">
              Central Reservations Desk for Hotel Groups &amp; Portfolios
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-ink-soft">
              Guest Squad provides an outsourced hotel reservation call center and managed central reservations team for hotel groups, hospitality management companies and multi-property operators. Our hospitality-trained agents handle booking inquiries, direct reservations and reservation changes across your portfolio, working within your existing systems, brand standards and property-specific policies.
            </p>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2">
              {[
                "One reservations team across multiple properties",
                "Direct bookings and cross-property reservation handling",
                "Dedicated teams, 24/7 and overflow coverage",
                "Property-level and portfolio-wide reporting",
              ].map((point) => (
                <li key={point} className="flex items-center gap-2 text-sm text-ink-soft">
                  <span className="font-semibold text-gold-dark">✓</span>
                  {point}
                </li>
              ))}
            </ul>
            <div className="mt-7">
              <CoverageReviewButton variant="gold" size="lg" ctaLocation="crd_hero">
                Get a Coverage Quote
              </CoverageReviewButton>
            </div>
            <p className="mt-4 text-xs text-ink-muted">Your portfolio. Your brand. Your reservations team.</p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-line">
            <Image
              src="/images/central-reservations-hero.webp"
              alt="Hospitality-trained central reservations team managing booking inquiries across a hotel portfolio."
              fill
              unoptimized
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* SECTION 02 — ENTERPRISE REASSURANCE BAR */}
      <section className="border-b border-white/10 bg-ink">
        <div className="container py-5">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {[
              {
                icon: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z",
                label: "Hospitality-Trained Reservations Teams",
                note: "Agents briefed on your properties, booking procedures and brand requirements.",
              },
              {
                icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-2 10v-5a1 1 0 00-1-1h-2a1 1 0 00-1 1v5m4 0H9",
                label: "Portfolio-Specific Operations",
                note: "Centralized coverage with property-specific rates, policies and workflows.",
              },
              {
                icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
                label: "Flexible Managed Coverage",
                note: "Full-time, dedicated, after-hours and overflow arrangements.",
              },
              {
                icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2",
                label: "Operational Accountability",
                note: "Agreed responsibilities, documented booking actions and escalation procedures.",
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

      {/* SECTION 03 — PLATFORM LOGOS */}
      <PlatformLogos
        channelsLabel="Reservation communication channels"
        heading="Supported Reservation Systems and Channels"
        description="Our reservations teams work within compatible hotel reservation systems, booking platforms and communication channels without requiring you to replace your existing technology."
        pmsFirst
      />

      {/* SECTION 04 — CORE RESERVATION CAPABILITIES */}
      <Section surface id="what-we-handle">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Centralized Reservation Operations</p>
        <h2 className="mt-3 text-3xl font-medium leading-tight tracking-tight text-ink md:text-4xl">
          Outsourced Hotel Reservation Operations
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-soft">
          Guest Squad manages the agreed reservation lifecycle across your participating properties, from initial booking inquiries and availability checks to confirmed reservations, modifications and follow-up.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z",
              title: "Reservation Inquiry Handling",
              body: "Answer inbound reservation calls, emails and booking inquiries under your hotel or group brand.",
              link: null,
            },
            {
              icon: "M9 17v-2m3 2v-4m3 4v-6M5 17v-2M3 7h14M3 11h14",
              title: "Availability and Rate Quotes",
              body: "Check property-specific room inventory, available dates and approved rates within your existing reservation systems.",
              link: null,
            },
            {
              icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7l2 2 4-4",
              title: "Direct Reservation Processing",
              body: "Complete authorized direct bookings in your PMS, CRS or booking engine and provide confirmation through agreed procedures.",
              link: { href: "/services/reservation-support", label: "Reservation Support →" },
            },
            {
              icon: "M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1z",
              title: "Modifications and Cancellations",
              body: "Process permitted reservation changes, date amendments and cancellations according to each property's approved booking policies.",
              link: null,
            },
            {
              icon: "M3 21h18M3 7v1m18-1v1M3 14h18M3 10h18M9 21V7m6 14V7",
              title: "Cross-Property Reservations",
              body: "Identify suitable alternatives across participating hotels when the requested property is unavailable or does not meet the guest's requirements.",
              link: null,
            },
            {
              icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0",
              title: "Group Reservation Inquiries",
              body: "Capture group booking requirements, acknowledge inquiries and route commercial negotiations or special-rate approvals to your designated team.",
              link: null,
            },
            {
              icon: "M15 17H5a2 2 0 01-2-2V6a2 2 0 012-2h3l2-2 2 2h3a2 2 0 012 2v9a2 2 0 01-2 2zM9 11l2 2 4-4",
              title: "Reservation Follow-Up",
              body: "Follow up on outstanding quotes, pending booking inquiries and incomplete reservations according to agreed procedures.",
              link: null,
            },
            {
              icon: "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z",
              title: "OTA and Guest Communications",
              body: "Manage reservation-related OTA messages and direct guest communications across supported channels.",
              link: { href: "/services/ota-inbox-management", label: "OTA Inbox Management →" },
              link2: { href: "/services/guest-messaging", label: "Guest Messaging →" },
            },
            {
              icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
              title: "Reservation Back Office",
              body: "Maintain agreed reservation records, booking documentation, handovers and related administrative workflows.",
              link: { href: "/services/back-office-operations", label: "Back Office Operations →" },
            },
          ].map((cap) => (
            <div key={cap.title} className="rounded-lg border border-line bg-paper p-4 md:p-5">
              <span className="text-gold-dark">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d={cap.icon} />
                </svg>
              </span>
              <h3 className="mt-3 text-sm font-semibold text-ink">{cap.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{cap.body}</p>
              {cap.link && (
                <Link href={cap.link.href} className="mt-2 inline-block text-xs text-gold-dark underline underline-offset-2 hover:text-gold mr-3">
                  {cap.link.label}
                </Link>
              )}
              {"link2" in cap && cap.link2 && (
                <Link href={cap.link2.href} className="mt-2 inline-block text-xs text-gold-dark underline underline-offset-2 hover:text-gold">
                  {cap.link2.label}
                </Link>
              )}
            </div>
          ))}
        </div>
      </Section>

      {/* SECTION 05 — MULTI-PROPERTY OPERATIONS */}
      <Section id="portfolio-operations">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">One Team. Multiple Properties.</p>
            <h2 className="mt-3 text-3xl font-medium leading-tight tracking-tight text-ink md:text-4xl">
              One Reservations Team Across Your Hotel Portfolio
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-ink-soft">
              Managing reservations across multiple hotels requires more than a shared telephone number. Guest Squad centralizes your reservation workload while preserving the operating requirements of each participating property.
            </p>
            <ul className="mt-6 flex flex-col gap-5">
              {[
                {
                  title: "Centralized Inquiry Routing",
                  body: "Route reservation calls and messages to one managed team while identifying the correct hotel, brand and booking requirements.",
                },
                {
                  title: "Property-Specific Rates and Policies",
                  body: "Agents use the approved rates, room types, availability, booking conditions and escalation instructions for each hotel.",
                },
                {
                  title: "Cross-Property Availability",
                  body: "Where authorized, agents check suitable alternatives within your portfolio and present approved accommodation options when a requested property is unavailable.",
                },
                {
                  title: "Multi-Brand Reservation Workflows",
                  body: "Support participating properties with different brand standards, operating procedures and reservation systems, subject to agreed access and training.",
                },
                {
                  title: "Scalable Portfolio Coverage",
                  body: "Begin with selected properties, channels or coverage periods and expand the operation as your requirements evolve.",
                },
              ].map((item) => (
                <li key={item.title} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold-dark/10 text-gold-dark">
                    <svg width="10" height="10" viewBox="0 0 16 16" fill="none">
                      <path d="M3 8l3.5 3.5L13 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-ink">{item.title}</h3>
                    <p className="mt-0.5 text-sm leading-relaxed text-ink-soft">{item.body}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs text-ink-muted">
              Centralized reservations handling does not require your properties to adopt identical rates, policies or technology.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-line">
            <Image
              src="/images/central-reservations-operations.webp"
              alt="Central reservations specialist coordinating availability and booking operations across multiple hotels."
              fill
              unoptimized
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </Section>

      {/* SECTION 06 — RESERVATION SALES */}
      <Section surface id="reservation-sales">
        <SectionHeading
          eyebrow="Direct Reservation Opportunities"
          title="Turn Reservation Inquiries Into Direct Booking Opportunities"
          description="A managed reservations team can help your properties capture booking opportunities that might otherwise be missed during busy periods, overnight hours or staffing gaps."
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: "Direct Booking Assistance",
              body: "Guide prospective guests through availability, approved rates and accommodation options, completing authorized reservations when they are ready to book.",
            },
            {
              title: "Portfolio Cross-Selling",
              body: "Present suitable alternatives across participating properties when the requested hotel cannot accommodate the guest.",
            },
            {
              title: "Approved Upgrades and Offers",
              body: "Communicate approved room categories, upgrades, packages and special offers within your commercial guidelines.",
            },
            {
              title: "Booking Inquiry Follow-Up",
              body: "Follow up on outstanding quotes and pending inquiries according to agreed contact procedures and timelines. Where available, record why qualified inquiries did not convert — including unavailable dates, rate objections and accommodation requirements — to support your reservations and revenue management teams.",
            },
          ].map((card) => (
            <div key={card.title} className="rounded-lg border border-line bg-paper p-5">
              <h3 className="text-sm font-semibold text-ink">{card.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{card.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-4">
          <p className="text-xs text-ink-muted max-w-xl">
            Your revenue management team retains control of pricing, inventory strategy, discounts and discretionary commercial decisions.
          </p>
          <Link href="/resources/missed-booking-calculator" className="text-xs text-gold-dark underline underline-offset-2 hover:text-gold whitespace-nowrap">
            Missed Booking Calculator →
          </Link>
        </div>
      </Section>

      {/* SECTION 07 — SYSTEMS COMPATIBILITY */}
      <Section id="systems">
        <span id="crs-vs-team" aria-hidden="true" />
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Existing Technology. Managed People.</p>
        <h2 className="mt-3 text-3xl font-medium leading-tight tracking-tight text-ink md:text-4xl">
          We Work Within Your Existing PMS and CRS
        </h2>
        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-ink-soft">
          Guest Squad provides the people and managed operations behind your central reservations function. We work within authorized property management systems, central reservation systems, booking engines and communication platforms rather than replacing your existing software.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: "Property Management Systems",
              body: "Agents use compatible PMS platforms to check availability, confirm approved rates and process permitted reservation actions.",
            },
            {
              title: "Central Reservation Systems",
              body: "Where compatible access is available, agents work within your existing CRS to support centralized inventory and reservation workflows.",
            },
            {
              title: "Different Systems Across Properties",
              body: "Each property's systems, permissions and operating procedures are reviewed individually before coverage begins. A common technology platform is not necessarily required.",
            },
            {
              title: "OTA and Direct Booking Channels",
              body: "Reservation inquiries received through supported OTA platforms, email, phone and messaging channels are handled according to your approved procedures.",
            },
            {
              title: "Human Support Alongside Automation",
              body: "Our agents can support designated reservation workflows and operational exceptions alongside your existing AI and automation tools.",
              link: { href: "/services/ai-human-escalation", label: "AI-Human Escalation →" },
            },
          ].map((item) => (
            <div key={item.title} className="rounded-lg border border-line bg-paper p-5">
              <h3 className="text-sm font-semibold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.body}</p>
              {"link" in item && item.link && (
                <Link href={item.link.href} className="mt-2 inline-block text-xs text-gold-dark underline underline-offset-2 hover:text-gold">
                  {item.link.label}
                </Link>
              )}
            </div>
          ))}
        </div>

        {/* CRS vs Managed Desk comparison table */}
        <div className="mt-8 overflow-x-auto rounded-lg border border-line">
          <table className="w-full text-sm">
            <caption className="border-b border-line bg-paper px-5 py-3 text-left text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
              Central Reservation Software vs Managed Reservations Operations
            </caption>
            <thead>
              <tr className="border-b border-line bg-surface">
                <th scope="col" className="w-1/2 px-5 py-3 text-left text-xs font-semibold uppercase tracking-[0.1em] text-ink-muted">Central Reservation System (CRS)</th>
                <th scope="col" className="w-1/2 px-5 py-3 text-left text-xs font-semibold uppercase tracking-[0.1em] text-ink-muted">Managed Central Reservations Desk</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line bg-paper">
              <tr>
                <td className="px-5 py-4 text-ink-soft">Stores and manages reservation inventory and distribution.</td>
                <td className="px-5 py-4 text-ink-soft">Handles live booking inquiries and reservation conversations.</td>
              </tr>
              <tr>
                <td className="px-5 py-4 text-ink-soft">Provides technology for accessing rates and availability.</td>
                <td className="px-5 py-4 text-ink-soft">Uses approved information to quote and process reservations.</td>
              </tr>
              <tr>
                <td className="px-5 py-4 text-ink-soft">Supports reservation system workflows.</td>
                <td className="px-5 py-4 text-ink-soft">Provides trained agents, operational handovers and escalation handling.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-xs text-ink-muted">
          Guest Squad complements your existing technology with managed human operations. System compatibility and access requirements are confirmed during onboarding.
        </p>
      </Section>

      {/* SECTION 08 — DELIVERY MODELS */}
      <Section surface id="coverage">
        <SectionHeading
          eyebrow="Flexible Reservation Outsourcing"
          title="Flexible Central Reservations Delivery Models"
          description="Whether you need an outsourced reservations department or additional capacity alongside your existing team, Guest Squad structures coverage around your portfolio and operating requirements."
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {[
            {
              title: "Fully Managed Central Reservations Desk",
              body: "Outsource the agreed day-to-day reservations function across participating properties, including staffing, inquiry handling, authorized booking processing and operational reporting.",
              link: null,
            },
            {
              title: "Dedicated Reservations Teams",
              body: "Establish a dedicated team trained on your portfolio, systems, booking procedures and brand standards, with staffing aligned to your requirements.",
              link: { href: "/services/dedicated-staffing", label: "Dedicated Staffing →" },
            },
            {
              title: "Co-Managed Reservations Operations",
              body: "Extend your existing central reservations department with additional managed capacity, defined responsibilities and coordinated operational handovers.",
              link: null,
            },
            {
              title: "After-Hours and Overflow Coverage",
              body: "Handle reservation inquiries during evenings, weekends, holidays, seasonal peaks or periods when your existing team is unavailable.",
              link: { href: "/services/after-hours-support", label: "After-Hours Support →" },
            },
          ].map((card) => (
            <div key={card.title} className="rounded-lg border border-line bg-paper p-5">
              <h3 className="text-sm font-semibold text-ink">{card.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{card.body}</p>
              {card.link && (
                <Link href={card.link.href} className="mt-2 inline-block text-xs text-gold-dark underline underline-offset-2 hover:text-gold">
                  {card.link.label}
                </Link>
              )}
            </div>
          ))}
        </div>
        <p className="mt-5 text-sm leading-relaxed text-ink-soft">
          Guest Squad can operate as your outsourced Central Reservations Office (CRO), managing agreed reservation operations across your portfolio or working alongside your existing reservations department.
        </p>
        <p className="mt-3 text-xs text-ink-muted">
          Shared or dedicated staffing, extended operating hours and 24/7 coverage can be scoped according to your portfolio&apos;s workload and operational requirements.
        </p>
      </Section>

      {/* SECTION 09 — OPERATIONAL GOVERNANCE */}
      <Section id="governance">
        <SectionHeading
          eyebrow="Operational Control and Accountability"
          title="Operational Governance and Quality Assurance"
          description="Guest Squad operates within an agreed framework of property-specific procedures, booking permissions, escalation requirements and quality expectations. Your organization retains control of commercial decisions and exceptions."
        />
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          <div className="rounded-lg border border-line bg-paper p-6">
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">Handled by our reservations teams</h3>
            <ul className="flex flex-col gap-2.5">
              {[
                "Reservation calls and booking inquiries",
                "Approved availability and rate quotes",
                "Authorized reservation creation",
                "Permitted modifications and cancellations",
                "Approved room and property alternatives",
                "Group inquiry qualification and routing",
                "Booking confirmations and follow-ups",
                "Reservation activity records and handovers",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-ink-soft">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-line bg-paper p-6">
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">Retained by your organization</h3>
            <ul className="flex flex-col gap-2.5">
              {[
                "Revenue management and pricing strategy",
                "Unauthorized discounts and rate exceptions",
                "Group contracts and commercial negotiations",
                "Refund and compensation approvals",
                "Overbooking and inventory conflict decisions",
                "Exceptions to deposit and cancellation policies",
                "Financial and discretionary approvals",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-ink-soft">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-lg border border-line bg-paper p-5">
            <h3 className="text-sm font-semibold text-ink">Property-Specific Training</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              Agents receive operational training on participating properties, brand requirements, systems and reservation procedures before taking responsibility for agreed workflows.
            </p>
          </div>
          <div className="rounded-lg border border-line bg-paper p-5">
            <h3 className="text-sm font-semibold text-ink">Quality Assurance and Escalation</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              Service delivery is governed by agreed response objectives, quality standards, interaction reviews and management reporting. Property-specific instructions are maintained through an agreed update process, with operational reviews used to identify recurring issues and training requirements.
            </p>
          </div>
        </div>
        <p className="mt-5 border-t border-line pt-4 text-xs text-ink-muted">
          Guest payment processing, deposit collection and reservation guarantees are handled only through separately approved procedures where supported. Otherwise, they remain with your designated team.
        </p>
      </Section>

      {/* SECTION 10 — REPORTING */}
      <Section surface id="reporting">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Portfolio Visibility</p>
            <h2 className="mt-3 text-3xl font-medium leading-tight tracking-tight text-ink md:text-4xl">
              Property-Level and Portfolio-Wide Reservation Reporting
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-ink-soft">
              Maintain visibility into reservation activity across participating hotels through agreed property-level handovers, operational records and consolidated portfolio reporting.
            </p>
            <div className="mt-6 flex flex-col gap-4">
              {[
                {
                  title: "Reservation Activity",
                  body: "Track inquiries handled, bookings completed, modifications, cancellations and outstanding reservation requests.",
                },
                {
                  title: "Sales and Service Performance",
                  body: "Where the required data is available, reporting can include qualified inquiry conversion, booking value, call volumes, response performance and agreed quality indicators.",
                },
                {
                  title: "Property-Level Accountability",
                  body: "Document reservation actions, unresolved items, escalation ownership and required follow-up for individual properties.",
                },
                {
                  title: "Portfolio-Wide Visibility",
                  body: "Consolidate agreed operational reporting across participating properties to support management oversight and identify recurring operational requirements.",
                },
              ].map((item) => (
                <div key={item.title}>
                  <h3 className="text-sm font-semibold text-ink">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-line">
            <Image
              src="/images/central-reservations-governance.webp"
              alt="Hospitality operations managers reviewing central reservations activity and portfolio performance."
              fill
              unoptimized
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Illustrative reporting table */}
        <div className="mt-8 overflow-x-auto rounded-lg border border-line">
          <table className="w-full text-sm" aria-label="Illustrative Central Reservations Activity Report">
            <caption className="border-b border-line bg-paper px-5 py-3 text-left text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
              Illustrative Central Reservations Activity Report
            </caption>
            <thead>
              <tr className="border-b border-line bg-surface">
                <th scope="col" className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-[0.1em] text-ink-muted">Property</th>
                <th scope="col" className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-[0.1em] text-ink-muted">Inquiries</th>
                <th scope="col" className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-[0.1em] text-ink-muted">Bookings</th>
                <th scope="col" className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-[0.1em] text-ink-muted">Escalations</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line bg-paper">
              {[
                { property: "Hotel A", inquiries: 94, bookings: 34, escalations: 3 },
                { property: "Hotel B", inquiries: 72, bookings: 27, escalations: 2 },
                { property: "Hotel C", inquiries: 51, bookings: 16, escalations: 3 },
                { property: "Hotel D", inquiries: 31, bookings: 9,  escalations: 1 },
              ].map((row) => (
                <tr key={row.property}>
                  <td className="px-5 py-3 font-medium text-ink">{row.property}</td>
                  <td className="px-5 py-3 text-right text-ink-soft">{row.inquiries}</td>
                  <td className="px-5 py-3 text-right text-ink-soft">{row.bookings}</td>
                  <td className="px-5 py-3 text-right text-ink-soft">{row.escalations}</td>
                </tr>
              ))}
              <tr className="border-t-2 border-line bg-surface">
                <td className="px-5 py-3 font-semibold text-ink">Portfolio Total</td>
                <td className="px-5 py-3 text-right font-semibold text-ink">248</td>
                <td className="px-5 py-3 text-right font-semibold text-ink">86</td>
                <td className="px-5 py-3 text-right font-semibold text-ink">9</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-ink-muted">
          Illustrative reporting example using fictional data. Not actual client performance or guaranteed results. Available metrics and reporting frequency are agreed according to scope and available system data.
        </p>
      </Section>

      {/* SECTION 11 — CUSTOMER SEGMENTS */}
      <Section id="when-you-need-it">
        <SectionHeading
          eyebrow="Built for Multi-Property Hospitality"
          title="Central Reservations for Hotel Groups and Hospitality Portfolios"
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {[
            {
              icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-2 10v-5a1 1 0 00-1-1h-2a1 1 0 00-1 1v5m4 0H9",
              title: "Hotel Groups and Chains",
              body: "Centralize reservation handling across multiple hotels while maintaining property-specific booking policies and brand requirements.",
            },
            {
              icon: "M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
              title: "Hospitality Management Companies",
              body: "Establish consistent reservations coverage across managed properties with agreed operational responsibilities and management reporting.",
            },
            {
              icon: "M3 9l7-7 7 7v9a1 1 0 01-1 1H4a1 1 0 01-1-1V9zM9 21V13h4v8",
              title: "Resort and Hospitality Portfolios",
              body: "Coordinate reservation inquiries, accommodation options and booking follow-up across participating resorts and hospitality properties.",
            },
            {
              icon: "M3 21h18M3 7v1m18-1v1M3 14h18M3 10h18M9 21V7m6 14V7",
              title: "Serviced Apartment Groups",
              body: "Support centralized reservation handling across serviced apartments, extended-stay properties and multi-location accommodation portfolios.",
            },
          ].map((card) => (
            <div key={card.title} className="rounded-lg border border-line bg-paper p-5">
              <span className="text-gold-dark">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d={card.icon} />
                </svg>
              </span>
              <h3 className="mt-3 text-sm font-semibold text-ink">{card.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{card.body}</p>
            </div>
          ))}
        </div>
        <p className="mt-5 text-sm text-ink-soft">
          Operating a single independent hotel?{" "}
          <Link href="/services/hotel-answering-service" className="text-gold-dark underline underline-offset-2 hover:text-gold">
            Explore our Hotel Answering Service
          </Link>{" "}
          for property-level front desk and guest operations support.
        </p>
      </Section>

      {/* MID-PAGE CTA */}
      <section className="border-y border-line bg-ink">
        <div className="container py-10 md:py-12">
          <div className="flex flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
            <div>
              <p className="text-xl font-medium text-paper md:text-2xl">
                Centralize your reservation operations without building another in-house department.
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-paper/65">
                Discuss your participating properties, existing systems, reservation workload and preferred operating model.
              </p>
            </div>
            <div className="shrink-0">
              <CoverageReviewButton variant="gold" size="default" ctaLocation="crd_mid_cta">
                Get a Coverage Quote
              </CoverageReviewButton>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 12 — ENTERPRISE ONBOARDING */}
      <Section id="how-it-works">
        <SectionHeading
          eyebrow="Portfolio Onboarding"
          title="From Portfolio Review to Live Reservations"
          description="Guest Squad establishes your reservations operation through a structured onboarding process covering participating properties, systems, booking authority and operational expectations."
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {[
            {
              step: "01",
              title: "Portfolio Discovery",
              body: "Review participating properties, brands, reservation channels, inquiry volumes, existing teams and required coverage.",
            },
            {
              step: "02",
              title: "Property and Process Documentation",
              body: "Document property information, room categories, approved rates, booking policies, operating procedures and escalation contacts.",
            },
            {
              step: "03",
              title: "Systems Access and Training",
              body: "Establish authorized access to compatible reservation systems and train agents on agreed property-specific workflows.",
            },
            {
              step: "04",
              title: "Routing and Operational Validation",
              body: "Test reservation routing, property identification, permitted booking actions, escalation paths and operational handovers before coverage begins.",
            },
            {
              step: "05",
              title: "Go Live and Expand",
              body: "Begin agreed operations, review service performance and introduce additional properties or coverage as required.",
            },
          ].map((s) => (
            <div key={s.step} className="rounded-lg border border-line bg-paper p-4 md:p-5">
              <p className="text-xs font-medium text-ink-muted">{s.step}</p>
              <h3 className="mt-2 text-sm font-semibold text-ink">{s.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{s.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-5 rounded-lg border border-line bg-paper px-6 py-4">
          <p className="text-sm leading-relaxed text-ink-soft">
            Portfolio onboarding can be phased across selected properties or implemented according to an agreed transition plan.
          </p>
        </div>
      </Section>

      {/* SECTION 13 — PRICING AND RESOURCES */}
      <Section surface id="pricing">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
          <div className="rounded-lg border border-line bg-paper p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Portfolio-Based Pricing</p>
            <h2 className="mt-3 text-2xl font-medium text-ink">Central Reservations Outsourcing Pricing</h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              Hotel reservation outsourcing is scoped around your portfolio size, reservation workload, coverage hours, technology requirements and preferred operating model.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              Guest Squad provides a customized written proposal outlining staffing, reservation responsibilities, coverage and commercial terms before onboarding.
            </p>
            <div className="mt-5 border-t border-line pt-5">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">What&apos;s included</p>
              <ul className="flex flex-col gap-2">
                {[
                  "Hospitality-trained reservations agents",
                  "Agreed reservation channels and coverage hours",
                  "Property-specific training and procedures",
                  "Authorized booking and reservation workflows",
                  "Operational management and escalation",
                  "Agreed reporting and handovers",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-ink-soft">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-dark" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-5 border-t border-line pt-4 flex flex-col gap-3">
              <CoverageReviewButton variant="gold" ctaLocation="crd_price_cta" className="w-full justify-center">
                Get a Coverage Quote
              </CoverageReviewButton>
              <p className="text-xs text-ink-muted">✓ Agreed scope · ✓ Written proposal before onboarding</p>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div className="rounded-lg border border-line bg-paper p-7">
              <p className="text-sm font-semibold text-ink mb-3">What shapes your pricing:</p>
              <ul className="flex flex-col gap-2.5">
                {[
                  "Number of participating properties",
                  "Reservation inquiry and booking volume",
                  "Shared or dedicated team requirements",
                  "Operating hours and coverage windows",
                  "Supported systems and channels",
                  "Booking authority and workflow complexity",
                  "Reporting and quality requirements",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-ink-soft">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink-muted/50" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-line bg-paper p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark mb-4">Related Services and Resources</p>
              <div className="flex flex-col divide-y divide-line">
                {[
                  { label: "Missed Booking Calculator", href: "/resources/missed-booking-calculator" },
                  { label: "Hotel Answering Service Cost", href: "/resources/hotel-answering-service-cost" },
                  { label: "Hotel Answering Service vs Call Center", href: "/resources/hotel-answering-service-vs-call-center" },
                ].map((r) => (
                  <Link key={r.href} href={r.href} className="py-2.5 first:pt-0 last:pb-0 text-sm text-gold-dark underline underline-offset-2 hover:text-gold">
                    {r.label} →
                  </Link>
                ))}
              </div>
              <div className="mt-4 border-t border-line pt-4 flex flex-wrap gap-x-4 gap-y-2">
                {[
                  { label: "Reservation Support", href: "/services/reservation-support" },
                  { label: "OTA Inbox Management", href: "/services/ota-inbox-management" },
                  { label: "Guest Messaging", href: "/services/guest-messaging" },
                  { label: "Back Office Operations", href: "/services/back-office-operations" },
                  { label: "Dedicated Staffing", href: "/services/dedicated-staffing" },
                ].map((s) => (
                  <Link key={s.href} href={s.href} className="text-xs text-gold-dark underline underline-offset-2 hover:text-gold">
                    {s.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* SECTION 14 — FINAL CTA */}
      <span id="contact" aria-hidden="true" />
      <CtaSection
        title="Centralize Your Reservation Operations"
        description="Build a managed reservations operation around your hotel portfolio, existing systems and commercial requirements. Discuss your coverage needs with Guest Squad."
      />
    </>
  );
}
