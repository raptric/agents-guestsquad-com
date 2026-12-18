export const dynamic = "force-dynamic";

import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Section, SectionHeading } from "@/components/site/section";
import { CtaSection } from "@/components/site/cta-section";
import { CoverageReviewButton } from "@/components/site/coverage-review-button";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { JsonLd } from "@/components/site/json-ld";
import { serviceSchema, breadcrumbSchema, faqSchema, buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site-data";
import { TestimonialsBlock } from "@/components/site/testimonials-block";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { ServicePageViewTracker } from "@/components/site/service-page-view-tracker";
import { hotelAnsweringServiceData as d } from "@/lib/service-content";
import { PlatformLogos } from "@/components/site/platform-logos";

export const metadata: Metadata = buildMetadata({
  title: "24/7 Hotel Answering Service for Independent Hotels | Guest Squad",
  description:
    "Live hotel answering service for independent hotels. We handle after-hours calls, reservations, front desk overflow and guest messaging. Get a coverage quote.",
  path: "/services/hotel-answering-service",
  ogImage: `${SITE.url}/brand-assets/hotel-answering-service-og.jpg`,
  ogImageAlt: "Guest Squad hotel answering service — live agents answering calls for hotels 24/7.",
});

const PATH = "/services/hotel-answering-service";

const FAQS = [
  {
    q: "What does a hotel answering service do?",
    a: "Trained people answer your hotel's calls live, in your hotel's name, using your approved procedures. They log the calls they handle and pass urgent matters to your team, after hours, in busy periods or 24/7.",
  },
  {
    q: "Do you use an automated phone tree or IVR?",
    a: "No. Calls are answered by a trained person, including direct booking calls from your website or Google profile.",
  },
  {
    q: "Can we cover only busy periods or after-hours calls?",
    a: "Yes. Coverage can be scoped for agreed overflow periods, evenings, overnight or weekends. Routing depends on your telephone provider and configuration, and is reviewed before coverage starts.",
  },
  {
    q: "Can your hotel answering service handle reservation calls?",
    a: "Yes. Our team can answer direct booking inquiries, provide approved room and rate information, and capture the guest's stay dates and contact details. When authorized PMS access and booking permissions are provided, agents can complete agreed reservation actions. Otherwise, inquiries are documented and handed over to your reservations team for confirmation.",
  },
  {
    q: "What happens if a call needs to be transferred and nobody answers?",
    a: "The agreed escalation plan defines the next contact or message route. We document the caller's request and status for follow-up.",
  },
  {
    q: "How are urgent guest situations handled?",
    a: "We follow your approved procedures and contact routes. Situations needing physical attendance or management decisions stay with your local responders or team.",
  },
  {
    q: "How does this differ from reservation support?",
    a: "A hotel answering service covers incoming calls, general inquiries, routing and agreed phone tasks. Hotel reservation support focuses on booking inquiries and approved reservation actions.",
  },
  {
    q: "Can you also handle guest messages and OTA inboxes?",
    a: "Yes. Guest messaging and OTA inbox support are included within the agreed channels and workload allowance.",
  },
  {
    q: "Do you offer service-level agreements and call performance reporting?",
    a: "Service-level agreements and reporting requirements can be established based on your hotel's coverage hours, call volumes and operational needs. Available performance metrics depend on your telephone system, reservation workflows and agreed reporting requirements.",
  },
];

const WORKFLOWS = [
  {
    label: "Front-desk overflow",
    trigger: "Reception is busy or the line goes unanswered.",
    does: "Answers with your hotel greeting, handles the call from the property brief and takes a permitted action or routes the call per your instructions.",
    boundary: "A decision is needed from reception. The call is transferred, or a message is recorded with full context.",
  },
  {
    label: "Room and stay inquiries",
    trigger: "Caller asks about room types, rates, amenities, check-in times, parking or facilities.",
    does: "Answers from the approved rate and property information. Quotes what is confirmed in the brief. Does not make exceptions or offer unapproved discounts.",
    boundary: "The question is outside the brief. It goes to the front desk contact with the caller's details.",
  },
  {
    label: "Late-arrival assistance",
    trigger: "Guest calls to confirm or report a late arrival.",
    does: "Confirms the reservation, explains the agreed check-in procedure and logs the expected arrival time for the morning team.",
    boundary: "No on-site contact is reachable. The message is held and flagged clearly in the handover.",
  },
  {
    label: "Housekeeping request coordination",
    trigger: "An in-stay guest asks for extra towels, a room clean or additional items.",
    does: "Logs the request, contacts housekeeping by the agreed method and confirms next steps to the guest.",
    boundary: "Housekeeping does not acknowledge. It goes to the duty manager per your procedures.",
  },
  {
    label: "Hotel maintenance escalation",
    trigger: "Guest reports broken AC, plumbing, lighting or a door issue.",
    does: "Logs the issue in full, contacts the designated maintenance contact and tells the guest the expected response.",
    boundary: "There is a safety or urgent concern. It is escalated at once per your emergency procedures.",
  },
  {
    label: "Reception shift handovers",
    trigger: "End of the agreed coverage window.",
    does: "Compiles a full interaction log — calls handled, messages taken, open items, escalations — and delivers it to the incoming front desk shift.",
    boundary: "No handover recipient is available. The message is held and flagged for the next contact.",
  },
];

const SITUATIONS = [
  {
    heading: "Check-in queues and desk coverage gaps",
    body: "When your team is with guests at the desk, the phone rings unanswered. Calls that go to voicemail during check-in peaks are reservations and revenue that rarely come back.",
    link: { label: "How front desk overflow routing works", href: "/resources/hotel-front-desk-overflow-support" },
  },
  {
    heading: "After-hours and overnight calls",
    body: "Most hotels cannot staff a desk around the clock, but guests still call after close with late arrivals, early check-outs and overnight questions.",
    link: null,
  },
  {
    heading: "Staff absences and short-staffed shifts",
    body: "When a team member is out and the desk runs short, Guest Squad covers the gap without recruitment or extra headcount.",
    link: null,
  },
  {
    heading: "Direct booking calls from your website or Google profile",
    body: "An unanswered booking inquiry can become a lost direct reservation. When a trained person answers, more bookings stay off commission.",
    link: { label: "Estimate what missed calls cost you", href: "/resources/missed-booking-calculator" },
  },
];

const CAPABILITY_TABLE = [
  { cap: "Who answers the call", how: "A trained person, in your hotel's name" },
  { cap: "Property knowledge", how: "Your brief, approved rates, policies and contacts, agreed before coverage begins" },
  { cap: "Complex or upset callers", how: "A person handles the call and escalates by your rules" },
  { cap: "Booking actions", how: "Only those you authorize, in systems you grant access to" },
  { cap: "Messages and OTA inboxes", how: "Included alongside live phone answering, using your approved messaging channels and OTA platforms within the agreed coverage hours and workload allowance." },
  { cap: "Pricing basis", how: "Tailored to your hours, call volume, channels and booking actions required" },
  { cap: "Service-level standards", how: "Coverage hours, call response expectations and escalation procedures are agreed during onboarding." },
  { cap: "Call quality assurance", how: "Guest interactions are handled according to property-specific procedures and approved communication standards." },
  { cap: "Operational performance reporting", how: "Call activity, reservation outcomes, guest requests, escalations and outstanding actions are documented and shared with your team." },
];

export default function HotelAnsweringServicePage() {
  return (
    <>
      <ServicePageViewTracker serviceName={d.slug} />
      <JsonLd
        data={[
          serviceSchema({
            name: d.eyebrow,
            description: d.description,
            path: PATH,
            audienceTypes: d.schemaAudienceTypes,
            subjectOf: d.schemaSubjectOf,
          }),
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": `${SITE.url}${PATH}#webpage`,
            "url": `${SITE.url}${PATH}`,
            "name": "24/7 Hotel Answering Service for Independent Hotels | Guest Squad",
            "description": d.description,
            "inLanguage": "en",
            "dateModified": "2026-12-18",
            "isPartOf": { "@id": `${SITE.url}/#website` },
            "about": { "@id": `${SITE.url}${PATH}#service` },
            "breadcrumb": { "@id": `${SITE.url}${PATH}#breadcrumb` },
            "mainEntity": { "@id": `${SITE.url}${PATH}#service` },
            "primaryImageOfPage": {
              "@type": "ImageObject",
              "@id": `${SITE.url}${PATH}#primaryimage`,
              "url": `${SITE.url}/brand-assets/hotel-answering-service-og.jpg`,
              "width": 1200,
              "height": 630,
            },
            ...(d.schemaMentions && d.schemaMentions.length > 0 && {
              "mentions": d.schemaMentions,
            }),
          },
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: "Hotel Answering Service", path: PATH },
          ]),
        ]}
      />

      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "Hotel Answering Service", path: PATH },
        ]}
      />

      {/* HERO */}
      <section className="border-b border-line bg-paper">
        <div className="container grid items-center gap-10 py-16 md:grid-cols-2 md:py-20">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              Live Human Agents · 24/7 Hotel Coverage
            </p>
            <h1 className="text-4xl font-medium leading-[1.08] tracking-tight text-ink md:text-5xl">
              24/7 Hotel Answering Service for Independent Hotels
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-ink-soft">
              Guest Squad provides a 24/7 hotel answering service, extending your front desk with hospitality-trained human agents. We answer calls, handle reservations and respond to guest and OTA messages in your hotel&apos;s name, after hours, during busy periods or around the clock.
            </p>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2">
              {[
                "Live human agents",
                "Overnight coverage",
                "Reservation support",
                "OTA inbox included",
              ].map((point) => (
                <li key={point} className="flex items-center gap-2 text-sm text-ink-soft">
                  <span className="text-gold-dark font-semibold">✓</span>
                  {point}
                </li>
              ))}
            </ul>
            <div className="mt-7">
              <CoverageReviewButton variant="gold" size="lg" ctaLocation="hotel_answering_hero">
                Get a Coverage Quote
              </CoverageReviewButton>
            </div>
            <p className="mt-4 text-xs text-ink-muted">
              Flexible monthly coverage. Built around your hotel&apos;s needs.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-line">
            <Image
              src="/images/hotel-answering-hero.jpg"
              alt="Hospitality-trained agent answering hotel calls and managing reservations at the front desk"
              fill
              unoptimized
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="border-b border-white/10 bg-ink">
        <div className="container py-5">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {[
              { icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z", label: "Controlled System Access", note: "Property-approved permissions" },
              { icon: "M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z", label: "Guest Confidentiality", note: "Defined data handling procedures" },
              { icon: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z", label: "Keep Your Hotel Number", note: "Compatible call forwarding" },
              { icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z", label: "Flexible Monthly Coverage", note: "Agreed service and contract terms" },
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

      {/* TRUST STRIP */}
      <PlatformLogos />

      {/* BUSINESS VALUE */}
      <Section surface>
        <SectionHeading
          eyebrow="Why Hotels Choose Us"
          title="Never miss another hotel reservation call."
        />
        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-ink-soft">
          Missed reservation calls, busy reception desks and overnight staffing gaps can cost hotels valuable bookings. Our hotel answering service helps capture booking opportunities, reduce front desk workload and keep guests connected to your property.
        </p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: (
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.773-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              ),
              heading: "After-hours calls, answered live",
              body: "Booking inquiries do not stop when reception closes. Capture late-night reservation opportunities and assist guests arriving outside normal front desk hours.",
              href: "/resources/missed-booking-calculator",
              linkLabel: "Estimate revenue lost from missed hotel calls",
            },
            {
              icon: (
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M10 3v1m0 12v1M3 10H2m16 0h-1M5.05 5.05l-.707-.707M15.657 15.657l-.707-.707M5.05 14.95l-.707.707M15.657 4.343l-.707.707M13 10a3 3 0 11-6 0 3 3 0 016 0z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              ),
              heading: "Live Front Desk Overflow Coverage",
              body: "When your team is assisting guests at the desk, incoming calls can go unanswered. Overflow coverage helps manage busy periods without interrupting your on-site team's work.",
              href: "/resources/hotel-front-desk-overflow-support",
              linkLabel: "Hotel front desk overflow support",
            },
            {
              icon: (
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M2 5a2 2 0 012-2h12a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V5zm3 1h6m-6 3h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              ),
              heading: "Give Your Reception Team More Time With Guests",
              body: "Reduce interruptions from routine guest messages and administrative inquiries, allowing your on-site team to focus on arrivals, departures and the in-person guest experience.",
            },
            {
              icon: (
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3 9l7-7 7 7v9a1 1 0 01-1 1H4a1 1 0 01-1-1V9z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M8 19V13h4v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              ),
              heading: "Full coverage for staffless hotels",
              body: "Support contactless and owner-operated properties without maintaining a permanently staffed reception desk. Urgent matters are coordinated with your designated local contacts.",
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
            {["GM", "OP", "MG", "OW"].map((initials) => (
              <div key={initials} className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-paper bg-gold-dark/20 text-[9px] font-semibold text-gold-dark">
                {initials}
              </div>
            ))}
          </div>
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
      </Section>

      {/* SERVICE CAPABILITIES */}
      <Section id="hotel-call-center">
        <SectionHeading
          eyebrow="What We Handle"
          title="What Our Hotel Answering Service Handles"
          description="From reservation inquiries to guest requests and shift handovers, our team manages remote front desk tasks within your approved procedures."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: (
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.773-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              ),
              label: "Live Hotel Phone Answering",
              body: "Agents answer calls in your hotel's name, using your preferred greeting, script and tone.",
            },
            {
              icon: (
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                </svg>
              ),
              label: "Hotel Reservation Support",
              body: "Capture direct booking inquiries, check room availability, provide approved rate information and complete authorized reservation actions within your existing property management system.",
              href: "/services/reservation-support",
              linkLabel: "Hotel reservation support",
            },
            {
              icon: (
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M2 5a2 2 0 012-2h12a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V5zm3 1h6m-6 3h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              ),
              label: "Hotel Guest Messaging & OTA Inbox Management",
              body: "Pre-arrival questions, in-stay requests and booking follow-up on Booking.com, Airbnb, Expedia and agreed channels.",
              href: "/services/guest-messaging",
              href2: "/services/ota-inbox-management",
              linkLabel: "Hotel guest messaging services",
              linkLabel2: "OTA inbox management",
            },
            {
              icon: (
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3 9l7-7 7 7v9a1 1 0 01-1 1H4a1 1 0 01-1-1V9z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M8 19V13h4v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              ),
              label: "Hotel Check-In and Check-Out Support",
              body: "Late arrivals, early departures, room assignments and arrival instructions handled before your team starts the day.",
            },
            {
              icon: (
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M15 17H5a2 2 0 01-2-2V6a2 2 0 012-2h3l2-2 2 2h3a2 2 0 012 2v9a2 2 0 01-2 2z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M9 11l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              ),
              label: "Guest Request and Maintenance Escalation",
              body: "Urgent issues are escalated to your duty manager using your preferred communication method. Escalations are logged for follow-up.",
            },
            {
              icon: (
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9 17v-2m3 2v-4m3 4v-6M5 17v-2M3 7h14M3 11h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              ),
              label: "Hotel Operational Reporting",
              body: "Every shift ends with a full log of calls handled, messages taken, open items and escalations, delivered to your team.",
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

      {/* HOSPITALITY TEAM */}
      <Section surface id="our-team">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">The Team</p>
            <h2 className="mt-3 text-3xl font-medium leading-tight tracking-tight text-ink md:text-4xl">
              Live Hotel Call Center for Independent Hotels
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ink-soft">
              Our remote front desk agents complete hospitality-specific training before supporting your property. They learn your room types, approved rates, reservation procedures, guest communication standards and escalation contacts using a property-specific runbook.
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Our virtual front desk service is designed for independent hotels, boutique hotels, small hotels, motels, inns, bed and breakfasts, and serviced apartments that need reliable guest support without maintaining a fully staffed reception desk around the clock.
            </p>
            <Link href="/resources/hotel-answering-service-vs-call-center" className="mt-5 inline-block text-sm text-gold-dark underline underline-offset-2 hover:text-gold">
              Hotel answering service vs. traditional call center →
            </Link>
          </div>
          <div className="flex flex-col gap-4">
            {[
              { stat: "24/7", label: "Coverage available every day of the year" },
              { stat: "< 3 rings", label: "Average answer time during covered hours" },
              { stat: "100%", label: "Calls logged with outcome and next action" },
              { stat: "Your name", label: "Every call answered as your hotel" },
            ].map((item) => (
              <div key={item.stat} className="flex items-center gap-5 rounded-lg border border-line bg-paper px-6 py-5">
                <p className="w-28 shrink-0 text-2xl font-medium text-gold-dark">{item.stat}</p>
                <p className="text-sm text-ink-soft">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* COVERAGE OPTIONS */}
      <Section id="coverage-options">
        <SectionHeading
          eyebrow="How We Cover Your Hotel"
          title="Hotel Answering Service Coverage Options"
          description="Choose after-hours, front desk overflow or full 24/7 coverage. Keep your existing hotel telephone number and route calls to our team during your agreed coverage hours."
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {[
            {
              tag: null,
              label: "After-Hours Hotel Answering Service",
              hours: "Evening & overnight",
              body: "Calls forward to Guest Squad outside your front-desk hours. Your daytime team handles everything as normal. We take over when they leave.",
              href: "/services/after-hours-support",
              linkLabel: "Learn about after-hours coverage",
            },
            {
              tag: null,
              label: "Hotel Front Desk Overflow Support",
              hours: "During busy periods",
              body: "Your desk answers first. When lines are busy or your team is with a guest, incoming calls route to us automatically during your agreed coverage hours.",
              href: null,
              linkLabel: null,
            },
            {
              tag: null,
              label: "24/7 Hotel Answering Service",
              hours: "Round the clock",
              body: "Complete coverage across all hours, weekends and public holidays. Ideal for staffless hotels or properties without on-site reception.",
              href: null,
              linkLabel: null,
            },
          ].map((opt) => (
            <div key={opt.label} className="relative rounded-lg border border-line bg-paper px-5 py-5">
              {opt.tag && (
                <span className="mb-3 inline-block rounded-full bg-gold-dark/10 px-2.5 py-0.5 text-xs font-medium text-gold-dark">
                  {opt.tag}
                </span>
              )}
              <p className="text-xs font-medium uppercase tracking-widest text-ink-muted">{opt.hours}</p>
              <h3 className="mt-1 text-sm font-semibold text-ink">{opt.label}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{opt.body}</p>
              {opt.href && (
                <Link href={opt.href} className="mt-3 inline-block text-xs text-gold-dark underline underline-offset-2 hover:text-gold">
                  {opt.linkLabel} →
                </Link>
              )}
            </div>
          ))}
        </div>
        <p className="mt-5 text-sm text-ink-soft">
          Running several hotels?{" "}
          <Link href="/services/central-reservations" className="text-gold-dark underline underline-offset-2 hover:text-gold">Central reservation services for hotel groups</Link>.{" "}
          Managing rentals?{" "}
          <Link href="/services/vacation-rental-answering-service" className="text-gold-dark underline underline-offset-2 hover:text-gold">Vacation rental answering service</Link>.
        </p>
      </Section>

      {/* MID-PAGE CTA */}
      <section className="border-y border-line bg-ink">
        <div className="container py-12 md:py-14">
          <div className="flex flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Find the Right Coverage</p>
              <p className="mt-2 text-xl font-medium text-paper md:text-2xl">After-hours, overflow or 24/7.</p>
              <p className="mt-1.5 text-sm leading-relaxed text-paper/65">Get a plan built around your property. Scoped, priced and confirmed in writing.</p>
            </div>
            <div className="flex shrink-0">
              <CoverageReviewButton variant="gold" size="default" ctaLocation="hotel_mid_cta">
                Get a Coverage Quote
              </CoverageReviewButton>
            </div>
          </div>
        </div>
      </section>

      {/* WHY GUEST SQUAD */}
      <Section surface id="why-guest-squad">
        <SectionHeading
          eyebrow="Why Guest Squad"
          title="Why Hotels Choose Guest Squad"
          description="Most answering services are built for offices, medical practices or general businesses. Guest Squad is built specifically for hospitality. The systems, the workflows and the expectations are different."
        />
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-soft">
          Comparing providers? Read our guide on{" "}
          <Link href="/resources/how-to-choose-hotel-answering-service" className="text-gold-dark underline underline-offset-4 hover:text-gold">
            how to choose a hotel answering service
          </Link>{" "}
          to understand what matters before outsourcing your front desk calls.
        </p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              label: "Built Specifically for Hospitality",
              body: "Our operating procedures are designed around hotel reservation workflows, property management systems, guest communication and front desk operations rather than generic office answering.",
            },
            {
              label: "Your Rules, Your Service Standards",
              body: "You define the greetings, guest communication standards, policies, permissions and escalation procedures. Our team follows your approved requirements and coordinates local action with your designated contacts.",
            },
            {
              label: "Flexible coverage without additional staffing",
              body: "Extend your reception hours without recruiting, training and scheduling additional front desk employees for every shift. Adjust your monthly coverage as your operational needs change.",
            },
            {
              label: "Human agents, not AI",
              body: "Every call is answered by a real person. No voice bots, no automated menus. Just a trained hospitality agent who can handle nuance.",
              href: "/resources/hotel-answering-service-vs-ai-voice",
            },
            {
              label: "Month-to-Month Terms",
              body: "Flexible monthly agreements with 30 days' notice and no long-term contract.",
            },
          ].map((item) => (
            <div key={item.label} className="flex gap-4 rounded-xl border border-line bg-paper px-6 py-5 shadow-sm" >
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

      {/* PRICING */}
      <Section id="price">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
          <div className="rounded-lg border border-line bg-paper p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Pricing</p>
            <h2 className="mt-3 text-2xl font-medium text-ink">Hotel Answering Service Pricing</h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              Get professional hotel front desk coverage without the overhead of expanding your in-house reception team. Monthly pricing is based on your coverage hours, call volumes, guest communication channels and operational requirements.{" "}
              <Link href="/resources/hotel-answering-service-cost" className="text-gold-dark underline underline-offset-2 hover:text-gold">
                Hotel answering service costs →
              </Link>
            </p>
            <div className="mt-5 border-t border-line pt-5">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">What&apos;s included</p>
              <ul className="flex flex-col gap-2">
                {[
                  "Live phone answering during agreed coverage hours",
                  "Reservation inquiries",
                  "Late-arrival and access assistance",
                  "Guest-request routing",
                  "After-hours or overflow coverage",
                  "Guest messaging and OTA inbox support",
                  "Escalation, call logging and handover notes",
                  "Activity summary",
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
              <CoverageReviewButton variant="gold" ctaLocation="hotel_price_cta" className="w-full justify-center">
                Get a Coverage Quote
              </CoverageReviewButton>
              <p className="text-xs text-ink-muted">✓ Agreed scope · ✓ No automatic continuation · ✓ Flexible coverage</p>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div className="rounded-lg border border-line bg-surface p-7">
              <p className="text-sm font-semibold text-ink mb-3">What shapes your pricing:</p>
              <ul className="flex flex-col gap-2.5">
                {[
                  "Coverage hours — after-hours, overflow or 24/7",
                  "Number of properties and call volume",
                  "Workload allowance and channels covered",
                  "Booking actions required in your PMS",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-ink-soft">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink-muted/50" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-lg border border-line bg-paper p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark mb-4">Getting Started</p>
              <div className="flex flex-col divide-y divide-line">
                {[
                  { step: "01", title: "Coverage review", note: "Tell us your hours, call types and what you need agents to handle. We scope the coverage, agree a fee and confirm everything in writing." },
                  { step: "02", title: "Property brief & system access", note: "We document your rooms, rates, policies, tone and escalation contacts. PMS permissions are set and agreed before go-live." },
                  { step: "03", title: "Call forwarding, testing and go-live", note: "We configure and test call routing with your existing telephone provider, confirm your hotel's greeting and escalation procedures, and activate your agreed coverage. Your team receives regular activity reports." },
                ].map((s) => (
                  <div key={s.step} className="flex items-start gap-4 py-3 first:pt-0 last:pb-0">
                    <p className="text-xs font-medium text-ink-muted w-5 shrink-0 mt-0.5">{s.step}</p>
                    <div>
                      <p className="text-sm font-semibold text-ink">{s.title}</p>
                      <p className="text-xs text-ink-soft mt-0.5">{s.note}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* CASE EXAMPLE - REMOVED */}
      {false && <Section surface>
        <div className="mx-auto max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark mb-4">In Practice</p>
          <h2 className="text-lg font-medium text-ink">How Guest Squad Supports Contactless Properties and Independent Hotels</h2>
          <div className="mt-6 flex flex-col gap-5">
            {[
              {
                label: "The property",
                body: "A contactless property and independent hotel operator based in the United States.",
              },
              {
                label: "The coverage gap",
                body: "With no on-site reception after hours, guest calls, access questions and OTA messages had no live coverage. Guests were reaching voicemail or waiting until the following morning for a reply.",
              },
              {
                label: "What Guest Squad handles",
                body: "Live guest calls, Booking.com and direct message replies, check-in coordination and late-arrival support across the agreed properties. Maintenance issues and anything requiring a physical response are escalated to the operator's on-call contact.",
              },
              {
                label: "How it works",
                body: "Guest Squad was briefed on access procedures, house rules and escalation contacts for each property before going live. Agents answer in the property's name and follow the agreed instructions.",
              },
              {
                label: "Reporting",
                body: "Each shift ends with a handover covering calls taken, messages handled and anything open for the operator to follow up.",
              },
              {
                label: "The result",
                body: "Guests reach a live person on calls during agreed coverage hours. Late check-in and access issues that previously went to voicemail are now handled before the guest reaches the door. Access code troubleshooting is handled on the call, without the guest waiting for a callback.",
              },
            ].map((item) => (
              <div key={item.label} className="border-t border-line pt-5">
                <p className="text-xs font-semibold uppercase tracking-[0.1em] text-ink-muted mb-1">{item.label}</p>
                <p className="text-sm leading-relaxed text-ink-soft">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>}



      {/* FINAL CTA */}
      <CtaSection
        title="Get 24/7 Live Coverage for Your Hotel"
        description="Get a Coverage Quote and we'll confirm your scope and price in writing."
      />
    </>
  );
}
