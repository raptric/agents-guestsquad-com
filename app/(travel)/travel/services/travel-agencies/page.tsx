import type { Metadata } from "next";
import Image from "next/image";
import { FileText, Users, Shield, Lock } from "lucide-react";
import { buildMetadata, breadcrumbSchema, compactOrganizationSchema, faqSchema } from "@/lib/seo";
import { TravelDiscoveryCta } from "@/components/site/travel-discovery-cta";
import { JsonLd } from "@/components/site/json-ld";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { ServicePageViewTracker } from "@/components/site/service-page-view-tracker";
import { SITE } from "@/lib/site-data";

const PATH = "/travel/services/travel-agencies";

export const metadata: Metadata = buildMetadata({
  title: "Travel Agency Outsourcing & Air Ticketing Support | Guest Squad",
  description:
    "Outsource travel reservations, air ticketing support, customer service and back-office operations. Flexible 24/7 teams for travel agencies, OTAs and TMCs.",
  path: PATH,
  ogImage: `${SITE.url}/images/travel/ta-hero.jpg`,
  ogImageAlt: "Guest Squad travel agency outsourcing, reservations, air ticketing assistance and traveler support services.",
});

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SITE.url}${PATH}#service`,
  name: "Travel Agency Outsourcing & Air Ticketing Support",
  serviceType: "Travel Reservations, Air Ticketing Assistance, Traveler Support and Back-Office Outsourcing",
  category: "Travel Agency Operations Outsourcing",
  description: "Outsourced travel reservations, air ticketing assistance, traveler support and back-office operations for travel agencies, online travel agencies and travel management companies.",
  url: `${SITE.url}${PATH}`,
  provider: { "@id": `${SITE.url}/#organization` },
  brand: { "@id": `${SITE.url}/#organization` },
  audience: [
    { "@type": "BusinessAudience", audienceType: "Travel agencies" },
    { "@type": "BusinessAudience", audienceType: "Online travel agencies" },
    { "@type": "BusinessAudience", audienceType: "Travel management companies" },
    { "@type": "BusinessAudience", audienceType: "Air ticketing agencies" },
    { "@type": "BusinessAudience", audienceType: "Travel consolidators" },
    { "@type": "BusinessAudience", audienceType: "Luxury travel advisors" },
  ],
  availableChannel: {
    "@type": "ServiceChannel",
    name: "Get an Outsourcing Quote",
    serviceUrl: `${SITE.url}/travel/contact`,
  },
  mainEntityOfPage: { "@id": `${SITE.url}${PATH}#webpage` },
};

const webPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${SITE.url}${PATH}#webpage`,
  url: `${SITE.url}${PATH}`,
  name: "Travel Agency Outsourcing & Air Ticketing Support | Guest Squad",
  description: "Outsource travel reservations, air ticketing support, customer service and back-office operations. Flexible 24/7 teams for travel agencies, OTAs and TMCs.",
  isPartOf: { "@id": `${SITE.url}/#website` },
  about: { "@id": `${SITE.url}${PATH}#service` },
  dateModified: "2026-12-15",
};

const FAQS = [
  {
    q: "What is travel agency outsourcing?",
    a: "Travel agency outsourcing allows travel businesses to delegate selected reservation, customer support, ticketing assistance and administrative functions to an external operations team working within approved systems and procedures.",
  },
  {
    q: "What types of travel businesses do you support?",
    a: "Guest Squad supports independent travel agencies, online travel agencies, travel management companies, luxury travel advisors, air ticketing businesses, consolidators and holiday package providers.",
  },
  {
    q: "Is Guest Squad a travel agency or an outsourcing provider?",
    a: "Guest Squad is a B2B travel operations outsourcing provider. We support travel businesses with agreed operational functions rather than selling holidays or airline tickets directly to consumers.",
  },
  {
    q: "Can you handle new reservations and travel sales inquiries?",
    a: "Yes. Our teams can handle incoming inquiries, qualify prospective customers, prepare approved quotations, process reservations and follow up on booking opportunities according to your agency's procedures.",
  },
  {
    q: "Do you provide air ticketing support?",
    a: "Air ticketing support can include flight searches, fare inquiries, reservation administration and authorized ticket servicing workflows. Specialist activities depend on qualified personnel, system access and approved agency procedures.",
  },
  {
    q: "Can your agents work with Amadeus, Sabre or Travelport?",
    a: "GDS-based workflows may be supported through appropriately qualified personnel, subject to recruitment requirements, authorized system access and onboarding. Required expertise is assessed during discovery.",
  },
  {
    q: "Can outsourced agents issue or reissue airline tickets?",
    a: "Ticket issuance, reissues, exchanges and voids require appropriate qualifications, system permissions and ticketing authority. These activities are only included where explicitly authorized and operationally supported.",
  },
  {
    q: "Can you handle refund requests and booking cancellations?",
    a: "Our teams can assist with refund request administration, cancellation inquiries, supporting documentation and customer communication. Financial transactions and specialist ticket servicing require appropriate authorization.",
  },
  {
    q: "Do you provide after-hours travel agency support?",
    a: "Yes. After-hours, overnight, weekend, holiday, overflow and full 24/7 coverage can be arranged according to operational requirements.",
  },
  {
    q: "Can you assist travelers during flight disruptions?",
    a: "Our teams can communicate updates, assist with permitted booking changes, coordinate relevant supplier communications and escalate situations requiring specialist or managerial approval.",
  },
  {
    q: "Can you support corporate travel accounts?",
    a: "Yes. We can assist with corporate travel reservations, traveler communications, itinerary changes and account-specific workflows according to approved travel policies and procedures.",
  },
  {
    q: "Can you handle travel agency back-office operations?",
    a: "Yes. Our teams can support booking administration, supplier confirmations, customer record updates, documentation, reservation quality checks and refund request administration.",
  },
  {
    q: "Can we hire a dedicated remote travel consultant?",
    a: "Dedicated remote staffing can be arranged for reservations, customer support, back-office administration and specialist ticketing roles, subject to recruitment and qualification requirements.",
  },
  {
    q: "How much does travel agency outsourcing cost?",
    a: "Pricing depends on operating hours, reservation volumes, workflow complexity, specialist staffing requirements, language requirements and whether you require shared or dedicated personnel.",
  },
  {
    q: "How is traveler information handled?",
    a: "System access and information handling are configured according to approved operational responsibilities and permissions. Specific data protection and security requirements are assessed during onboarding.",
  },
  {
    q: "Can we start with a pilot?",
    a: "A two-week pilot can be arranged with agreed workflows, coverage hours, commercial terms and evaluation criteria before proceeding with a broader engagement.",
  },
];

export default function TravelAgenciesPage() {
  return (
    <>
      <ServicePageViewTracker serviceName="travel-travel-agencies" />
      <JsonLd
        data={[
          compactOrganizationSchema(),
          serviceJsonLd,
          webPageJsonLd,
          breadcrumbSchema([
            { name: "Home", path: "/", noLink: true },
            { name: "Travel", path: "/travel" },
            { name: "Travel Agencies & Air Ticketing", path: PATH },
          ]),
          faqSchema(FAQS),
        ]}
      />

      <Breadcrumbs
        items={[
          { name: "Home", path: "/", noLink: true },
          { name: "Travel", path: "/travel" },
          { name: "Travel Agencies & Air Ticketing", path: PATH },
        ]}
      />

      {/* Section 1 — Hero */}
      <section id="hero" className="border-b border-line bg-ink">
        <div className="grid lg:grid-cols-2 lg:min-h-[520px]">
          <div className="flex flex-col justify-center px-6 py-20 md:px-12 md:py-24 lg:px-16">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              Travel Agency &amp; Air Ticketing Operations
            </p>
            <h1 className="text-4xl font-bold leading-tight text-paper md:text-5xl lg:text-6xl">
              Travel Agency Outsourcing &amp; Air Ticketing Support
            </h1>
            <p className="mt-4 text-xl font-medium text-gold-dark/80 md:text-2xl">
              Capture more bookings. Support travelers around the clock. Reduce operational workload.
            </p>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-paper/70">
              Guest Squad provides outsourced travel reservations, ticketing assistance, traveler support and back-office operations for travel agencies, online travel agencies and travel management companies. Our human-led remote teams work under your brand and within your existing systems and approved procedures.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <TravelDiscoveryCta
                service="travel-agencies"
                label="Get an Outsourcing Quote"
                className="inline-flex h-11 items-center justify-center rounded-md bg-gold-dark px-6 text-sm font-medium text-paper transition-opacity hover:opacity-90"
                ctaLocation="hero-primary"
              />
              <TravelDiscoveryCta
                service="travel-agencies"
                label="Book a Discovery Call"
                className="inline-flex h-11 items-center justify-center rounded-md border border-paper/20 px-6 text-sm font-medium text-paper/80 transition-opacity hover:opacity-90"
                ctaLocation="hero-secondary"
              />
            </div>
            <div className="mt-6 flex flex-wrap gap-4">
              {["24/7 Operations", "Your Brand & Systems", "Flexible Coverage Models"].map((item) => (
                <span key={item} className="flex items-center gap-1.5 text-xs text-paper/50">
                  <span className="h-1 w-1 rounded-full bg-gold-dark" />
                  {item}
                </span>
              ))}
            </div>
          </div>
          <div className="relative hidden lg:block">
            <Image
              src="/images/travel/ta-hero.jpg"
              alt="Premium travel agency environment with professional consultants"
              fill
              className="object-cover"
              sizes="50vw"
              priority
            />
          </div>
        </div>
      </section>

      {/* Section 2 — Trust strip */}
      <section className="border-b border-line bg-surface">
        <div className="container">
          <div className="grid grid-cols-3 divide-x divide-line py-6">
            <div className="flex flex-col items-center gap-1 px-6 text-center">
              <p className="text-lg font-semibold text-ink">24/7</p>
              <p className="text-xs text-ink-soft">Live travel operations support</p>
            </div>
            <div className="flex flex-col items-center gap-1 px-6 text-center">
              <p className="text-lg font-semibold text-ink">Human-led</p>
              <p className="text-xs text-ink-soft">Reservation and traveler assistance teams</p>
            </div>
            <div className="flex flex-col items-center gap-1 px-6 text-center">
              <p className="text-lg font-semibold text-ink">Flexible</p>
              <p className="text-xs text-ink-soft">After-hours to fully managed operations</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3 — Introduction */}
      <section id="travel-agency-outsourcing" className="py-16 md:py-22">
        <div className="container">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div className="overflow-hidden rounded-xl">
              <Image
                src="/images/travel/ta-intro.jpg"
                alt="Travel reservations consultant at work in a premium agency"
                width={700}
                height={420}
                className="h-[420px] w-full object-cover rounded-xl"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">You Design the Journey. We Support the Operations.</p>
              <h2 className="text-3xl font-medium leading-tight text-ink md:text-4xl">
                Outsourced Operations for Travel Agencies
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-soft">
                Travel agencies manage more than travel sales. Booking inquiries, fare checks, itinerary amendments, supplier confirmations and traveler assistance create continuous operational demands that can take valuable time away from travel consultants.
              </p>
              <p className="mt-3 text-base leading-relaxed text-ink-soft">
                Guest Squad provides outsourced travel operations teams that work as an extension of your agency. We support reservations, customer communications, administrative workflows and authorized ticketing activities according to your approved procedures.
              </p>
              <p className="mt-3 text-base leading-relaxed text-ink-soft">
                Whether your agency needs after-hours traveler assistance, additional capacity during peak booking seasons or a fully managed reservations desk, our flexible outsourcing models help extend operational coverage without requiring you to build another internal team.
              </p>
              <ul className="mt-6 flex flex-col gap-3">
                {[
                  "Capture booking inquiries outside regular office hours.",
                  "Give travel consultants more time to focus on sales.",
                  "Reduce repetitive administrative workloads.",
                  "Maintain traveler communication across different time zones.",
                  "Extend operational capacity during peak booking periods.",
                  "Access specialist staffing according to business requirements.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-ink-soft">
                    <svg className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" viewBox="0 0 16 16" fill="none">
                      <circle cx="8" cy="8" r="7.5" stroke="currentColor" strokeOpacity="0.4" />
                      <path d="M5 8l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4 — Core services */}
      <section id="travel-outsourcing-services" className="py-16 md:py-22 bg-surface">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">What We Handle</p>
            <h2 className="text-3xl font-medium leading-tight text-ink md:text-4xl">
              Travel Reservations, Air Ticketing &amp; Back-Office Services
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Our outsourced travel operations teams support the customer journey from initial travel inquiry to post-booking assistance, helping travel businesses manage reservations, communicate with travelers and maintain efficient administrative workflows.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                img: "/images/travel/ta-reservations.jpg",
                alt: "Travel reservations and sales consultant",
                title: "Travel Reservations & Sales Support",
                body: "Handle incoming travel inquiries, qualify prospective customers, check availability, prepare approved quotations, process reservations and follow up on outstanding travel proposals. Help your consultants capture qualified booking opportunities.",
              },
              {
                img: "/images/travel/ta-air-ticketing.jpg",
                alt: "Air ticketing operations professional",
                title: "Air Ticketing & GDS Support",
                body: "Assist with flight searches, fare inquiries, reservation records, ticketing deadlines and authorized ticket servicing through appropriately qualified personnel working within your approved systems and procedures.",
              },
              {
                img: "/images/travel/ta-itinerary.jpg",
                alt: "Travel itinerary planning and booking management",
                title: "Itinerary & Booking Administration",
                body: "Manage reservation confirmations, itinerary updates, supplier communications, accommodation amendments and travel documentation according to approved workflows, helping maintain accurate travel arrangements.",
              },
              {
                img: "/images/travel/ta-traveler.jpg",
                alt: "Traveler at airport departures board with phone",
                title: "24/7 Travel Call Center & Traveler Support",
                body: "Provide white-label telephone, email, live chat and WhatsApp support for travel inquiries, booking assistance, journey updates, disruptions and urgent escalations under your agency's brand.",
              },
              {
                img: "/images/travel/ta-corporate.jpg",
                alt: "Corporate business traveler in premium lounge",
                title: "Corporate Travel & TMC Support",
                body: "Support travel management companies with policy-based reservations, traveler communication, recurring travel requests, account-specific procedures and approved itinerary amendments.",
              },
              {
                img: "/images/travel/ta-back-office.jpg",
                alt: "Travel back-office operations team",
                title: "Travel Back-Office Outsourcing",
                body: "Reduce administrative workload through booking administration, supplier confirmations, customer record updates, documentation, refund request administration and reservation quality checks.",
              },
            ].map((card) => (
              <article key={card.title} className="overflow-hidden rounded-xl border border-line bg-paper">
                <Image
                  src={card.img}
                  alt={card.alt}
                  width={600}
                  height={176}
                  className="h-44 w-full object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="p-5">
                  <h3 className="text-sm font-semibold text-ink">{card.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{card.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5 — NEW Mid-page CTA */}
      <section id="outsourcing-quote" className="bg-ink py-14">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Flexible Support for Your Travel Business</p>
            <h2 className="mt-3 text-3xl font-bold leading-tight text-paper md:text-4xl">
              Let Your Travel Consultants Focus on Selling, Not Administration
            </h2>
            <p className="mt-4 text-base leading-relaxed text-paper/70">
              Tell us about your reservation volumes, ticketing requirements and operating hours. We&rsquo;ll recommend an outsourcing model built around your travel agency.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <TravelDiscoveryCta
                service="travel-agencies"
                label="Get My Outsourcing Quote"
                className="inline-flex h-11 items-center justify-center rounded-md bg-gold-dark px-6 text-sm font-medium text-paper transition-opacity hover:opacity-90"
                ctaLocation="mid-page-primary"
              />
              <TravelDiscoveryCta
                service="travel-agencies"
                label="Discuss Your Requirements"
                className="inline-flex h-11 items-center justify-center rounded-md border border-paper/20 px-6 text-sm font-medium text-paper/80 transition-opacity hover:opacity-90"
                ctaLocation="mid-page-secondary"
              />
            </div>
            <p className="mt-5 text-xs text-paper/40">
              Reservations · Ticketing assistance · After-hours support · Back-office operations
            </p>
          </div>
        </div>
      </section>

      {/* Section 6 — Travel businesses supported */}
      <section id="travel-businesses" className="py-16 md:py-22">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Built for Your Travel Business</p>
            <h2 className="text-3xl font-medium leading-tight text-ink md:text-4xl">Travel Businesses We Support</h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Our outsourcing services are designed around the operational requirements of independent travel agencies, digital travel businesses, corporate travel providers and specialist ticketing companies.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { img: "/images/travel/ta-independent-agency.jpg", alt: "Independent travel agency consultant with client", title: "Independent Travel Agencies", body: "Reservation assistance, booking inquiries, quotation follow-ups, customer communications and after-hours traveler support." },
              { img: "/images/travel/ta-ota.jpg", alt: "Online travel booking platform and digital travel business", title: "Online Travel Agencies (OTAs)", body: "Scalable customer support, reservation administration, booking amendments and post-booking assistance for digital travel businesses." },
              { img: "/images/travel/ta-tmc.jpg", alt: "Corporate travelers at modern airport terminal", title: "Travel Management Companies (TMCs)", body: "Corporate travel reservations, policy-based workflows, traveler assistance and account-specific operational support." },
              { img: "/images/travel/ta-luxury.jpg", alt: "Luxury travel advisor consulting premium clients", title: "Luxury Travel Advisors", body: "White-label customer communication, itinerary administration, supplier coordination and concierge support according to approved service standards." },
              { img: "/images/travel/ta-fare-matrix.jpg", alt: "Air ticketing agency with GDS fare matrix screen", title: "Air Ticketing Agencies & Consolidators", body: "Flight reservation administration, fare inquiries and authorized ticket servicing through appropriately qualified personnel." },
              { img: "/images/travel/ta-holiday-package.jpg", alt: "Holiday package consultation and vacation planning", title: "Holiday & Package Travel Companies", body: "Holiday package inquiries, quotation preparation, booking follow-ups, reservations and supplier coordination." },
            ].map((card) => (
              <div key={card.title} className="overflow-hidden rounded-xl border border-line bg-surface">
                <Image
                  src={card.img}
                  alt={card.alt}
                  width={600}
                  height={160}
                  className="h-40 w-full object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="p-5">
                  <h3 className="text-base font-semibold text-ink">{card.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{card.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7 — After-hours scenarios */}
      <section id="after-hours-travel-support" className="py-16 md:py-22 bg-surface">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">When Your Travelers Need You Most</p>
            <h2 className="text-3xl font-medium leading-tight text-ink md:text-4xl">24/7 &amp; After-Hours Travel Agency Support</h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Travelers require assistance across different time zones, while booking inquiries, flight changes and supplier updates can occur outside normal office hours. Guest Squad helps extend your agency&rsquo;s operational capacity during nights, weekends, holidays and peak booking periods.
            </p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Flight Disruptions & Missed Connections",
                body: "Communicate flight updates, assist with approved alternatives and escalate situations requiring specialist ticketing or managerial authorization.",
              },
              {
                title: "After-Hours Booking Inquiries",
                body: "Handle new travel inquiries outside your consultants' working hours and capture qualified opportunities for reservations or sales follow-up.",
              },
              {
                title: "Last-Minute Itinerary Amendments",
                body: "Process permitted reservation changes, communicate revised travel arrangements and coordinate approved supplier updates.",
              },
              {
                title: "Peak Booking Season Overflow",
                body: "Extend reservation and customer support capacity when your consultants are managing increased inquiry volumes.",
              },
              {
                title: "Travelers Across Different Time Zones",
                body: "Maintain responsive traveler communication across agreed operating hours, including overnight and weekend coverage.",
              },
              {
                title: "Pending Confirmations & Travel Documentation",
                body: "Follow up on supplier confirmations, reservation records and outstanding travel documents to help maintain operational visibility.",
              },
            ].map((s) => (
              <div key={s.title} className="flex items-start gap-4 rounded-xl border border-line bg-paper p-5">
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-gold-dark" />
                <div>
                  <h3 className="text-sm font-semibold text-ink">{s.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{s.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 8 — NEW Specialist Air Ticketing & GDS */}
      <section id="air-ticketing-gds" className="py-16 md:py-22">
        <div className="container">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Specialist Travel Operations</p>
            <h2 className="text-3xl font-medium leading-tight text-ink md:text-4xl">
              Air Ticketing Outsourcing &amp; GDS Operational Support
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Travel agencies and ticketing companies require accurate reservation administration, timely operational follow-up and qualified personnel for specialist ticket servicing. Guest Squad can arrange dedicated travel operations and GDS staffing based on your required workflows, approved system access and specialist qualification requirements.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Flight Reservations & Fare Inquiries",
                body: "Support flight searches, availability checks, approved fare quotations and reservation administration according to agency procedures.",
              },
              {
                title: "PNR & Reservation Administration",
                body: "Assist with Passenger Name Record (PNR) administration, reservation updates, booking documentation and approved follow-up activities through appropriately trained personnel.",
              },
              {
                title: "GDS Queue & Ticketing Deadline Support",
                body: "Subject to specialist staffing and approved system access, monitor designated reservation queues, identify pending ticketing deadlines and escalate outstanding actions.",
              },
              {
                title: "Ticket Servicing & Schedule Changes",
                body: "Qualified personnel can support authorized ticket servicing, schedule-change workflows and approved reservation amendments according to applicable fare rules and agency procedures.",
              },
              {
                title: "Refund & Exchange Administration",
                body: "Assist with refund requests, supporting documentation, exchange inquiries and customer communications. Transaction execution requires appropriate authorization and qualified ticketing personnel.",
              },
              {
                title: "Specialist GDS Staffing",
                body: "Recruit and onboard travel professionals based on required GDS expertise, ticketing experience, operating hours and agency-specific responsibilities.",
              },
            ].map((card) => (
              <div key={card.title} className="rounded-xl border border-line bg-surface p-6">
                <h3 className="text-sm font-semibold text-ink">{card.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{card.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-xs text-ink-muted max-w-3xl">
            Specialist GDS workflows, ticket issuance, exchanges, reissues, voids and refunds are subject to personnel qualifications, system permissions and explicit client authorization. Guest Squad does not represent itself as an independent airline ticket issuer or accredited travel agency.
          </p>
        </div>
      </section>

      {/* Section 9 — Technology */}
      <section id="travel-technology" className="border-y border-line bg-ink">
        <div className="container grid gap-0 lg:grid-cols-[1fr_1fr]">
          <div className="flex flex-col justify-center py-14 pr-10">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Your Technology. Our People.</p>
            <h2 className="text-3xl font-medium leading-tight text-paper">GDS, Travel Reservation &amp; Management Systems</h2>
            <p className="mt-4 text-sm leading-relaxed text-paper/65">
              Guest Squad works within your existing travel reservation systems, agency management platforms and communication tools, allowing you to retain your current technology and approved operational workflows.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-paper/65">
              Our teams are onboarded according to required system access, workflow complexity and personnel qualifications.
            </p>
            <p className="mt-6 text-xs text-paper/35">
              Platform availability and supported workflows are subject to system access, operational requirements, agent qualifications and onboarding assessment.
            </p>
          </div>
          <div className="border-l border-line/30 py-14 pl-10">
            <div className="flex flex-col gap-6">
              <div>
                <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-paper/50">Global Distribution Systems (GDS)</h3>
                <div className="grid grid-cols-3 gap-3">
                  {["Amadeus", "Sabre", "Travelport"].map((p) => (
                    <div key={p} className="flex h-12 items-center justify-center rounded-lg border border-line/30 bg-paper/5 px-3 text-sm font-medium text-paper/80">
                      {p}
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-xs text-paper/40">Qualified personnel may support approved flight searches, reservation administration, queue monitoring and ticket servicing according to authorized GDS access and agency procedures.</p>
              </div>
              <div>
                <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-paper/50">Travel Management &amp; Itinerary Platforms</h3>
                <div className="grid grid-cols-3 gap-3">
                  {["TravelJoy", "Travefy", "TravelWorks", "Traveltek", "SAP Concur", "Custom Platforms"].map((p) => (
                    <div key={p} className="flex h-12 items-center justify-center rounded-lg border border-line/30 bg-paper/5 px-3 text-sm font-medium text-paper/80 text-center leading-tight">
                      {p}
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-xs text-paper/40">Support booking records, itinerary administration, customer documentation, supplier confirmations and account-specific workflows within approved travel management systems.</p>
              </div>
              <div>
                <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-paper/50">CRM &amp; Communication Systems</h3>
                <div className="grid grid-cols-3 gap-3">
                  {["HubSpot", "Salesforce", "Zendesk", "WhatsApp", "Email", "Telephone"].map((p) => (
                    <div key={p} className="flex h-12 items-center justify-center rounded-lg border border-line/30 bg-paper/5 px-3 text-sm font-medium text-paper/80">
                      {p}
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-xs text-paper/40">Manage approved customer inquiries, quotation follow-ups, traveler communications, support tickets and operational records using your existing communication tools.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 10 — Delivery models */}
      <section id="travel-outsourcing-plans" className="py-16 md:py-22 bg-surface">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Flexible Travel Outsourcing</p>
            <h2 className="text-3xl font-medium leading-tight text-ink md:text-4xl">Managed Travel Operations &amp; Dedicated Staffing</h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Choose a managed travel operations desk or dedicated remote travel professionals based on your reservation volumes, operating hours, specialist requirements and internal staffing arrangements.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            <div className="rounded-xl border border-line bg-paper p-7 flex flex-col">
              <h3 className="text-base font-semibold text-gold-dark">Fully Managed Travel Operations</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                An outsourced travel operations desk managed by Guest Squad, with staffing, supervision, quality assurance and coverage aligned to your business requirements.
              </p>
              <ul className="mt-4 flex flex-col gap-2 flex-1">
                {[
                  "Shared or dedicated operations agents",
                  "Reservation and traveler support",
                  "Operational supervision",
                  "Documented procedures",
                  "Quality assurance and reporting",
                  "Escalation management",
                  "Flexible coverage arrangements",
                ].map((b) => (
                  <li key={b} className="text-sm text-ink-soft before:mr-2 before:text-gold-dark before:content-['✓']">{b}</li>
                ))}
              </ul>
              <div className="mt-6">
                <TravelDiscoveryCta
                  service="travel-agencies"
                  label="Request Managed Operations"
                  className="inline-flex h-10 items-center justify-center rounded-md border border-gold-dark px-5 text-sm font-medium text-gold-dark transition-colors hover:bg-gold-dark hover:text-paper"
                  ctaLocation="managed-operations-cta"
                />
              </div>
            </div>
            <div className="rounded-xl border border-line bg-paper p-7 flex flex-col">
              <h3 className="text-base font-semibold text-gold-dark">Dedicated Remote Travel Staffing</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                Remote travel professionals recruited and onboarded according to your agency&rsquo;s operational and specialist requirements.
              </p>
              <ul className="mt-4 flex flex-col gap-2 flex-1">
                {[
                  "Travel reservation agents",
                  "Remote travel consultants",
                  "Qualified air ticketing specialists",
                  "GDS support personnel",
                  "Traveler support agents",
                  "Back-office coordinators",
                  "Corporate travel support agents",
                ].map((b) => (
                  <li key={b} className="text-sm text-ink-soft before:mr-2 before:text-gold-dark before:content-['✓']">{b}</li>
                ))}
              </ul>
              <div className="mt-6">
                <TravelDiscoveryCta
                  service="travel-agencies"
                  label="Request Dedicated Staffing"
                  className="inline-flex h-10 items-center justify-center rounded-md border border-gold-dark px-5 text-sm font-medium text-gold-dark transition-colors hover:bg-gold-dark hover:text-paper"
                  ctaLocation="dedicated-staffing-cta"
                />
              </div>
            </div>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-line bg-paper p-5 text-center">
              <h3 className="text-sm font-semibold text-gold-dark">After-Hours Coverage</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">Extend reservation and traveler assistance into evenings, overnight hours, weekends and holidays.</p>
            </div>
            <div className="rounded-xl border border-line bg-paper p-5 text-center">
              <h3 className="text-sm font-semibold text-gold-dark">Overflow Support</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">Add operational capacity during peak booking seasons, promotional campaigns and periods of increased demand.</p>
            </div>
            <div className="rounded-xl border border-line bg-paper p-5 text-center">
              <h3 className="text-sm font-semibold text-gold-dark">Full 24/7 Operations</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">Maintain agreed reservation, traveler communication and administrative coverage across different time zones.</p>
            </div>
          </div>
          <p className="mt-6 text-sm leading-relaxed text-ink-muted max-w-3xl">
            Pricing is tailored to your operating hours, reservation volumes, workflow complexity, language requirements, specialist GDS qualifications and preferred staffing model. Shared coverage and dedicated staffing options are available based on your operational needs. Specialist ticketing services may require a different commercial arrangement from general reservations and customer support.
          </p>
        </div>
      </section>

      {/* Section 11 — NEW Operational accountability */}
      <section id="operational-accountability" className="py-16 md:py-22">
        <div className="container">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">More Than Remote Staffing</p>
            <h2 className="text-3xl font-medium leading-tight text-ink md:text-4xl">Managed Travel Operations With Accountability</h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Our managed operations model is designed around documented responsibilities, approved procedures and operational visibility, helping travel businesses maintain control while outsourcing selected functions.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-line bg-surface p-6">
              <FileText className="h-6 w-6 text-gold-dark mb-3" aria-hidden="true" />
              <h3 className="text-sm font-semibold text-ink">Documented Travel Operating Procedures</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">Booking rules, approved fare and quotation procedures, supplier workflows, service responsibilities and escalation requirements are documented during onboarding.</p>
            </div>
            <div className="rounded-xl border border-line bg-surface p-6">
              <Users className="h-6 w-6 text-gold-dark mb-3" aria-hidden="true" />
              <h3 className="text-sm font-semibold text-ink">Operational Supervision</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">Defined service oversight, staffing arrangements and escalation workflows support consistent operational delivery.</p>
            </div>
            <div className="rounded-xl border border-line bg-surface p-6">
              <Shield className="h-6 w-6 text-gold-dark mb-3" aria-hidden="true" />
              <h3 className="text-sm font-semibold text-ink">Quality Assurance &amp; Reporting</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">Agreed reporting and quality checks provide visibility into customer communications, reservation activity, pending requests, booking accuracy and operational exceptions.</p>
            </div>
            <div className="rounded-xl border border-line bg-surface p-6">
              <Lock className="h-6 w-6 text-gold-dark mb-3" aria-hidden="true" />
              <h3 className="text-sm font-semibold text-ink">Controlled Access &amp; Traveler Information Handling</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">System permissions and traveler information handling are aligned with approved responsibilities. Specialist ticketing and payment-related activities require appropriate authorization.</p>
            </div>
          </div>
          <p className="mt-6 text-sm leading-relaxed text-ink-muted max-w-3xl">
            Reporting can be configured around agreed service metrics, including inquiry volumes, booking activity, quotation follow-ups, reservation accuracy, pending confirmations, escalated incidents and ticketing workflow exceptions.
          </p>
        </div>
      </section>

      {/* Section 12 — Pilot */}
      <section id="travel-operations-pilot" className="py-16 md:py-22 bg-surface">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Getting Started</p>
            <h2 className="text-3xl font-medium leading-tight text-ink md:text-4xl">Start With a Two-Week Travel Operations Pilot</h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Evaluate outsourced reservations, traveler support or back-office services through a structured pilot with agreed operating procedures, coverage requirements and performance evaluation criteria.
            </p>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { n: "01", title: "Understand Your Travel Business", body: "Review your travel products, customer segments, reservation volumes, operating hours, ticketing requirements and operational challenges." },
              { n: "02", title: "Configure Your Workflows", body: "Document booking rules, supplier procedures, sales workflows, system permissions, ticketing responsibilities and escalation protocols." },
              { n: "03", title: "Train Your Operations Team", body: "Prepare agents on your brand, travel products, reservation systems and approved service standards. Validate specialist qualifications where required." },
              { n: "04", title: "Launch & Evaluate Your Two-Week Pilot", body: "Evaluate communication quality, reservation accuracy, workflow performance and agreed service coverage before expanding the engagement." },
            ].map((step) => (
              <div key={step.n} className="rounded-xl border border-line bg-paper p-6">
                <p className="text-2xl font-semibold text-gold-dark">{step.n}</p>
                <h3 className="mt-2 text-base font-medium text-ink">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{step.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <TravelDiscoveryCta
              service="travel-agencies"
              label="Discuss Your Two-Week Pilot"
              className="inline-flex h-11 items-center justify-center rounded-md bg-gold-dark px-6 text-sm font-medium text-paper transition-opacity hover:opacity-90"
              ctaLocation="pilot-cta"
            />
            <p className="mt-3 text-xs text-ink-muted">Pilot scope, staffing requirements, commercial terms and evaluation criteria are agreed before launch.</p>
          </div>
        </div>
      </section>

      {/* Section 13 — FAQs */}
      <section id="travel-agency-faqs" className="py-16 md:py-22">
        <div className="container">
          <div className="grid gap-10 lg:grid-cols-[1fr_320px] lg:items-start">
            <div className="rounded-xl border border-line bg-paper p-7">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Frequently Asked Questions</p>
              <h2 className="text-2xl font-medium text-ink">Travel Agency &amp; Air Ticketing Outsourcing FAQs</h2>
              <div className="mt-6">
                <FaqAccordion items={FAQS} defaultOpenCount={1} />
              </div>
            </div>
            <div id="contact-travel-team" className="rounded-xl border border-line/20 bg-ink p-7 h-fit lg:sticky lg:top-8">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-gold-dark mb-2">Next Step</p>
              <h3 className="text-xl font-medium text-paper mb-3">Let&rsquo;s Build Your Travel Operations Team</h3>
              <p className="text-sm leading-relaxed text-paper/70 mb-5">
                Discuss your booking volumes, operating hours and outsourcing requirements with our team.
              </p>
              <TravelDiscoveryCta
                service="travel-agencies"
                label="Request an Outsourcing Quote"
                className="flex w-full items-center justify-center rounded-md bg-gold-dark px-5 py-2.5 text-sm font-medium text-paper transition-opacity hover:opacity-90"
                ctaLocation="faq-sidebar-primary"
              />
              <div className="mt-3">
                <TravelDiscoveryCta
                  service="travel-agencies"
                  label="Book a Discovery Call"
                  className="flex w-full items-center justify-center rounded-md border border-paper/20 px-5 py-2.5 text-sm font-medium text-paper/80 transition-opacity hover:opacity-90"
                  ctaLocation="faq-sidebar-secondary"
                />
              </div>
              <div className="mt-6 border-t border-line/20 pt-5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-paper/40 mb-3">Related Services</p>
                <div className="flex flex-col gap-2">
                  <a href="/travel/services/airline-operations" className="flex items-center gap-1.5 text-sm text-gold-dark underline underline-offset-2 hover:opacity-80">Airline Operations</a>
                  <a href="/travel/services/tours-activities" className="flex items-center gap-1.5 text-sm text-gold-dark underline underline-offset-2 hover:opacity-80">Tours &amp; Activities</a>
                  <a href="/travel/services/ground-transportation" className="flex items-center gap-1.5 text-sm text-gold-dark underline underline-offset-2 hover:opacity-80">Ground Transportation</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 14 — Final CTA */}
      <section className="bg-ink py-16 md:py-20">
        <div className="container text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Your Travel Business. Our Operational Support.</p>
          <h2 className="text-3xl font-medium leading-tight text-paper md:text-4xl">
            Build Your Outsourced Travel Operations Team
          </h2>
          <p className="mt-3 max-w-2xl mx-auto text-base leading-relaxed text-paper/65">
            Whether you need after-hours traveler support, additional reservation capacity, qualified ticketing personnel or a fully managed travel operations desk, Guest Squad can help configure an outsourcing solution around your agency&rsquo;s requirements.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <TravelDiscoveryCta
              service="travel-agencies"
              label="Get Your Customized Outsourcing Quote"
              className="inline-flex h-11 items-center justify-center rounded-md bg-gold-dark px-6 text-sm font-medium text-paper transition-opacity hover:opacity-90"
              ctaLocation="final-cta-primary"
            />
            <TravelDiscoveryCta
              service="travel-agencies"
              label="Book a Discovery Call"
              className="inline-flex h-11 items-center justify-center rounded-md border border-paper/20 px-6 text-sm font-medium text-paper/80 transition-opacity hover:opacity-90"
              ctaLocation="final-cta-secondary"
            />
          </div>
          <p className="mt-4 text-xs text-paper/40">Your brand. Your systems. Flexible human-led operations.</p>
        </div>
      </section>
    </>
  );
}
