export const dynamic = "force-dynamic";

import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Section, SectionHeading } from "@/components/site/section";
import { CtaSection } from "@/components/site/cta-section";
import { CoverageReviewButton } from "@/components/site/coverage-review-button";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { JsonLd } from "@/components/site/json-ld";
import { breadcrumbSchema, buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site-data";
import { ServicePageViewTracker } from "@/components/site/service-page-view-tracker";
import { PlatformLogos } from "@/components/site/platform-logos";

const PATH = "/services/after-hours-support";

export const metadata: Metadata = buildMetadata({
  title: "After-Hours Hotel Answering Service | Guest Squad",
  description:
    "Live after-hours hotel answering service for overnight calls, reservations, late check-ins and guest messaging. Get a coverage quote.",
  path: PATH,
  ogImage: `${SITE.url}/brand-assets/after-hours-hotel-answering-service-og.jpg`,
  ogImageAlt: "Guest Squad live after-hours hotel answering and overnight front desk support.",
});

export default function AfterHoursSupportPage() {
  return (
    <>
      <ServicePageViewTracker serviceName="after-hours-support" />
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            "@id": `${SITE.url}${PATH}#service`,
            "name": "After-Hours Hotel Answering Service",
            "serviceType": "After-Hours Hotel Answering Service",
            "category": "Hospitality call center",
            "description": "Guest Squad provides live after-hours hotel answering services and overnight front desk support for independent hotels, boutique hotels, small hotels, motels, inns and serviced apartments. Hospitality-trained human agents handle overnight calls, authorized reservations, guest messaging, OTA inbox management, late check-in assistance, verified guest access, maintenance escalation and documented morning handovers within property-approved procedures.",
            "url": `${SITE.url}${PATH}`,
            "provider": { "@id": `${SITE.url}/#organization` },
            "brand": { "@id": `${SITE.url}/#organization` },
            "areaServed": "Worldwide",
            "audience": [
              { "@type": "BusinessAudience", "audienceType": "Independent Hotel" },
              { "@type": "BusinessAudience", "audienceType": "Boutique Hotel" },
              { "@type": "BusinessAudience", "audienceType": "Small Hotel" },
              { "@type": "BusinessAudience", "audienceType": "Motel" },
              { "@type": "BusinessAudience", "audienceType": "Inn" },
              { "@type": "BusinessAudience", "audienceType": "Serviced Apartment Operator" },
            ],
            "hoursAvailable": {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
              "opens": "00:00",
              "closes": "23:59",
            },
            "availableChannel": {
              "@type": "ServiceChannel",
              "name": "Get a Coverage Quote",
              "serviceUrl": `${SITE.url}/contact`,
            },
            "subjectOf": [
              { "@id": `${SITE.url}/resources/after-hours-hotel-support-checklist#article` },
              { "@id": `${SITE.url}/resources/hotel-answering-service-cost#article` },
              { "@id": `${SITE.url}/resources/hotel-answering-service-vs-ai-voice#article` },
              { "@id": `${SITE.url}/resources/missed-booking-calculator#webapp` },
              { "@id": `${SITE.url}/resources/hotel-front-desk-overflow-support#article` },
            ],
            "mainEntityOfPage": { "@id": `${SITE.url}${PATH}#webpage` },
          },
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": `${SITE.url}${PATH}#webpage`,
            "url": `${SITE.url}${PATH}`,
            "name": "After-Hours Hotel Answering Service | Guest Squad",
            "description": "Live after-hours hotel answering service for overnight calls, reservations, late check-ins and guest messaging. Get a coverage quote.",
            "inLanguage": "en",
            "dateModified": "2026-12-13",
            "isPartOf": { "@id": `${SITE.url}/#website` },
            "about": { "@id": `${SITE.url}${PATH}#service` },
            "mainEntity": { "@id": `${SITE.url}${PATH}#service` },
            "breadcrumb": { "@id": `${SITE.url}${PATH}#breadcrumb` },
            "primaryImageOfPage": {
              "@type": "ImageObject",
              "@id": `${SITE.url}${PATH}#primaryimage`,
              "url": `${SITE.url}/brand-assets/after-hours-hotel-answering-service-og.jpg`,
              "width": 1200,
              "height": 630,
            },
          },
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: "After-Hours Hotel Answering Service", path: PATH },
          ]),
        ]}
      />

      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "After-Hours Hotel Answering Service", path: PATH },
        ]}
      />

      {/* HERO */}
      <section className="border-b border-line bg-paper">
        <div className="container grid items-center gap-10 py-16 md:grid-cols-2 md:py-20">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              Live Human Agents · Overnight Hotel Coverage
            </p>
            <h1 className="text-4xl font-medium leading-[1.08] tracking-tight text-ink md:text-5xl">
              After-Hours Hotel Answering Service for Independent Hotels
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-ink-soft">
              Guest Squad provides live after-hours hotel answering services when your front desk closes. Our hospitality-trained human agents handle overnight calls, reservations, late check-ins and guest messages in your hotel&apos;s name, following your approved procedures and escalation rules.
            </p>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2">
              {[
                "Overnight, weekend and holiday coverage",
                "Late check-in and guest access assistance",
                "Reservation and OTA inbox support",
                "Emergency escalation",
              ].map((point) => (
                <li key={point} className="flex items-center gap-2 text-sm text-ink-soft">
                  <span className="font-semibold text-gold-dark">✓</span>
                  {point}
                </li>
              ))}
            </ul>
            <div className="mt-7">
              <CoverageReviewButton variant="gold" size="lg" ctaLocation="after_hours_hero">
                Get a Coverage Quote
              </CoverageReviewButton>
            </div>
            <p className="mt-4 text-xs text-ink-muted">
              Flexible monthly coverage around your hotel&apos;s operating hours.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-line">
            <Image
              src="/images/after-hours-hotel-front-desk.webp"
              alt="Boutique hotel reception at night."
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
              { icon: "M3 5a2 2 0 012-2h3.28a1 1 0 01.986.836l.74 4.435a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z", label: "Keep Your Hotel Number", note: "Scheduled call forwarding" },
              { icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z", label: "Controlled Guest Access", note: "Identity verification procedures" },
              { icon: "M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9", label: "Defined Escalation Rules", note: "Primary and fallback contacts" },
              { icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2", label: "Operational Accountability", note: "Documented overnight handovers" },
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

      {/* SUPPORTED SYSTEMS */}
      <PlatformLogos />

      {/* BUSINESS OUTCOMES */}
      <Section surface id="what-it-is">
        <SectionHeading
          eyebrow="Why Hotels Choose Us"
          title="Keep Hotel After-Hours Calls Answered"
        />
        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-ink-soft">
          Hotel after-hours calls do not stop when reception closes. Guests need arrival assistance, callers want to book rooms, and overnight issues still require attention. Our after-hours hotel front desk support helps maintain guest service continuity without requiring an additional dedicated night shift for routine calls and messages.
        </p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: (
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.773-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              ),
              heading: "Capture Overnight Reservations",
              body: "Respond to late-night booking inquiries, check availability and complete authorized reservations while your front desk is closed.",
              href: "/resources/missed-booking-calculator",
              linkLabel: "Estimate revenue lost from missed hotel calls",
            },
            {
              icon: (
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              ),
              heading: "Support Late Arrivals",
              body: "Assist guests arriving outside normal reception hours with check-in instructions, verified access assistance and property information.",
            },
            {
              icon: (
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 8v4l3 3M21 12a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              ),
              heading: "Reduce Overnight Interruptions",
              body: "Handle routine guest requests remotely, while escalating urgent matters to your designated contacts according to your property's procedures.",
            },
            {
              icon: (
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3 9l7-7 7 7v9a1 1 0 01-1 1H4a1 1 0 01-1-1V9z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M8 19V13h4v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              ),
              heading: "Extend Coverage Without Additional Night Staffing",
              body: "Maintain guest-facing telephone and messaging coverage overnight, on weekends and during holidays without recruiting additional staff solely for these tasks.",
            },
          ].map((card) => (
            <div key={card.heading} className="rounded-lg border border-line bg-paper p-6">
              <span className="text-gold-dark">{card.icon}</span>
              <h3 className="mt-3 text-sm font-semibold text-ink">{card.heading}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{card.body}</p>
              {"href" in card && card.href && (
                <Link href={card.href} className="mt-3 inline-block text-xs text-gold-dark underline underline-offset-2 hover:text-gold">
                  {card.linkLabel} →
                </Link>
              )}
            </div>
          ))}
        </div>
        <div className="mt-8 flex items-center justify-center gap-3">
          <div className="flex -space-x-1.5">
            {["bg-gold-dark/20", "bg-gold-dark/40", "bg-gold-dark/60"].map((c, i) => (
              <div key={i} className={`h-7 w-7 rounded-full border-2 border-paper ${c}`} />
            ))}
          </div>
          <p className="text-sm text-ink-soft">
            Trusted by independent hotel operators —{" "}
            <a href="https://www.trustpilot.com/review/guestsquad.com" target="_blank" rel="noopener noreferrer" className="text-gold-dark underline underline-offset-2 hover:text-gold">
              see what they say on Trustpilot
            </a>
          </p>
        </div>
      </Section>

      {/* CAPABILITIES */}
      <Section id="included">
        <SectionHeading
          eyebrow="What We Handle"
          title="What Our After-Hours Hotel Answering Service Handles"
          description="Our hospitality-trained agents manage guest-facing overnight front desk tasks within your approved policies, permissions and escalation procedures."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: (
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.773-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              ),
              label: "Overnight Hotel Call Answering",
              body: "Live agents answer reservation calls, guest inquiries and general hotel calls in your property's name during your agreed overnight, weekend and holiday coverage hours.",
            },
            {
              icon: (
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" fill="currentColor"/>
                </svg>
              ),
              label: "After-Hours Reservation Support",
              body: "Agents check room availability, provide approved rate information and complete authorized reservations in your property management system. Requests requiring additional approval are documented for follow-up.",
              href: "/services/reservation-support",
              linkLabel: "Hotel reservation support",
            },
            {
              icon: (
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              ),
              label: "Late Check-In and Guest Access Support",
              body: "Assist guests with delayed arrivals, self-check-in instructions, lockouts and access questions. Agents follow your identity verification and access authorization procedures before sharing restricted information.",
            },
            {
              icon: (
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M2 5a2 2 0 012-2h12a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V5zm3 1h6m-6 3h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              ),
              label: "Overnight Guest Messaging and OTA Inbox Management",
              body: "Respond to pre-arrival questions, in-stay requests and booking-related messages across Booking.com, Expedia and other agreed OTA and direct communication channels.",
              href: "/services/guest-messaging",
              linkLabel: "Hotel guest messaging",
              href2: "/services/ota-inbox-management",
              linkLabel2: "OTA inbox management",
            },
            {
              icon: (
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              ),
              label: "Guest Issue and Emergency Escalation",
              body: "Triage overnight maintenance requests, noise complaints and urgent guest issues. Situations requiring local intervention are escalated to your designated contacts, with fallback procedures followed when necessary.",
            },
            {
              icon: (
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              ),
              label: "Morning Handover and Reporting",
              body: "Receive documented overnight activity, guest interaction outcomes, escalated incidents and unresolved requests so your daytime team knows what happened and what requires follow-up.",
            },
          ].map((cap) => (
            <div key={cap.label} className="rounded-lg border border-line bg-paper p-6">
              <span className="text-gold-dark">{cap.icon}</span>
              <h3 className="mt-3 text-sm font-semibold text-ink">{cap.label}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{cap.body}</p>
              {"href" in cap && cap.href && (
                <div className="mt-3 flex flex-wrap gap-3">
                  <Link href={cap.href} className="text-xs text-gold-dark underline underline-offset-2 hover:text-gold">
                    {"linkLabel" in cap ? cap.linkLabel : "Learn more"} →
                  </Link>
                  {"href2" in cap && cap.href2 && (
                    <Link href={cap.href2} className="text-xs text-gold-dark underline underline-offset-2 hover:text-gold">
                      {"linkLabel2" in cap ? cap.linkLabel2 : "Learn more"} →
                    </Link>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </Section>

      {/* ESCALATION FRAMEWORK */}
      <Section surface id="handle-escalate">
        <SectionHeading
          eyebrow="Escalation Framework"
          title="Overnight Hotel Guest Support and Emergency Escalation"
          description="Your property defines which guest requests our agents can resolve, which require morning review and which need immediate local intervention."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {/* Handled Remotely */}
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-6">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M3 8l3.5 3.5L13 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </span>
              <h3 className="text-sm font-semibold text-emerald-900">Handled Remotely</h3>
            </div>
            <ul className="mt-4 flex flex-col gap-2">
              {[
                "Verified guest access and late check-in instructions",
                "Authorized reservation actions",
                "Early arrival and late checkout requests within policy",
                "Parking, directions and routine property information",
                "Routine guest inquiries and permitted complaint handling",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-emerald-800">
                  <span className="mt-0.5 shrink-0 text-emerald-500">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Morning Review */}
          <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-6">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-amber-100 text-amber-700">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M8 2v4m0 4h.01M14 8A6 6 0 112 8a6 6 0 0112 0z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
              </span>
              <h3 className="text-sm font-semibold text-amber-900">Logged for Morning Review</h3>
            </div>
            <ul className="mt-4 flex flex-col gap-2">
              {[
                "Non-urgent maintenance requests that can safely wait",
                "Administrative requests outside agent permissions",
                "Pending management approvals",
                "Unresolved guest inquiries requiring daytime follow-up",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-amber-800">
                  <span className="mt-0.5 shrink-0 text-amber-500">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Immediate Escalation */}
          <div className="rounded-xl border border-red-200 bg-red-50/60 p-6">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-red-100 text-red-700">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M8 3v5m0 2.5v.5M14 8A6 6 0 112 8a6 6 0 0112 0z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
              </span>
              <h3 className="text-sm font-semibold text-red-900">Escalated Immediately</h3>
            </div>
            <ul className="mt-4 flex flex-col gap-2">
              {[
                "Guest safety and medical emergencies",
                "Security incidents and unauthorized access concerns",
                "Urgent maintenance or significant property damage",
                "Lockouts requiring physical assistance",
                "Incidents requiring on-site intervention",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-red-800">
                  <span className="mt-0.5 shrink-0 text-red-500">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-6 max-w-2xl text-sm leading-relaxed text-ink-soft">
          If the primary on-call contact is unavailable, agents follow your agreed fallback escalation procedures. Guests are directed to emergency services when appropriate. Your team retains responsibility for physical intervention, emergency response and decisions outside the agreed scope.
        </p>

        {/* Illustrative scenarios */}
        <div id="overnight-scenarios" className="mt-10">
          <div className="mt-4 grid gap-4 sm:grid-cols-3">

            {/* Late Arrival */}
            <div className="rounded-lg border border-line bg-paper p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gold-dark">Late Arrival</p>
              <div className="mt-4 flex flex-col gap-0">
                {[
                  { icon: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z", label: "Guest calls", note: "Late arrival reported" },
                  { icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z", label: "Identity verified", note: "Per property procedure" },
                  { icon: "M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z", label: "Instructions given", note: "Or local contact alerted" },
                ].map((step, i, arr) => (
                  <div key={step.label} className="flex flex-col items-center">
                    <div className="flex w-full items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold-dark/30 bg-gold-dark/5 text-gold-dark">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d={step.icon}/></svg>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-ink">{step.label}</p>
                        <p className="text-xs text-ink-muted">{step.note}</p>
                      </div>
                    </div>
                    {i < arr.length - 1 && <div className="ml-4 my-1 h-4 w-px bg-line" />}
                  </div>
                ))}
              </div>
            </div>

            {/* Overnight Booking */}
            <div className="rounded-lg border border-line bg-paper p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gold-dark">Overnight Booking</p>
              <div className="mt-4 flex flex-col gap-0">
                {[
                  { icon: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z", label: "Guest calls", note: "Room availability requested" },
                  { icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4", label: "Rooms checked", note: "Approved rates communicated" },
                  { icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4", label: "Reservation made", note: "When authorized" },
                ].map((step, i, arr) => (
                  <div key={step.label} className="flex flex-col items-center">
                    <div className="flex w-full items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold-dark/30 bg-gold-dark/5 text-gold-dark">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d={step.icon}/></svg>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-ink">{step.label}</p>
                        <p className="text-xs text-ink-muted">{step.note}</p>
                      </div>
                    </div>
                    {i < arr.length - 1 && <div className="ml-4 my-1 h-4 w-px bg-line" />}
                  </div>
                ))}
              </div>
            </div>

            {/* Urgent Maintenance */}
            <div className="rounded-lg border border-line bg-paper p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gold-dark">Urgent Maintenance</p>
              <div className="mt-4 flex flex-col gap-0">
                {[
                  { icon: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z", label: "Guest calls", note: "Maintenance issue reported" },
                  { icon: "M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z", label: "Incident logged", note: "Details documented" },
                  { icon: "M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9", label: "Contact escalated", note: "Actions recorded for handover" },
                ].map((step, i, arr) => (
                  <div key={step.label} className="flex flex-col items-center">
                    <div className="flex w-full items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold-dark/30 bg-gold-dark/5 text-gold-dark">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d={step.icon}/></svg>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-ink">{step.label}</p>
                        <p className="text-xs text-ink-muted">{step.note}</p>
                      </div>
                    </div>
                    {i < arr.length - 1 && <div className="ml-4 my-1 h-4 w-px bg-line" />}
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </Section>

      {/* HOW IT WORKS */}
      <Section id="how-it-works">
        <SectionHeading
          eyebrow="How It Works"
          title="How Overnight Hotel Coverage Works"
          description="Keep your existing hotel telephone number. During your agreed after-hours coverage window, compatible call forwarding routes incoming calls to our hospitality-trained agents."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { step: "01", title: "Scheduled Call Forwarding", note: "Your hotel's incoming calls are forwarded to Guest Squad during the agreed overnight, weekend or holiday hours." },
            { step: "02", title: "Live Guest Assistance", note: "Agents answer in your hotel's name, access approved property information and handle authorized guest requests." },
            { step: "03", title: "Escalation and Local Coordination", note: "Urgent matters are routed to your designated contacts using your property's escalation rules and fallback procedures." },
            { step: "04", title: "Morning Shift Handover", note: "Documented interaction outcomes, escalations and unresolved requests are handed over to your daytime team for operational continuity." },
          ].map((s) => (
            <div key={s.step} className="flex items-start gap-4 rounded-lg border border-line bg-paper p-5">
              <span className="shrink-0 text-2xl font-medium text-gold-dark/40">{s.step}</span>
              <div>
                <p className="text-sm font-semibold text-ink">{s.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">{s.note}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm leading-relaxed text-ink-soft">
          During staffed reception hours, your normal telephone routing resumes according to the configured forwarding schedule. For broader telephone answering and front desk coverage, see our{" "}
          <Link href="/services/hotel-answering-service" className="text-gold-dark underline underline-offset-2 hover:text-gold">
            hotel answering service
          </Link>.{" "}
          <Link href="/resources/hotel-front-desk-overflow-support" className="text-gold-dark underline underline-offset-2 hover:text-gold">
            Hotel front desk overflow support
          </Link>{" "}
          is also available for busy daytime periods.
        </p>
      </Section>

      {/* PROPERTY SEGMENTS */}
      <Section surface id="24-hour-front-desk">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Who We Support</p>
            <h2 className="mt-3 text-3xl font-medium leading-tight tracking-tight text-ink md:text-4xl">
              Overnight Hotel Front Desk Support
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ink-soft">
              Guest Squad supports independent hotels, boutique hotels, small hotels, motels, inns and serviced apartments that need guest-facing support beyond staffed reception hours.
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Our service is suitable for properties with limited front desk hours, self-check-in arrangements, seasonal staffing gaps or an on-call manager who handles urgent local matters.
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Hotels can extend guest-facing telephone and messaging coverage to 24 hours by combining staffed reception hours with remote overnight support. Full 24/7 remote coverage is also available where agreed.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              Remote coverage does not replace physical guest assistance, security, required on-site staffing or financial night audit responsibilities.
            </p>
            <div className="mt-6 flex flex-col gap-2">
              <p className="text-sm text-ink-soft">
                Need financial night audit assistance?{" "}
                <Link href="/services/back-office-operations" className="text-gold-dark underline underline-offset-2 hover:text-gold">
                  Hotel back office operations service
                </Link>
              </p>
              <p className="text-sm text-ink-soft">
                Operate short-term rentals?{" "}
                <Link href="/services/vacation-rental-answering-service" className="text-gold-dark underline underline-offset-2 hover:text-gold">
                  Vacation rental answering service
                </Link>
              </p>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-line">
            <Image
              src="/images/independent-hotel-overnight-coverage.webp"
              alt="Independent boutique hotel entrance illuminated at night."
              fill
              unoptimized
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </Section>

      {/* MID-PAGE CTA */}
      <section className="border-y border-line bg-ink">
        <div className="container py-12 md:py-14">
          <div className="flex flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Cover Your Overnight Gap</p>
              <p className="mt-2 text-xl font-medium text-paper md:text-2xl">Overnight, weekends or holidays.</p>
              <p className="mt-1.5 text-sm leading-relaxed text-paper/65">Get coverage built around your hotel&apos;s operating hours, guest activity and escalation requirements.</p>
            </div>
            <div className="flex shrink-0">
              <CoverageReviewButton variant="gold" size="default" ctaLocation="after_hours_mid_cta">
                Get a Coverage Quote
              </CoverageReviewButton>
            </div>
          </div>
        </div>
      </section>

      {/* WHY GUEST SQUAD */}
      <Section id="why-guest-squad">
        <SectionHeading
          eyebrow="Why Guest Squad"
          title="Why Hotels Choose Guest Squad for After-Hours Support"
          description="Overnight hotel operations require more than answering a telephone. Our hospitality-trained team works within your property's systems, policies and escalation procedures to maintain guest service continuity."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              label: "Built Specifically for Hospitality",
              body: "Our agents are trained around hotel reservation workflows, guest communication, property management systems and overnight guest support.",
            },
            {
              label: "Your Rules, Your Service Standards",
              body: "You define approved greetings, guest policies, handling permissions and escalation requirements. Our agents follow your property's agreed procedures.",
            },
            {
              label: "Live Human Agents, Not AI Receptionists",
              body: "Guest calls are handled by live hospitality-trained agents who can understand context, assist guests and coordinate approved next actions.",
              href: "/resources/hotel-answering-service-vs-ai-voice",
            },
            {
              label: "Controlled Guest Access",
              body: "Agents follow approved identity verification procedures, system permissions and guest information handling requirements.",
            },
            {
              label: "Operational Accountability",
              body: "Overnight interactions are documented with outcomes, escalations and unresolved requests, giving your management team visibility into overnight guest operations.",
            },
            {
              label: "Month-to-Month Terms",
              body: "Flexible monthly agreements with 30 days' notice and no long-term contract.",
            },
          ].map((item) => (
            <div key={item.label} className="flex gap-4 rounded-xl border border-line bg-paper px-6 py-5 shadow-sm">
              <div className="mt-0.5 shrink-0">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gold-dark/10 text-gold-dark">
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M3 8l3.5 3.5L13 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
              </div>
              <div>
                <p className="text-sm font-semibold text-ink">{item.label}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{item.body}</p>
                {"href" in item && item.href && (
                  <Link href={item.href} className="mt-2 inline-block text-xs text-gold-dark underline underline-offset-2 hover:text-gold">
                    Live hotel answering service vs. AI receptionists →
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* PRICING & ONBOARDING */}
      <Section surface id="pricing">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
          <div className="rounded-lg border border-line bg-paper p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Pricing</p>
            <h2 className="mt-3 text-2xl font-medium text-ink">After-Hours Hotel Answering Service Pricing</h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              Your overnight coverage is priced around your hotel&apos;s operating hours, expected call and message volumes, communication channels and agreed operational responsibilities.{" "}
              <Link href="/resources/hotel-answering-service-cost" className="text-gold-dark underline underline-offset-2 hover:text-gold">
                Hotel answering service costs →
              </Link>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              For properties with moderate overnight activity, outsourced guest-facing coverage can reduce the need for additional overnight reception staffing. Compare your current staffing costs with a coverage proposal for your property.
            </p>
            <div className="mt-5 border-t border-line pt-5">
              <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">What&apos;s Included</h3>
              <ul className="flex flex-col gap-2">
                {[
                  "Live overnight and weekend call answering",
                  "Authorized reservation assistance",
                  "Late check-in and guest access support",
                  "Guest messaging and OTA inbox management",
                  "Guest issue triage and emergency escalation",
                  "Documented morning handovers",
                  "Overnight activity summaries",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-ink-soft">
                    <span className="font-semibold text-gold-dark">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-6">
              <CoverageReviewButton variant="gold" size="default" ctaLocation="after_hours_pricing">
                Get a Coverage Quote
              </CoverageReviewButton>
              <p className="mt-3 text-xs text-ink-muted">Month-to-month agreements with 30 days&apos; notice.</p>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div className="rounded-lg border border-line bg-paper p-7">
              <h3 className="mb-3 text-sm font-semibold text-ink">What Shapes Your Pricing</h3>
              <ul className="flex flex-col gap-2.5">
                {[
                  "Overnight, weekend and holiday coverage hours",
                  "Number of properties and anticipated call volume",
                  "Guest messaging workload and channels",
                  "Authorized PMS actions and operational responsibilities",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-ink-soft">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-dark" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div id="guides" className="rounded-lg border border-line bg-paper p-7">
              <h3 className="mb-4 text-sm font-semibold text-ink">Getting Started</h3>
              <div className="flex flex-col divide-y divide-line">
                {[
                  { step: "01", title: "Coverage Review", note: "We review your hotel, current overnight call volumes, guest communication channels and coverage requirements." },
                  { step: "02", title: "Property Brief and System Access", note: "We document property procedures, approved access, escalation contacts, verification requirements and handling permissions." },
                  { step: "03", title: "Call Forwarding Testing and Go-Live", note: "We test call routing, guest greetings, escalation procedures and handover requirements before starting your agreed coverage." },
                ].map((s) => (
                  <div key={s.step} className="flex items-start gap-4 py-3 first:pt-0 last:pb-0">
                    <span className="shrink-0 text-sm font-medium text-gold-dark">{s.step}</span>
                    <div>
                      <p className="text-sm font-semibold text-ink">{s.title}</p>
                      <p className="mt-0.5 text-sm leading-relaxed text-ink-soft">{s.note}</p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs text-ink-muted">
                Also see:{" "}
                <Link href="/resources/after-hours-hotel-support-checklist" className="text-gold-dark underline underline-offset-2 hover:text-gold">
                  After-hours front desk checklist
                </Link>
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* FINAL CTA */}
      <CtaSection
        title="Give Your Guests an Answer Overnight"
        description="Extend your hotel's guest support beyond staffed reception hours with live hospitality-trained agents. Get a coverage plan built around your overnight calls, guest messages and escalation requirements."
        primaryCta="Get a Coverage Quote"
        ctaElement={
          <div className="flex flex-col items-center gap-3">
            <CoverageReviewButton variant="gold" size="lg" ctaLocation="after_hours_final_cta">
              Get a Coverage Quote
            </CoverageReviewButton>
            <p className="text-xs text-paper/50">Coverage scoped, priced and confirmed in writing.</p>
          </div>
        }
      />
    </>
  );
}
