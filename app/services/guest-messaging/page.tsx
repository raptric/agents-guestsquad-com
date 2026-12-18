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

const PATH = "/services/guest-messaging";

export const metadata: Metadata = buildMetadata({
  title: "Hotel Guest Messaging Service | Guest Squad",
  description:
    "Outsource guest messaging to hospitality-trained human agents. 24/7 SMS, WhatsApp, email and live chat support for hotels and vacation rentals.",
  path: PATH,
  ogImage: `${SITE.url}/brand-assets/guest-messaging-og.jpg`,
  ogImageAlt: "Guest Squad hotel guest messaging service — human-managed SMS, WhatsApp, email and live chat.",
});

export default function GuestMessagingPage() {
  return (
    <>
      <ServicePageViewTracker serviceName="guest-messaging" />
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            "@id": `${SITE.url}${PATH}#service`,
            "name": "Managed Guest Messaging Service",
            "serviceType": "Hospitality Guest Messaging Service",
            "category": "Hospitality guest communication",
            "description": "Guest Squad provides human-managed direct guest messaging across approved SMS, WhatsApp, email and live chat channels for hotels, hotel groups, serviced apartments and vacation rental operators. Hospitality-trained agents handle pre-arrival, in-stay and post-stay guest communication within property-approved procedures, escalation rules and reporting arrangements.",
            "url": `${SITE.url}${PATH}`,
            "provider": { "@id": `${SITE.url}/#organization` },
            "brand": { "@id": `${SITE.url}/#organization` },
            "areaServed": "Worldwide",
            "audience": [
              { "@type": "BusinessAudience", "audienceType": "Independent Hotel" },
              { "@type": "BusinessAudience", "audienceType": "Hotel Group" },
              { "@type": "BusinessAudience", "audienceType": "Serviced Apartment Operator" },
              { "@type": "BusinessAudience", "audienceType": "Vacation Rental Operator" },
            ],
            "availableChannel": {
              "@type": "ServiceChannel",
              "name": "Get a Coverage Quote",
              "serviceUrl": `${SITE.url}/contact`,
            },
            "mainEntityOfPage": { "@id": `${SITE.url}${PATH}#webpage` },
          },
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": `${SITE.url}${PATH}#webpage`,
            "url": `${SITE.url}${PATH}`,
            "name": "Hotel Guest Messaging Service | Guest Squad",
            "description": "Outsource guest messaging to hospitality-trained human agents. 24/7 SMS, WhatsApp, email and live chat support for hotels and vacation rentals.",
            "inLanguage": "en",
            "dateModified": "2026-12-14",
            "isPartOf": { "@id": `${SITE.url}/#website` },
            "about": { "@id": `${SITE.url}${PATH}#service` },
            "mainEntity": { "@id": `${SITE.url}${PATH}#service` },
            "breadcrumb": { "@id": `${SITE.url}${PATH}#breadcrumb` },
            "primaryImageOfPage": {
              "@type": "ImageObject",
              "@id": `${SITE.url}${PATH}#primaryimage`,
              "url": `${SITE.url}/brand-assets/guest-messaging-og.jpg`,
              "width": 1200,
              "height": 630,
            },
          },
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: "Guest Messaging", path: PATH },
          ]),
        ]}
      />

      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "Guest Messaging", path: PATH },
        ]}
      />

      {/* HERO */}
      <section className="border-b border-line bg-paper">
        <div className="container grid items-center gap-10 py-16 md:grid-cols-2 md:py-20">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              Live Human Agents · Managed Guest Communication
            </p>
            <h1 className="text-4xl font-medium leading-[1.08] tracking-tight text-ink md:text-5xl">
              24/7 Guest Messaging Service for Hotels and Vacation Rentals
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-ink-soft">
              Guest Squad provides managed guest messaging services through hospitality-trained human agents who answer guest texts, WhatsApp messages, emails and live chat within your existing systems and property-approved procedures.
            </p>
            <p className="mt-3 max-w-lg text-base leading-relaxed text-ink-soft">
              Keep guest conversations covered before arrival, throughout the stay and after departure without requiring your on-site team to monitor every communication channel.
            </p>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2">
              {[
                "24/7, after-hours and overflow messaging coverage",
                "Pre-arrival, in-stay and post-stay communication",
                "Guest requests, local coordination and escalation",
                "Documented conversations and shift handovers",
              ].map((point) => (
                <li key={point} className="flex items-start gap-2 text-sm text-ink-soft">
                  <span className="mt-0.5 shrink-0 font-semibold text-gold-dark">✓</span>
                  {point}
                </li>
              ))}
            </ul>
            <div className="mt-7">
              <CoverageReviewButton variant="gold" size="lg" ctaLocation="guest_messaging_hero">
                Get a Coverage Quote
              </CoverageReviewButton>
            </div>
            <p className="mt-4 text-xs text-ink-muted">
              Flexible coverage. Property-specific procedures. Written proposal before onboarding.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-line">
            <Image
              src="/images/guest-messaging-hero.webp"
              alt="Hotel receptionist assisting a guest at check-in."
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
              { icon: "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z", label: "Your Brand and Channels", note: "Agents respond using your approved communication guidelines" },
              { icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2", label: "Your Property Procedures", note: "Responses based on property-specific information and policies" },
              { icon: "M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9", label: "Defined Escalation Paths", note: "Requests outside agreed permissions go to designated contacts" },
              { icon: "M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z", label: "Operational Accountability", note: "Messages, actions and escalations are documented" },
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

      {/* SUPPORTED SYSTEMS — exact same standalone component as homepage */}
      <PlatformLogos />

      {/* COMMERCIAL BENEFITS */}
      <Section>
        <SectionHeading
          eyebrow="Why Properties Choose Us"
          title="Keep Every Guest Conversation Covered"
          description="Hotel guest communication does not stop when reception becomes busy or closes for the night. Guests continue to send arrival questions, requests and messages across multiple channels. Guest Squad provides the people who manage these conversations so your existing team can concentrate on on-site hospitality operations."
        />
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: "M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4",
              heading: "Reduce Front Desk Messaging Workload",
              body: "Our agents handle routine written guest inquiries and requests within your approved procedures, reducing the number of conversations your reception team needs to monitor.",
            },
            {
              icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
              heading: "Extend Guest Communication Coverage",
              body: "Provide messaging coverage overnight, on weekends, during holidays or around the clock, depending on your property's needs.",
            },
            {
              icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
              heading: "Maintain Consistent Guest Communication",
              body: "Agents work from your property's information, service guidelines and escalation procedures so guests receive relevant answers across agreed channels.",
            },
            {
              icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4",
              heading: "Support Multiple Properties",
              body: "Manage guest communication across multiple properties while preserving property-specific policies, contacts and operating procedures.",
            },
          ].map((card) => (
            <div key={card.heading} className="rounded-lg border border-line bg-paper p-6">
              <span className="text-gold-dark">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d={card.icon} />
                </svg>
              </span>
              <h3 className="mt-3 text-sm font-semibold text-ink">{card.heading}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{card.body}</p>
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

      {/* COMMUNICATION CHANNELS */}
      <Section surface id="we-answer">
        <SectionHeading
          eyebrow="Channels We Manage"
          title="Hotel SMS, WhatsApp, Email and Live Chat Support"
          description="Guest messaging covers direct written communication channels used by hotels, serviced apartments and vacation rentals. We manage the channels included in your agreed coverage plan."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              label: "Hotel SMS and Text Messaging",
              body: "Agents respond to guest texts about arrival times, parking, property access, housekeeping, amenities and other routine requests using approved property information.",
            },
            {
              label: "WhatsApp Guest Support",
              body: "Our team handles guest WhatsApp conversations through authorized business messaging arrangements, including arrival assistance, in-stay requests and issue escalation.",
            },
            {
              label: "Guest Email Management",
              body: "Agents answer property inquiries, arrival questions, guest requests and post-stay follow-up emails within agreed service permissions.",
            },
            {
              label: "Live Chat and Direct Messaging",
              body: "Where supported by your existing systems, our agents manage live chat and other direct written guest communication channels in real time.",
            },
          ].map((card) => (
            <div key={card.label} className="rounded-lg border border-line bg-paper p-6">
              <h3 className="text-sm font-semibold text-ink">{card.label}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{card.body}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm leading-relaxed text-ink-soft">
          Guest Messaging covers direct written communication. Messages within Booking.com, Expedia, Airbnb and similar booking platforms are managed through our{" "}
          <Link href="/services/ota-inbox-management" className="text-gold-dark underline underline-offset-2 hover:text-gold">
            OTA Inbox Management
          </Link>{" "}
          service, which can operate alongside Guest Messaging within the same coverage arrangement.
        </p>
      </Section>

      {/* SERVICE CAPABILITIES */}
      <Section id="scope">
        <SectionHeading
          eyebrow="What We Handle"
          title="What Our Guest Messaging Service Handles"
          description="Our hospitality-trained agents provide practical guest assistance using your property's operating procedures, reservation information and approved permissions."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              label: "Arrival and Check-In Assistance",
              body: "Check-in times, parking, directions, arrival procedures and authorized access assistance.",
            },
            {
              label: "Guest Questions and Property Information",
              body: "Amenities, house rules, local information, property facilities and frequently requested guest information.",
            },
            {
              label: "Housekeeping and Guest Requests",
              body: "Log and coordinate requests for towels, cleaning, additional supplies and other approved guest services.",
            },
            {
              label: "Maintenance and Issue Coordination",
              body: "Respond to reported property issues, record relevant details and escalate requests requiring local intervention.",
            },
            {
              label: "Reservation-Related Communication",
              body: "Handle routine booking-related inquiries and guest requests within agreed permissions.",
              href: "/services/reservation-support",
              linkLabel: "Reservation support for comprehensive operations",
            },
            {
              label: "Post-Stay Guest Support",
              body: "Respond to routine billing inquiries where authorized, lost property reports, guest feedback and other post-departure communication.",
            },
          ].map((cap) => (
            <div key={cap.label} className="rounded-lg border border-line bg-paper p-6">
              <h3 className="text-sm font-semibold text-ink">{cap.label}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{cap.body}</p>
              {"href" in cap && cap.href && (
                <Link href={cap.href} className="mt-3 inline-block text-xs text-gold-dark underline underline-offset-2 hover:text-gold">
                  {cap.linkLabel} →
                </Link>
              )}
            </div>
          ))}
        </div>
      </Section>

      {/* GUEST JOURNEY */}
      <Section surface id="journey">
        <SectionHeading
          eyebrow="Guest Journey"
          title="Guest Messaging Across the Entire Stay"
          description="Our agents cover guest communication from before arrival through to post-departure, within your property's agreed procedures and permissions."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {[
            {
              label: "Pre-Arrival Guest Messaging",
              body: "Guest Squad agents assist with arrival instructions, parking, directions, check-in procedures and early arrival requests. Special requests are documented in the property's approved systems where access permits.",
              items: ["Check-in arrangements", "Arrival times and parking", "Special requests", "Authorized property access information"],
            },
            {
              label: "In-Stay Guest Messaging",
              body: "Agents respond to questions and routine requests throughout the stay. Issues requiring housekeeping, maintenance or on-site action are coordinated through the property's designated contacts.",
              items: ["Amenities and property information", "Housekeeping requests", "Maintenance coordination", "Late checkout within approved policy"],
            },
            {
              label: "Post-Stay Guest Messaging",
              body: "After departure, agents assist with routine billing questions where authorized, lost property reports and guest feedback. Financial disputes and requests outside agreed permissions are escalated.",
              items: ["Billing inquiries", "Lost property", "Guest feedback", "Outstanding issue follow-up"],
            },
          ].map((phase) => (
            <div key={phase.label} className="rounded-xl border border-line bg-paper p-6">
              <h3 className="text-sm font-semibold text-ink">{phase.label}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{phase.body}</p>
              <ul className="mt-4 flex flex-col gap-1.5">
                {phase.items.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-ink-soft">
                    <span className="font-semibold text-gold-dark">·</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* ESCALATION FRAMEWORK */}
      <Section id="we-escalate">
        <SectionHeading
          eyebrow="Escalation Framework"
          title="Guest Request Handling and Escalation"
          description="Our agents resolve routine guest inquiries remotely and coordinate requests requiring physical intervention with your designated local team."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-6">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M3 8l3.5 3.5L13 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </span>
              <h3 className="text-sm font-semibold text-emerald-900">Handled Remotely</h3>
            </div>
            <p className="mt-3 text-sm text-emerald-800">Routine questions, approved guest requests, property information and authorized arrival assistance.</p>
          </div>
          <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-6">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-amber-100 text-amber-700">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M8 2v4m0 4h.01M14 8A6 6 0 112 8a6 6 0 0112 0z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
              </span>
              <h3 className="text-sm font-semibold text-amber-900">Logged for Follow-Up</h3>
            </div>
            <p className="mt-3 text-sm text-amber-800">Non-urgent maintenance requests, lost property reports and unresolved administrative inquiries requiring further action.</p>
          </div>
          <div className="rounded-xl border border-red-200 bg-red-50/60 p-6">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-red-100 text-red-700">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M8 3v5m0 2.5v.5M14 8A6 6 0 112 8a6 6 0 0112 0z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
              </span>
              <h3 className="text-sm font-semibold text-red-900">Escalated to Your Team</h3>
            </div>
            <p className="mt-3 text-sm text-red-800">Urgent maintenance problems, safety concerns, compensation requests and matters outside agent permissions.</p>
          </div>
        </div>

        {/* FIX #6: escalation fallback when primary contact unavailable */}
        <div className="mt-6 rounded-lg border border-line bg-paper p-5">
          <p className="text-sm leading-relaxed text-ink-soft">
            <span className="font-semibold text-ink">When your primary contact is unavailable:</span> each property brief includes a secondary escalation contact and instructions for how agents should proceed if neither contact can be reached. Unresolved urgent requests are logged with full details and flagged clearly in the shift handover so your team can act on them immediately.
          </p>
        </div>

        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-soft">
          Property teams remain responsible for physical intervention, emergency response and decisions outside the agreed service scope. Sensitive access information is only shared according to property-approved identity verification and authorization procedures. For overnight guest requests, see our{" "}
          <Link href="/services/after-hours-support" className="text-gold-dark underline underline-offset-2 hover:text-gold">
            after-hours support service
          </Link>.
        </p>

        {/* Illustrative example — FIX #5: labelled as example */}
        <div className="mt-10 rounded-xl border border-line bg-paper p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">Example: overnight maintenance request</p>
          <div className="mt-6 flex flex-col gap-0 sm:flex-row sm:items-start sm:gap-0">
            {[
              { icon: "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z", label: "Guest reports", note: "Air-con issue via WhatsApp" },
              { icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2", label: "Agent reviews", note: "Property procedures checked" },
              { icon: "M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9", label: "Escalated", note: "Designated contact notified" },
              { icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z", label: "Guest updated", note: "Status communicated" },
              { icon: "M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z", label: "Logged", note: "Documented for handover" },
            ].map((step, i, arr) => (
              <div key={step.label} className="flex flex-1 flex-col items-center sm:flex-row">
                <div className="flex flex-col items-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-gold-dark/30 bg-gold-dark/5 text-gold-dark">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d={step.icon} />
                    </svg>
                  </div>
                  <p className="mt-2 text-center text-xs font-semibold text-ink">{step.label}</p>
                  <p className="mt-0.5 text-center text-xs text-ink-muted">{step.note}</p>
                </div>
                {i < arr.length - 1 && (
                  <div className="mx-2 my-2 flex items-center sm:my-0">
                    <svg className="hidden rotate-0 text-line sm:block" width="24" height="16" viewBox="0 0 24 16" fill="none">
                      <path d="M0 8h20M16 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    <svg className="block text-line sm:hidden" width="16" height="24" viewBox="0 0 16 24" fill="none">
                      <path d="M8 0v20M4 16l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* OPERATIONAL REPORTING */}
      <Section surface id="handover">
        <SectionHeading
          eyebrow="Reporting"
          title="Guest Conversations Logged and Handed Over"
          description="At the end of the agreed coverage period, the guest messages handled, actions taken and outstanding escalations are summarized according to the property's reporting arrangement. Your team can review outstanding requests and continue conversations without having to reconstruct the previous shift's activity."
        />
        <div className="mt-8 overflow-x-auto rounded-lg border border-line bg-paper">
          <p className="border-b border-line px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">Sample guest message log</p>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-line text-left">
                <th className="px-5 py-3 font-semibold text-ink">Channel</th>
                <th className="px-5 py-3 font-semibold text-ink">Guest request</th>
                <th className="px-5 py-3 font-semibold text-ink">Status</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["SMS", "Early check-in request", "Confirmed within policy"],
                ["WhatsApp", "Parking instructions", "Instructions provided"],
                ["Email", "Air conditioning issue", "Escalated to property"],
                ["SMS", "Late checkout request", "Confirmed within policy"],
                ["WhatsApp", "Lost property inquiry", "Logged for follow-up"],
              ].map(([channel, request, status], i) => (
                <tr key={i} className="border-b border-line last:border-0">
                  <td className="px-5 py-3 text-ink-soft">{channel}</td>
                  <td className="px-5 py-3 text-ink-soft">{request}</td>
                  <td className="px-5 py-3 text-ink-soft">{status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* FIX #7: quality assurance */}
        <div className="mt-6 rounded-lg border border-line bg-paper p-5">
          <p className="text-sm leading-relaxed text-ink-soft">
            <span className="font-semibold text-ink">Messaging quality:</span> guest conversations are reviewed against the property&apos;s agreed response standards and escalation procedures. Where a response does not meet the standard, it is flagged internally and used to update the property brief. Quality review procedures and reporting frequency are agreed during onboarding.
          </p>
        </div>
      </Section>

      {/* HOW IT WORKS — FIX #3: H3 on step titles */}
      <Section id="how-it-works">
        <SectionHeading
          eyebrow="How It Works"
          title="How Our Managed Guest Messaging Service Works"
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { step: "01", title: "Agree Your Coverage", note: "Confirm property types, messaging channels, expected workload, coverage hours and permitted responsibilities." },
            { step: "02", title: "Build Your Property Brief", note: "Document property information, check-in procedures, guest policies, approved responses, escalation contacts and communication guidelines." },
            { step: "03", title: "Configure Access and Launch", note: "Arrange authorized access to the agreed systems, review workflows and confirm readiness before coverage starts." },
            { step: "04", title: "Manage Conversations and Handover", note: "Agents handle guest messages within approved procedures, coordinate escalations and document activity according to agreed reporting requirements." },
          ].map((s) => (
            <div key={s.step} className="flex items-start gap-4 rounded-lg border border-line bg-paper p-5">
              <span className="shrink-0 text-2xl font-medium text-gold-dark/40">{s.step}</span>
              <div>
                <h3 className="text-sm font-semibold text-ink">{s.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">{s.note}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm leading-relaxed text-ink-soft">
          Before onboarding, we recommend completing a{" "}
          <Link href="/resources/hotel-guest-messaging-sop-template" className="text-gold-dark underline underline-offset-2 hover:text-gold">
            guest messaging SOP template
          </Link>{" "}
          to document your property&apos;s approved responses and procedures.
        </p>
      </Section>

      {/* PROPERTY TYPES */}
      <Section surface id="by-property-type">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Who We Support</p>
            <h2 className="mt-3 text-3xl font-medium leading-tight tracking-tight text-ink md:text-4xl">
              Guest Messaging for Every Property Type
            </h2>
            <div className="mt-6 flex flex-col gap-6">
              {[
                {
                  label: "Independent Hotels and Boutique Properties",
                  body: "Managed guest messaging supports reception teams with routine written guest inquiries, arrival assistance and in-stay requests.",
                  href: "/services/hotel-answering-service",
                  linkLabel: "Hotel answering service",
                },
                {
                  label: "Hotel Groups and Multi-Property Operators",
                  body: "Centralize agreed communication workloads while maintaining separate property procedures and escalation contacts.",
                  href: "/services/central-reservations",
                  linkLabel: "Central reservations for multi-property operators",
                },
                {
                  label: "Serviced Apartments and Extended-Stay Properties",
                  body: "Extended-stay guest messaging can include housekeeping schedules, maintenance reports, parcel inquiries, access changes and routine resident-style requests within agreed property procedures.",
                },
                {
                  label: "Vacation Rentals",
                  body: "Support direct guest communication about arrival instructions, house rules, property access and local coordination.",
                  href: "/services/vacation-rental-answering-service",
                  linkLabel: "Vacation rental answering service",
                  href2: "/services/airbnb-guest-support",
                  linkLabel2: "Airbnb guest support",
                },
              ].map((pt) => (
                <div key={pt.label}>
                  <h3 className="text-sm font-semibold text-ink">{pt.label}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{pt.body}</p>
                  {"href" in pt && pt.href && (
                    <div className="mt-2 flex flex-wrap gap-3">
                      <Link href={pt.href} className="text-xs text-gold-dark underline underline-offset-2 hover:text-gold">
                        {pt.linkLabel} →
                      </Link>
                      {"href2" in pt && pt.href2 && (
                        <Link href={pt.href2} className="text-xs text-gold-dark underline underline-offset-2 hover:text-gold">
                          {pt.linkLabel2} →
                        </Link>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-line">
            <Image
              src="/images/guest-messaging-property-types.webp"
              alt="Modern serviced apartment living area with warm natural light."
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
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Extend Your Guest Communication Coverage</p>
              <p className="mt-2 text-xl font-medium text-paper md:text-2xl">Keep guest messages covered, even when your team is busy.</p>
              <p className="mt-1.5 text-sm leading-relaxed text-paper/65">Tell us which channels you need managed and when your property needs additional coverage.</p>
            </div>
            <div className="shrink-0">
              <CoverageReviewButton variant="gold" size="default" ctaLocation="guest_messaging_mid_cta">
                Get a Coverage Quote
              </CoverageReviewButton>
            </div>
          </div>
        </div>
      </section>

      {/* DIFFERENTIATION — FIX #4: H3 on feature titles */}
      <Section>
        <SectionHeading
          eyebrow="Why Guest Squad"
          title="Why Hospitality Businesses Choose Guest Squad"
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              label: "Hospitality-Trained Human Agents",
              body: "Agents understand hospitality guest journeys, property procedures and operational escalation.",
            },
            {
              label: "Managed Service, Not Another Messaging Platform",
              body: "Guest messaging software helps organize and automate conversations. Guest Squad provides the human operational team responsible for managing the agreed guest communication workload.",
            },
            {
              label: "Your Property, Your Procedures",
              body: "Agents work within your approved policies, permissions and communication guidelines.",
            },
            {
              label: "Flexible Coverage",
              body: "Choose agreed coverage arrangements based on your operating hours, guest demand and existing staffing.",
            },
            {
              label: "Human Support Alongside AI",
              body: "Where the customer's existing setup supports it, human agents can assist with conversations requiring judgement or operational intervention.",
              href: "/services/ai-human-escalation",
              linkLabel: "AI human escalation service",
            },
            {
              label: "Operational Accountability",
              body: "Documented activity, escalation notes and handovers help maintain continuity between remote agents and local property teams.",
            },
          ].map((item) => (
            <div key={item.label} className="flex gap-4 rounded-xl border border-line bg-paper px-6 py-5 shadow-sm">
              <div className="mt-0.5 shrink-0">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gold-dark/10 text-gold-dark">
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                    <path d="M3 8l3.5 3.5L13 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-ink">{item.label}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{item.body}</p>
                {"href" in item && item.href && (
                  <Link href={item.href} className="mt-2 inline-block text-xs text-gold-dark underline underline-offset-2 hover:text-gold">
                    {item.linkLabel} →
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* PRICING */}
      <Section surface id="pricing">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
          <div className="rounded-lg border border-line bg-paper p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Pricing</p>
            <h2 className="mt-3 text-2xl font-medium text-ink">Guest Messaging Service Pricing</h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              Guest Squad provides guest messaging coverage based on your communication channels, property requirements, message volume and coverage hours. Pricing and service responsibilities are confirmed in a written proposal before onboarding.
            </p>
            <div className="mt-5 border-t border-line pt-5">
              <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">What&apos;s Included</h3>
              <ul className="flex flex-col gap-2">
                {[
                  "Agreed direct messaging channels",
                  "Hospitality-trained human agents",
                  "Property-specific response procedures",
                  "Guest request handling",
                  "Escalation notes and activity summaries",
                  "Agreed coverage hours",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-ink-soft">
                    <span className="font-semibold text-gold-dark">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-6">
              <CoverageReviewButton variant="gold" size="default" ctaLocation="guest_messaging_pricing">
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
                  "Number and type of properties",
                  "SMS, WhatsApp, email and live chat channels",
                  "Typical message volume",
                  "Coverage hours and response requirements",
                  "Shared or dedicated coverage requirements",
                  "Authorized operational responsibilities",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-ink-soft">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-dark" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div id="guides" className="rounded-lg border border-line bg-paper p-7">
              <h3 className="mb-3 text-sm font-semibold text-ink">Getting Started</h3>
              <p className="text-sm leading-relaxed text-ink-soft">
                Tell us about your properties, current systems and communication workload. We will review the requirements and prepare a coverage proposal.
              </p>
              <div className="mt-4">
                <CoverageReviewButton variant="gold" size="sm" ctaLocation="guest_messaging_getting_started">
                  Get a Coverage Quote
                </CoverageReviewButton>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* RESOURCES */}
      <Section id="guides-resources">
        <SectionHeading
          eyebrow="Resources"
          title="Guest Messaging Guides and Resources"
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {[
            {
              label: "Hotel Guest Messaging SOP Template",
              note: "Document your property's approved responses, escalation contacts and communication procedures before onboarding.",
              href: "/resources/hotel-guest-messaging-sop-template",
            },
            {
              label: "Booking.com Message Support",
              note: "How to manage Booking.com guest messages and OTA inbox operations effectively.",
              href: "/resources/booking-com-message-support",
            },
          ].map((r) => (
            <Link key={r.label} href={r.href} className="group rounded-lg border border-line bg-paper p-5 transition-colors hover:border-gold-dark/40">
              <p className="text-sm font-semibold text-ink group-hover:text-gold-dark">{r.label} →</p>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{r.note}</p>
            </Link>
          ))}
        </div>
      </Section>

      {/* FINAL CTA */}
      <CtaSection
        title="Keep Your Guests Connected"
        description="Give your guests access to hospitality-trained human support across the communication channels they already use. Tell us your property type, message volume and coverage requirements. We will confirm the service scope and pricing in writing."
        primaryCta="Get a Coverage Quote"
        ctaElement={
          <div className="flex flex-col items-center gap-3">
            <CoverageReviewButton variant="gold" size="lg" ctaLocation="guest_messaging_final_cta">
              Get a Coverage Quote
            </CoverageReviewButton>
            <p className="text-xs text-paper/50">Coverage scoped, priced and confirmed in writing.</p>
          </div>
        }
      />
    </>
  );
}
