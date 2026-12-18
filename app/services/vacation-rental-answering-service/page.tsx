import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Section, SectionHeading } from "@/components/site/section";
import { CtaSection } from "@/components/site/cta-section";
import { CoverageReviewButton } from "@/components/site/coverage-review-button";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { JsonLd } from "@/components/site/json-ld";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { ServicePageViewTracker } from "@/components/site/service-page-view-tracker";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { SITE } from "@/lib/site-data";

export const dynamic = "force-dynamic";

const PAGE_TITLE = "Vacation Rental Answering Service | 24/7 Guest Calls";

export const metadata: Metadata = {
  ...buildMetadata({
    title: PAGE_TITLE,
    description:
      "Vacation rental answering service: trained agents cover guest calls, Airbnb and Vrbo messages, late check-ins and lockouts, scoped to your listings.",
    path: "/services/vacation-rental-answering-service",
    ogImage: `${SITE.url}/brand-assets/vacation-rental-answering-service-og.jpg`,
    ogImageAlt: "Guest Squad vacation rental answering service — 24/7 live guest support for short-term rentals.",
  }),
  title: { absolute: PAGE_TITLE },
};

const PATH = "/services/vacation-rental-answering-service";

const FAQS = [
  {
    q: "What is a vacation rental answering service?",
    a: "A vacation rental answering service takes your guests' calls and messages so you are not the one picking up at 11pm. Guest Squad's team works from a brief for each listing: check-in method, house rules, access steps, local contacts and who to call when something breaks. Agents work through the approved troubleshooting steps with the guest. When an issue needs someone on site, they contact your designated person. Booking disputes, refunds and OTA resolutions stay with you.",
  },
  {
    q: "What should I look for in a phone answering service for vacation rentals?",
    a: "Live people answering, not only voicemail or a bot. A written brief for each listing. A clear escalation path with names and wait times. Coverage that matches your guests' time zones. Call logs and handover notes. A price that says which hours and listings it covers.",
  },
  {
    q: "How much does a vacation rental answering service cost?",
    a: "Pricing depends on your listing count, coverage hours, communication volume, operational responsibilities and staffing requirements. Guest Squad provides a written coverage proposal based on your agreed service scope.",
  },
];

const WORKFLOWS = [
  {
    label: "Guest calls or messages on Airbnb, Vrbo or direct",
    trigger: "A guest calls or messages on a supported channel.",
    does: "Responds using the listing's instructions and approved information.",
    boundary: "A booking dispute or refund request comes in. It goes to you with full context.",
  },
  {
    label: "Listing and house-rule questions",
    trigger: "A guest asks about parking, Wi-Fi, pets or check-in time.",
    does: "Answers from the listing brief and confirms check-in instructions.",
    boundary: "A rule exception is requested. It goes to you documented. No exceptions without approval.",
  },
  {
    label: "Self check-in and access assistance",
    trigger: "A lockbox will not open, a keypad code fails or the guest cannot get in.",
    does: "Troubleshoots with the listing's access procedure and approved alternatives.",
    boundary: "It cannot be fixed remotely. Your designated local contact is called and the guest is updated.",
  },
  {
    label: "Cleaner and turnover coordination",
    trigger: "A late checkout, early check-in request or special preparation.",
    does: "Contacts the cleaner or turnover team per the agreed procedure and updates the guest on timing.",
    boundary: "The cleaner does not acknowledge. You are told before the next check-in window.",
  },
  {
    label: "Local maintenance coordination",
    trigger: "A guest reports a broken appliance, plumbing issue or other fault.",
    does: "Logs the issue, contacts your designated maintenance contact and updates the guest.",
    boundary: "There is a safety or habitability concern. You are alerted, and emergency services are called if required.",
  },
  {
    label: "Listing-level issue tracking",
    trigger: "An unresolved item, repeated question or complaint during a stay.",
    does: "Records it against the listing and includes it in the handover notes with status and actions taken.",
    boundary: "The same issue recurs or passes an agreed threshold. You get a summary directly.",
  },
];

export default function VacationRentalAnsweringServicePage() {
  return (
    <>
      <ServicePageViewTracker serviceName="vacation-rental-answering-service" />
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            "@id": `${SITE.url}${PATH}#service`,
            name: "Vacation Rental Answering Service",
            alternateName: [
              "Vacation Rental Call Center",
              "Short-Term Rental Answering Service",
              "STR Guest Support Service",
            ],
            serviceType: "Managed Vacation Rental Guest Support",
            category: "Hospitality Business Process Outsourcing",
            description:
              "Guest Squad provides managed vacation rental answering services and outsourced guest support operations for vacation rental management companies, short-term rental operators and hosts. Hospitality-trained agents handle guest calls, reservation inquiries, OTA messages, access assistance, maintenance coordination and operational handovers using approved property-specific procedures.",
            url: `${SITE.url}${PATH}`,
            provider: { "@id": `${SITE.url}/#organization` },
            areaServed: "Worldwide",
            audience: [
              { "@type": "BusinessAudience", audienceType: "Vacation Rental Management Company" },
              { "@type": "BusinessAudience", audienceType: "Short-Term Rental Operator" },
              { "@type": "Audience", audienceType: "Airbnb Host" },
              { "@type": "Audience", audienceType: "Vrbo Host" },
              { "@type": "Audience", audienceType: "Independent Vacation Rental Host" },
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
              { "@id": `${SITE.url}/resources/hotel-answering-service-vs-ai-voice#article` },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": `${SITE.url}${PATH}#webpage`,
            url: `${SITE.url}${PATH}`,
            name: "Vacation Rental Answering Service | 24/7 Guest Calls",
            description:
              "Vacation rental answering service: trained agents cover guest calls, Airbnb and Vrbo messages, late check-ins and lockouts, scoped to your listings.",
            inLanguage: "en",
            dateModified: "2026-12-14",
            isPartOf: { "@id": `${SITE.url}/#website` },
            about: { "@id": `${SITE.url}${PATH}#service` },
            breadcrumb: { "@id": `${SITE.url}${PATH}#breadcrumb` },
            mainEntity: { "@id": `${SITE.url}${PATH}#service` },
            primaryImageOfPage: {
              "@type": "ImageObject",
              "@id": `${SITE.url}${PATH}#primaryimage`,
              url: `${SITE.url}/brand-assets/vacation-rental-answering-service-og.jpg`,
              width: 1200,
              height: 630,
            },
          },
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: "Vacation Rental Answering Service", path: PATH },
          ]),
        ]}
      />

      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "Vacation Rental Answering Service", path: PATH },
        ]}
      />

      {/* 1. HERO */}
      <section className="border-b border-line bg-paper">
        <div className="container grid items-center gap-10 py-16 md:grid-cols-2 md:py-20">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              Managed Vacation Rental Guest Operations
            </p>
            <h1 className="text-4xl font-medium leading-[1.08] tracking-tight text-ink md:text-5xl">
              Vacation Rental Answering Service: 24/7 Guest Support
            </h1>
            <p className="mt-5 max-w-lg text-base font-medium leading-snug text-ink">
              Guest Squad provides a 24/7 vacation rental answering service and managed vacation rental call center for vacation rental management companies, short-term rental operators and hosts.
            </p>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-ink-soft">
              Our hospitality-trained agents handle guest calls, reservation inquiries, Airbnb and Vrbo messages, access assistance and operational coordination across your listings, using your existing systems and property-specific procedures.
            </p>
            <ul className="mt-4 flex flex-col gap-2">
              {[
                "24/7 live guest calls and messaging",
                "After-hours, overflow and dedicated coverage",
                "Access, maintenance and turnover coordination",
                "Managed guest operations across multiple properties",
              ].map((b) => (
                <li key={b} className="flex items-start gap-2.5 text-sm text-ink-soft">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-dark" />
                  {b}
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <CoverageReviewButton variant="gold" size="lg" ctaLocation="vras_hero">
                Get a Coverage Quote
              </CoverageReviewButton>
            </div>
            <p className="mt-5 text-sm text-ink-muted">Your properties. Your brand. Your dedicated guest team.</p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-line">
            <Image
              src="/vacation-rental-interior.webp"
              alt="Vacation rental interior showing a well-appointed living space managed by a professional short-term rental operator."
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* 2. REASSURANCE STRIP */}
      <div className="border-b border-white/10 bg-ink">
        <div className="container grid grid-cols-2 gap-px md:grid-cols-4">
          {[
            { title: "Hospitality-Trained Agents", body: "Guest support teams trained on your listings, house rules and operating procedures." },
            { title: "Listing-Specific Operations", body: "Property-specific access instructions, guest information and escalation contacts." },
            { title: "Flexible Managed Coverage", body: "24/7, after-hours, overflow and dedicated guest services arrangements." },
            { title: "Operational Accountability", body: "Documented interactions, issue tracking and agreed escalation procedures." },
          ].map((p) => (
            <div key={p.title} className="flex flex-col gap-1.5 px-6 py-7">
              <p className="text-xs font-semibold text-paper flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-gold-dark shrink-0" />
                {p.title}
              </p>
              <p className="text-xs leading-relaxed text-paper/55">{p.body}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 3. SUPPORTED PLATFORMS */}
      <div className="border-b border-line bg-paper">
        <div className="container py-9">
          <div className="grid gap-8 md:grid-cols-[2fr_3fr] md:gap-12 md:items-start">
            <div className="md:pt-0.5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-muted mb-2.5">Channels and platforms we cover</p>
              <h2 className="text-base font-semibold leading-snug text-ink">Supported Vacation Rental Systems and Channels</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                Our guest support teams work within compatible vacation rental management systems, booking platforms and communication channels without requiring you to replace your existing technology.
              </p>
              <p className="mt-3 text-xs text-ink-muted">System compatibility, access permissions and supported workflows are confirmed during onboarding.</p>
            </div>
            <div className="flex flex-col gap-4">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-muted mb-2.5">Property management systems</p>
                <div className="flex flex-wrap gap-2">
                  {[
                    { name: "Guesty", ico: "/images/platforms/guesty.ico" },
                    { name: "Hostaway", ico: "/images/platforms/hostaway.ico" },
                    { name: "OwnerRez", ico: "/images/platforms/ownerrez.ico" },
                    { name: "iGMS", ico: "/images/platforms/igms.ico" },
                    { name: "Hospitable", ico: null },
                    { name: "Lodgify", ico: null },
                    { name: "Hostfully", ico: null },
                  ].map((p) => (
                    <span key={p.name} className="flex items-center gap-1.5 rounded border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink-soft opacity-80">
                      {p.ico && <img src={p.ico} alt="" aria-hidden="true" className="h-3.5 w-3.5 object-contain" />}
                      {p.name}
                    </span>
                  ))}
                </div>
              </div>
              <div className="border-t border-line/40" />
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-muted mb-2.5">OTA platforms</p>
                <div className="flex flex-wrap gap-2">
                  {[
                    { name: "Airbnb", ico: "/images/platforms/airbnb.png" },
                    { name: "Vrbo", ico: "/images/platforms/vrbo.ico" },
                    { name: "Booking.com", ico: "/images/platforms/booking-com.svg" },
                    { name: "Expedia", ico: "/images/platforms/expedia.ico" },
                  ].map((p) => (
                    <span key={p.name} className="flex items-center gap-1.5 rounded border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink-soft opacity-80">
                      {p.ico && <img src={p.ico} alt="" aria-hidden="true" className="h-3.5 w-3.5 object-contain" />}
                      {p.name}
                    </span>
                  ))}
                </div>
              </div>
              <div className="border-t border-line/40" />
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-muted mb-2.5">Operational coordination</p>
                <div className="flex flex-wrap gap-2">
                  <span className="flex items-center gap-1.5 rounded border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink-soft opacity-80">Turno</span>
                  <span className="flex items-center gap-1.5 rounded border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink-soft opacity-80">
                    <img src="/images/platforms/breezeway.png" alt="" aria-hidden="true" className="h-3.5 w-3.5 object-contain" />
                    Breezeway
                  </span>
                </div>
              </div>
              <div className="border-t border-line/40" />
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-muted mb-2.5">Guest communication channels</p>
                <div className="flex flex-wrap gap-x-5 gap-y-2">
                  {["Phone", "SMS", "Email", "WhatsApp", "Live chat"].map((ch) => (
                    <span key={ch} className="text-sm text-ink-soft opacity-60">{ch}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4. CAPABILITIES */}
      <Section id="capabilities">
        <SectionHeading
          eyebrow="What We Handle"
          title="Guest calls, OTA inboxes and messages across your listings."
        />
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-soft">
          Guest Squad supports the agreed guest communication and operational workload across your vacation rental portfolio, from booking inquiries and pre-arrival communication to in-stay assistance and departure coordination. Each capability is configured around your listings, supported systems, operating procedures and approved permissions.
        </p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              label: "Live Vacation Rental Phone Answering",
              body: "Handle guest calls, arrival questions, access issues, reservation inquiries and operational requests under your property management company's brand.",
              href: null,
              linkLabel: null,
            },
            {
              label: "Airbnb and Vrbo Guest Support",
              body: "Respond to reservation-related messages, guest questions, arrival instructions and in-stay requests through agreed platform workflows.",
              href: "/services/airbnb-guest-support",
              linkLabel: "Airbnb guest services →",
            },
            {
              label: "OTA Inbox Management",
              body: "Monitor and respond to guest communications across supported booking platforms and property management inboxes.",
              href: "/services/ota-inbox-management",
              linkLabel: "OTA inbox management →",
            },
            {
              label: "Direct Guest Messaging",
              body: "Handle agreed SMS, WhatsApp, email and live chat conversations using property-specific information and approved communication procedures.",
              href: "/services/guest-messaging",
              linkLabel: "Guest messaging service →",
            },
            {
              label: "Reservation Support",
              body: "Handle booking inquiries, approved availability and rate information, authorized reservations and permitted booking changes within supported systems.",
              href: "/services/reservation-support",
              linkLabel: "Reservation support →",
            },
            {
              label: "Pre-Arrival and In-Stay Assistance",
              body: "Provide approved check-in instructions, arrival information, property guidance and assistance throughout the guest's stay.",
              href: null,
              linkLabel: null,
            },
            {
              label: "Maintenance and Vendor Coordination",
              body: "Document guest-reported maintenance issues, contact designated vendors or local teams, track acknowledgments and provide approved guest updates.",
              href: null,
              linkLabel: null,
            },
            {
              label: "Turnover and Back Office Coordination",
              body: "Support cleaner communication, turnover requests, operational records, handovers and agreed administrative workflows.",
              href: "/services/back-office-operations",
              linkLabel: "Back office operations →",
            },
          ].map((item) => (
            <div key={item.label} className="rounded-lg border border-line bg-paper p-6">
              <h3 className="text-sm font-semibold text-ink">{item.label}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.body}</p>
              {item.href && (
                <Link href={item.href} className="mt-2 inline-block text-xs text-gold-dark underline underline-offset-2 hover:text-gold">
                  {item.linkLabel}
                </Link>
              )}
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-ink-soft">
          Every listing has its own rules, so agents work from the brief for the listing the guest is staying in.
        </p>
      </Section>

      {/* 5. WORKFLOWS */}
      <Section surface id="workflows">
        <SectionHeading
          eyebrow="STR Workflows"
          title="Six workflows built around how a short-term rental runs."
          description="Each workflow has a trigger, a set of actions and an agreed boundary per listing."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WORKFLOWS.map((w) => (
            <div key={w.label} className="flex flex-col rounded-lg border border-line bg-paper p-6">
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark">{w.label}</h3>
              <div className="mt-4 flex flex-col gap-3 grow">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-muted mb-1">Trigger</p>
                  <p className="text-sm leading-relaxed text-ink-soft">{w.trigger}</p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-muted mb-1">Agent does</p>
                  <p className="text-sm leading-relaxed text-ink-soft">{w.does}</p>
                </div>
              </div>
              <div className="mt-4 border-t border-line pt-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-muted mb-1">Escalated when</p>
                <p className="text-sm leading-relaxed text-ink-soft">{w.boundary}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* 6. MULTI-PROPERTY PORTFOLIO */}
      <Section id="portfolio-operations">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">One Team. Multiple Properties.</p>
            <h2 className="text-2xl font-medium text-ink">Managed Guest Operations Across Your Vacation Rental Portfolio</h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              Managing guest communications across multiple vacation rentals requires more than a shared telephone number or inbox. Guest Squad centralizes your agreed guest support workload while preserving the individual operating requirements of each property.
            </p>
            <div className="mt-6 flex flex-col gap-4">
              {[
                { title: "Listing-Specific Knowledge", body: "Agents work from approved property briefs covering house rules, amenities, check-in procedures, access instructions and local escalation contacts." },
                { title: "Centralized Guest Communications", body: "Manage agreed calls and messages across participating listings through one coordinated guest support operation." },
                { title: "Multi-Brand and Multi-Location Support", body: "Support properties operating under different brands, locations, time zones and property-specific procedures, subject to agreed coverage and training." },
                { title: "Local Vendor and Maintenance Coordination", body: "Work with your existing cleaning teams, maintenance providers, property managers and local contacts using approved escalation procedures." },
                { title: "Scalable Portfolio Coverage", body: "Start with selected listings, channels or coverage periods and expand as your portfolio and guest communication requirements evolve." },
              ].map((item) => (
                <div key={item.title}>
                  <h3 className="text-sm font-semibold text-ink">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{item.body}</p>
                </div>
              ))}
            </div>
            <p className="mt-5 text-sm text-ink-soft">
              Your organization retains control of property policies, commercial decisions and local service providers while Guest Squad manages the agreed guest operations workload.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-line">
            <Image
              src="/images/vacation-rental-portfolio-operations.webp"
              alt="Vacation rental guest operations specialist coordinating communications across a multi-property portfolio."
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </Section>

      {/* MID-PAGE CTA */}
      <div className="bg-ink">
        <div className="container flex flex-col items-start justify-between gap-5 py-10 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark mb-2">Your Properties. Your Dedicated Guest Team.</p>
            <h2 className="text-xl font-medium text-paper">Scale Your Guest Operations Without Expanding Your In-House Team.</h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-paper/60">
              From after-hours coverage to fully managed 24/7 guest operations, Guest Squad provides hospitality-trained teams tailored to your vacation rental portfolio.
            </p>
          </div>
          <div className="shrink-0">
            <CoverageReviewButton variant="gold" size="sm" ctaLocation="vras_midpage_cta">
              Get a Coverage Quote
            </CoverageReviewButton>
          </div>
        </div>
      </div>

      {/* 7. COVERAGE */}
      <Section surface id="coverage">
        <SectionHeading
          eyebrow="Coverage Options"
          title="After-hours, overflow or 24/7."
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              label: "After-Hours Vacation Rental Support",
              body: "We handle agreed guest calls and messages outside your team's normal operating hours, including evenings, overnight periods, weekends and holidays.",
              link: null,
            },
            {
              label: "Vacation Rental Overflow Call Center",
              body: "Extend your existing guest services operation during busy periods. Guest Squad handles forwarded calls and agreed messaging workloads when your internal team is unavailable or at capacity.",
              link: null,
            },
            {
              label: "24/7 Guest Support",
              body: "Maintain continuous coverage across agreed listings, communication channels and operational workflows throughout the day and night.",
              link: null,
            },
            {
              label: "Dedicated Guest Services Teams",
              body: "Establish a dedicated team trained on your portfolio, systems, brand requirements and property-specific procedures, with staffing aligned to your operational workload.",
              link: { href: "/services/dedicated-staffing", label: "Dedicated Staffing →" },
            },
          ].map((opt) => (
            <div key={opt.label} className="rounded-lg border border-line bg-paper px-5 py-5">
              <h3 className="text-sm font-semibold text-ink">{opt.label}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{opt.body}</p>
              {opt.link && (
                <Link href={opt.link.href} className="mt-2 inline-block text-xs text-gold-dark underline underline-offset-2 hover:text-gold">
                  {opt.link.label}
                </Link>
              )}
            </div>
          ))}
        </div>
        <p className="mt-5 text-sm text-ink-soft">
          Coverage can be structured around seasonal demand, portfolio growth, weekends, peak check-in periods and temporary staffing requirements.
        </p>
        <p className="mt-3 text-sm text-ink-soft">
          <span className="font-medium text-ink">Phone calls and inboxes work differently.</span>{" "}
          For calls, you set up forwarding from your listing number to ours. For messages, we get access to the inboxes you agree — Airbnb, Vrbo or your PMS — and monitor and reply there. Forwarding and inbox access are set up and tested separately for each listing. 24/7 availability does not mean unlimited handling; coverage hours, channels and workload allowances are confirmed during scoping.
        </p>
      </Section>

      {/* 8. AFTER-HOURS CALLS */}
      <Section id="after-hours-calls">
        <SectionHeading
          eyebrow="After-Hours Support"
          title="After-hours calls that can't wait until morning."
        />
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-soft">
          Vacation rental after-hours support helps property managers maintain reliable guest coverage when their daytime teams are unavailable. Late arrivals, lockouts, maintenance problems and urgent guest requests require more than voicemail or a next-morning callback.
        </p>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-soft">
          Guest Squad agents respond using the approved procedures for each listing, providing remote assistance and coordinating local escalation when required.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              label: "Late Check-In",
              body: "The agent confirms the new arrival time, checks the check-in method for that listing and tells the cleaner or you if timing affects the stay.",
            },
            {
              label: "Lockouts and Access Assistance",
              body: "The agent walks the guest through the access steps for that listing and the alternatives you approved. If it is not resolved, they contact your local contact.",
            },
            {
              label: "Wi-Fi and Property Information",
              body: "Router reset steps, door codes, gate and parking details, answered from the listing brief.",
            },
            {
              label: "Noise Complaints",
              body: "The agent logs the complaint and follows your house rules. If it repeats, they alert you.",
            },
            {
              label: "Maintenance and Safety Emergencies",
              body: "Water leaks, heating failures, smoke alarms and safety concerns are escalated without delay to your designated contacts and emergency services where appropriate. Urgent safety concerns are not delayed by routine troubleshooting. Guests receive updates through the agreed escalation process.",
            },
            {
              label: "Turnover Coordination",
              body: "Late checkouts and early check-in requests go to the cleaner or turnover team per your procedure.",
            },
          ].map((item) => (
            <div key={item.label} className="rounded-lg border border-line bg-paper p-5">
              <h3 className="text-sm font-semibold text-ink">{item.label}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 rounded-lg border border-line bg-surface px-6 py-4">
          <p className="text-sm text-ink-soft">
            <span className="font-medium text-ink">How escalation works.</span>{" "}
            Agents guide guests through approved access and troubleshooting steps. When an issue needs local action, they contact your designated person and update the guest through the agreed escalation process. For each listing we agree who is called first, who is called second and how long we wait before moving on.
          </p>
          <p className="mt-2 text-sm text-ink-soft">
            Our team records the issue, actions taken, escalation contact, acknowledgment status and outstanding follow-up according to your approved procedures. For issues requiring local intervention, we coordinate with your designated contacts rather than replacing your on-site maintenance or emergency response providers.
          </p>
        </div>
        <div className="mt-6 flex flex-wrap gap-4">
          <CoverageReviewButton variant="gold" ctaLocation="vras_afterhours_cta">
            Get a Coverage Quote
          </CoverageReviewButton>
          <Link href="/services/after-hours-support" className="inline-flex items-center text-sm text-gold-dark underline underline-offset-2 hover:text-gold">
            After-Hours Support →
          </Link>
        </div>
      </Section>

      {/* 9. HUMAN SUPPORT & GOVERNANCE */}
      <Section surface id="human-judgement">
        <div className="grid gap-10 md:grid-cols-2 md:items-start">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Operational Governance</p>
            <h2 className="text-2xl font-medium text-ink">Hospitality-Trained Agents and Operational Accountability</h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              Guest Squad combines trained human agents, property-specific operational knowledge and agreed procedures to support guest communications and operational decisions across your vacation rental portfolio. Our agents work within defined permissions and escalation boundaries rather than relying solely on generic scripts.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              Guest Squad can work alongside your existing automated guest messaging and AI answering tools, handling agreed operational exceptions and guest conversations requiring human judgment.{" "}
              <Link href="/services/ai-human-escalation" className="text-gold-dark underline underline-offset-2 hover:text-gold">AI-human escalation →</Link>
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              Read more in{" "}
              <Link href="/resources/hotel-answering-service-vs-ai-voice" className="text-gold-dark underline underline-offset-2 hover:text-gold">human agents vs AI voice</Link>.
            </p>
            <div className="mt-5 rounded-lg border border-line bg-paper p-5">
              <h3 className="text-sm font-semibold text-ink mb-3">Quality Assurance</h3>
              <p className="text-sm leading-relaxed text-ink-soft">
                Service delivery is supported by agreed response objectives, interaction reviews, property-specific training, escalation procedures and management reporting. Property instructions are maintained through an agreed update process.
              </p>
            </div>
          </div>
          <div className="grid gap-5">
            <div className="rounded-lg border border-line bg-paper p-6">
              <h3 className="text-sm font-semibold text-ink mb-3">Handled by Guest Squad</h3>
              <ul className="flex flex-col gap-2">
                {[
                  "Guest calls and approved messaging",
                  "Listing information and arrival guidance",
                  "Approved access troubleshooting",
                  "Authorized booking and reservation workflows",
                  "Cleaner and maintenance coordination",
                  "Issue documentation and follow-up",
                  "Agreed guest updates and operational handovers",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-ink-soft">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-dark" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-lg border border-line bg-paper p-6">
              <h3 className="text-sm font-semibold text-ink mb-3">Retained by your organization</h3>
              <ul className="flex flex-col gap-2">
                {[
                  "Pricing strategy and discretionary discounts",
                  "Refund and compensation approvals",
                  "Booking disputes and OTA resolutions",
                  "Exceptions to house rules and booking policies",
                  "Unapproved vendor expenditure",
                  "On-site service delivery",
                  "Legal and commercial decisions",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-ink-soft">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink-muted/40" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* 11. REPORTING */}
      <Section surface id="reporting">
        <div className="grid gap-10 md:grid-cols-2 md:items-start">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Reporting</p>
            <h2 className="text-2xl font-medium text-ink">Listing-Level and Portfolio-Wide Guest Support Reporting</h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              Maintain visibility into guest communications, operational issues and service activity across participating vacation rentals through agreed reporting, interaction records and handover procedures.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {[
                { n: "01", title: "Handled", body: "Agents respond using the appropriate listing information and agreed operational permissions." },
                { n: "02", title: "Logged", body: "Record the listing, communication channel, issue, action taken, outcome and outstanding items." },
                { n: "03", title: "Handover Notes", body: "Per-listing handover information, including unresolved issues, designated contacts and required follow-up." },
                { n: "04", title: "Activity and Portfolio Reports", body: "Where data is available: call volumes, messages handled, issue categories, escalations and agreed service performance indicators." },
              ].map((s) => (
                <div key={s.n} className="rounded-lg border border-line bg-paper p-5">
                  <p className="text-2xl font-light text-ink-muted">{s.n}</p>
                  <h3 className="mt-3 text-sm font-semibold text-ink">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.body}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="md:sticky md:top-8 overflow-x-auto rounded-lg border border-line">
            <table className="w-full text-sm">
              <caption className="border-b border-line bg-surface px-5 py-3 text-left text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                Illustrative Guest Support Activity Report
              </caption>
              <thead className="bg-surface text-left text-xs text-ink-muted">
                <tr>
                  <th scope="col" className="px-5 py-3 font-semibold">Property</th>
                  <th scope="col" className="px-5 py-3 font-semibold text-right">Calls</th>
                  <th scope="col" className="px-5 py-3 font-semibold text-right">Messages</th>
                  <th scope="col" className="px-5 py-3 font-semibold text-right">Escalations</th>
                  <th scope="col" className="px-5 py-3 font-semibold text-right">Open items</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line bg-paper">
                {[
                  { p: "Listing A", calls: 24, msg: 86, esc: 3, open: 1 },
                  { p: "Listing B", calls: 18, msg: 64, esc: 2, open: 0 },
                  { p: "Listing C", calls: 12, msg: 42, esc: 1, open: 1 },
                  { p: "Listing D", calls: 16, msg: 58, esc: 2, open: 0 },
                ].map((r) => (
                  <tr key={r.p}>
                    <td className="px-5 py-3 text-ink">{r.p}</td>
                    <td className="px-5 py-3 text-right text-ink-soft">{r.calls}</td>
                    <td className="px-5 py-3 text-right text-ink-soft">{r.msg}</td>
                    <td className="px-5 py-3 text-right text-ink-soft">{r.esc}</td>
                    <td className="px-5 py-3 text-right text-ink-soft">{r.open}</td>
                  </tr>
                ))}
                <tr className="font-semibold">
                  <td className="px-5 py-3 text-ink">Portfolio total</td>
                  <td className="px-5 py-3 text-right text-ink">70</td>
                  <td className="px-5 py-3 text-right text-ink">250</td>
                  <td className="px-5 py-3 text-right text-ink">8</td>
                  <td className="px-5 py-3 text-right text-ink">2</td>
                </tr>
              </tbody>
            </table>
            <p className="border-t border-line px-5 py-3 text-xs text-ink-muted">
              Illustrative reporting example using fictional data. Not actual client performance or guaranteed results. Available metrics and reporting frequency depend on the agreed service scope and system access.
            </p>
          </div>
        </div>
      </Section>

      {/* CUSTOMER REVIEWS */}
      <div id="customer-reviews" className="border-t border-line bg-paper">
        <div className="container flex items-center justify-center gap-3 py-6">
          <div className="flex -space-x-1.5">
            {["GM", "OP", "MG", "OW"].map((initials) => (
              <div key={initials} className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-paper bg-gold-dark/20 text-[9px] font-semibold text-gold-dark">
                {initials}
              </div>
            ))}
          </div>
          <p className="text-sm text-ink-soft">
            Trusted by hospitality and property management operators —{" "}
            <a
              href="https://www.trustpilot.com/review/guestsquad.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-ink underline underline-offset-2 hover:text-gold-dark"
            >
              read our customer reviews on Trustpilot
            </a>
          </p>
        </div>
      </div>

      {/* 12. PRICING */}
      <Section id="pricing">
        <div className="mb-10">
          <h2 className="text-2xl font-medium text-ink">Getting Started With Guest Squad</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-soft">Flexible coverage, straightforward onboarding and pricing tailored to your vacation rental portfolio.</p>
        </div>
        <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
          <div className="rounded-lg border border-line bg-paper p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Portfolio-Based Pricing</p>
            <h3 className="mt-3 text-xl font-medium text-ink">Vacation Rental Answering Service Pricing</h3>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              Guest Squad structures vacation rental answering service and managed guest support pricing around your portfolio, coverage requirements, communication volume and operational responsibilities.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              Whether you require after-hours guest calls, full 24/7 coverage or a dedicated guest operations team, we provide a written proposal confirming your agreed scope and pricing before onboarding.
            </p>
            <div className="mt-5 border-t border-line pt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted mb-3">Commercial benefits</p>
              <ul className="flex flex-col gap-2">
                {[
                  "Coverage aligned to your operational workload",
                  "Flexible arrangements for growing portfolios",
                  "Defined service responsibilities",
                  "Written scope and pricing before onboarding",
                  "No requirement to replace compatible existing systems",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-ink-soft">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-dark" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-5 border-t border-line pt-5">
              <CoverageReviewButton variant="gold" ctaLocation="vras_price_cta" className="w-full justify-center">
                Get a Coverage Quote
              </CoverageReviewButton>
              <p className="mt-3 text-xs text-ink-muted">Written proposal before onboarding · No obligation to continue</p>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <div className="rounded-lg border border-line bg-paper p-7">
              <h3 className="text-sm font-semibold text-ink mb-3">What shapes your pricing:</h3>
              <ul className="flex flex-col gap-2.5">
                {[
                  "Number of participating listings",
                  "Coverage hours and time zones",
                  "Supported communication channels",
                  "Expected call and message volume",
                  "Reservation and operational responsibilities",
                  "Shared or dedicated staffing requirements",
                  "Seasonal workload and portfolio requirements",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-ink-soft">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink-muted/50" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-lg border border-line bg-paper p-6">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark mb-4">From Listing Review to Live Coverage</h3>
              <div className="flex flex-col divide-y divide-line">
                {[
                  { step: "01", title: "Listing Review", note: "Properties, house rules, access procedures and escalation contacts." },
                  { step: "02", title: "Systems and Permissions", note: "Call routing, inbox access, PMS and operational procedures." },
                  { step: "03", title: "Training and Go-Live", note: "Agent training, workflow validation and coverage activation." },
                ].map((s) => (
                  <div key={s.step} className="flex items-start gap-4 py-3 first:pt-0 last:pb-0">
                    <p className="text-xs font-medium text-ink-muted w-5 shrink-0 mt-0.5">{s.step}</p>
                    <div>
                      <h4 className="text-sm font-semibold text-ink">{s.title}</h4>
                      <p className="text-xs text-ink-soft mt-0.5">{s.note}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* 13. FAQ + STICKY */}
      <Section surface>
        <div className="grid gap-10 lg:grid-cols-[1fr_320px] lg:items-start">
          <div className="rounded-lg border border-line bg-paper p-7">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Questions</p>
            <h2 className="text-2xl font-medium text-ink">Vacation rental answering service questions, answered.</h2>
            <div className="mt-6">
              <FaqAccordion items={FAQS} defaultOpenCount={3} />
            </div>
          </div>

          <div className="rounded-lg border border-line bg-paper p-7 h-fit lg:sticky lg:top-8">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-gold-dark mb-2">Next Step</p>
            <h3 className="text-xl font-medium text-ink mb-3">Ready to stop being on call?</h3>
            <p className="text-sm leading-relaxed text-ink-soft mb-5">
              Get a Coverage Quote. We will map your listings, your guests&apos; time zones and your escalation contacts, and quote your coverage.
            </p>
            <CoverageReviewButton variant="gold" ctaLocation="vras_faq_cta" className="w-full justify-center">
              Get a Coverage Quote
            </CoverageReviewButton>
            <div className="mt-6 border-t border-line pt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted mb-3">Guides</p>
              <div className="flex flex-col divide-y divide-line">
                {[
                  { label: "Human agents compared with AI voice", detail: "Where each one fits for STR operators.", href: "/resources/hotel-answering-service-vs-ai-voice" },
                ].map((guide) => (
                  <Link key={guide.href} href={guide.href} className="flex flex-col py-3 hover:opacity-80 transition-opacity">
                    <p className="text-sm text-gold-dark underline underline-offset-2">{guide.label}</p>
                    <p className="mt-0.5 text-xs text-ink-soft">{guide.detail}</p>
                  </Link>
                ))}
              </div>
            </div>
            <div className="mt-6 border-t border-line pt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted mb-3">Related services</p>
              <div className="flex flex-col gap-2">
                <Link href="/services/airbnb-guest-support" className="text-sm text-gold-dark underline underline-offset-2 hover:text-gold">Airbnb guest services</Link>
                <Link href="/services/ota-inbox-management" className="text-sm text-gold-dark underline underline-offset-2 hover:text-gold">OTA inbox management</Link>
                <Link href="/services/guest-messaging" className="text-sm text-gold-dark underline underline-offset-2 hover:text-gold">Guest messaging</Link>
                <Link href="/services/after-hours-support" className="text-sm text-gold-dark underline underline-offset-2 hover:text-gold">After-hours support</Link>
                <Link href="/services/hotel-answering-service" className="text-sm text-gold-dark underline underline-offset-2 hover:text-gold">Hotel answering service</Link>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* 14. FINAL CTA */}
      <CtaSection
        title="Extend Your Guest Support Without Expanding Your In-House Team"
        description="Whether you manage a small collection of vacation rentals or an expanding property portfolio, Guest Squad provides managed guest support tailored to your properties, systems and operating requirements. Tell us about your listings, communication workload and coverage needs."
      />
    </>
  );
}
