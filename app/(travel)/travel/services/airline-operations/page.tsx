import type { Metadata } from "next";
import Image from "next/image";
import { ShieldCheck, BadgeCheck, GitBranch, GraduationCap, BarChart2, RefreshCw, Users, CalendarCheck, TrendingUp, AlertTriangle, Star, FolderOpen } from "lucide-react";
import { buildMetadata, breadcrumbSchema, compactOrganizationSchema, faqSchema } from "@/lib/seo";
import { TravelDiscoveryCta } from "@/components/site/travel-discovery-cta";
import { JsonLd } from "@/components/site/json-ld";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { ServicePageViewTracker } from "@/components/site/service-page-view-tracker";
import { SITE } from "@/lib/site-data";

const PATH = "/travel/services/airline-operations";

export const metadata: Metadata = buildMetadata({
  title: "Airline & Aviation Customer Operations Outsourcing | Guest Squad",
  description:
    "Outsource airline reservations, passenger support and private jet charter sales. Managed aviation contact center services and dedicated remote staffing.",
  path: PATH,
  ogImage: `${SITE.url}/images/travel/av-hero.jpg`,
  ogImageAlt: "Guest Squad outsourced airline reservations, passenger support and private aviation charter sales operations.",
});

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SITE.url}${PATH}#service`,
  name: "Airline & Aviation Customer Operations Outsourcing",
  serviceType: "Outsourced Airline Reservations, Passenger Support and Private Aviation Charter Sales",
  category: "Airline & Aviation Customer Operations Outsourcing",
  description: "Outsourced airline reservations administration, passenger customer support, private aviation charter sales assistance and back-office operations for airline and aviation businesses.",
  url: `${SITE.url}${PATH}`,
  provider: { "@id": `${SITE.url}/#organization` },
  brand: { "@id": `${SITE.url}/#organization` },
  audience: [
    { "@type": "BusinessAudience", audienceType: "Commercial airlines" },
    { "@type": "BusinessAudience", audienceType: "Regional airlines" },
    { "@type": "BusinessAudience", audienceType: "Private jet operators" },
    { "@type": "BusinessAudience", audienceType: "Air charter brokerages" },
    { "@type": "BusinessAudience", audienceType: "Aircraft management companies" },
    { "@type": "BusinessAudience", audienceType: "Business aviation organizations" },
    { "@type": "BusinessAudience", audienceType: "FBO and executive aviation service businesses" },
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
  name: "Airline & Aviation Customer Operations Outsourcing | Guest Squad",
  description: "Outsource airline reservations, passenger support and private jet charter sales. Managed aviation contact center services and dedicated remote staffing.",
  isPartOf: { "@id": `${SITE.url}/#website` },
  about: { "@id": `${SITE.url}${PATH}#service` },
  dateModified: "2026-12-15",
};

const FAQS = [
  {
    q: "What is airline operations outsourcing?",
    a: "Airline customer operations outsourcing allows airlines to delegate selected passenger service, reservation administration, customer communication and back-office functions to an external operations team working within approved systems and procedures.",
  },
  {
    q: "What aviation businesses does Guest Squad support?",
    a: "Guest Squad's services are designed for commercial and regional airlines, private jet operators, air charter brokerages, aircraft management companies and business aviation organizations seeking outsourced customer and administrative operations support.",
  },
  {
    q: "Is Guest Squad an airline or aircraft operator?",
    a: "No. Guest Squad is a B2B travel operations outsourcing provider. We support agreed customer-facing, commercial and administrative functions rather than operating aircraft, selling flights independently or performing regulated flight operations.",
  },
  {
    q: "Can Guest Squad provide an outsourced airline contact center?",
    a: "Managed airline contact center services can be configured around passenger inquiries, approved customer communications, reservation assistance, customer case administration and agreed coverage requirements.",
  },
  {
    q: "Can outsourced agents handle airline reservations?",
    a: "Authorized reservation support may include flight inquiries, passenger booking records, reservation confirmations, permitted booking amendments and approved administrative workflows, subject to access and personnel qualifications.",
  },
  {
    q: "Can your agents issue or reissue airline tickets?",
    a: "Specialist ticket issuance, exchanges, reissues and refund transactions require appropriate qualifications, system permissions and explicit client authorization. These activities are assessed separately and are not assumed as part of general customer support.",
  },
  {
    q: "Can you support passengers during irregular operations?",
    a: "Guest Squad can provide agreed passenger communication capacity, customer case administration, approved status updates and authorized reservation assistance during irregular operations. Operational control and safety decisions remain with designated aviation personnel.",
  },
  {
    q: "Can your agents handle baggage inquiries and passenger claims?",
    a: "Our teams can record baggage-related inquiries, administer customer cases, collect approved supporting information and communicate authorized status updates or escalation instructions.",
  },
  {
    q: "Can you support ancillary services and special service requests?",
    a: "Approved ancillary service inquiries and Special Service Request administration may be supported according to airline policies, authorized system access and agreed personnel responsibilities.",
  },
  {
    q: "Can Guest Squad handle private jet charter sales inquiries?",
    a: "Our teams can support charter inquiry qualification, authorized aircraft availability requests, approved quotation preparation, customer follow-ups and commercial administration according to your organization's procedures.",
  },
  {
    q: "Can we hire a dedicated air charter broker assistant?",
    a: "Dedicated remote personnel can be recruited for charter sales administration, lead qualification, quotation support, customer communication and CRM workflows, subject to qualification and onboarding requirements.",
  },
  {
    q: "Do you provide VIP and executive aviation customer support?",
    a: "Guest Squad can provide brand-aligned executive client communications, approved itinerary assistance, passenger preference administration and agreed concierge coordination workflows.",
  },
  {
    q: "Can your teams work with Amadeus Altéa, SabreSonic or Navitaire?",
    a: "Support for airline passenger service and reservation platforms is assessed during discovery. System compatibility depends on client-authorized access, personnel qualifications, technical requirements and onboarding.",
  },
  {
    q: "Can your agents work with Avinode or FL3XX?",
    a: "Business aviation platform support may be configured around approved charter inquiry, quotation and customer administration workflows, subject to technical assessment, authorized access and agent training.",
  },
  {
    q: "How do you protect passenger and client information?",
    a: "Confidentiality requirements, role-based access permissions, approved systems and data-handling procedures are defined according to the engagement scope. Appropriate contractual, technical and operational controls must be agreed before deployment.",
  },
  {
    q: "Do you provide after-hours and 24/7 aviation support?",
    a: "Business-hours, after-hours, overnight, overflow and full 24/7 customer operations coverage can be configured according to agreed staffing, service continuity and operational requirements.",
  },
  {
    q: "How much does airline and aviation outsourcing cost?",
    a: "Pricing depends on contact volumes, coverage hours, workflow complexity, charter sales responsibilities, language requirements, personnel qualifications, technology access, security requirements and the selected delivery model.",
  },
  {
    q: "Can we start with a pilot or limited deployment?",
    a: "A limited pilot or controlled deployment can be arranged where appropriate to the operational scope. Security assessments, qualifications, system permissions, commercial terms and evaluation criteria must be agreed before implementation.",
  },
];

export default function AirlineOperationsPage() {
  return (
    <>
      <ServicePageViewTracker serviceName="travel-airline-operations" />
      <JsonLd
        data={[
          compactOrganizationSchema(),
          serviceJsonLd,
          webPageJsonLd,
          breadcrumbSchema([
            { name: "Home", path: "/", noLink: true },
            { name: "Travel", path: "/travel" },
            { name: "Airline & Aviation", path: PATH },
          ]),
          faqSchema(FAQS),
        ]}
      />

      <Breadcrumbs
        items={[
          { name: "Home", path: "/", noLink: true },
          { name: "Travel", path: "/travel" },
          { name: "Airline & Aviation", path: PATH },
        ]}
      />

      {/* Section 1 — Hero */}
      <section id="hero" className="relative grid min-h-[560px] bg-ink lg:grid-cols-2">
        <div className="flex flex-col justify-center px-6 py-20 md:px-12 lg:py-28 xl:px-16">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
            Commercial &amp; Private Aviation
          </p>
          <h1 className="text-4xl font-bold leading-tight text-paper md:text-5xl lg:text-6xl">
            Airline &amp; Aviation Customer Operations Outsourcing
          </h1>
          <p className="mt-4 text-xl font-medium text-gold-dark/80 md:text-2xl">
            Capture more charter opportunities. Support passengers around the clock. Extend your operational capacity.
          </p>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-paper/70">
            Guest Squad provides outsourced airline reservations, passenger support, private aviation charter sales assistance and dedicated remote operations personnel.
          </p>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-paper/55">
            Our human-led teams work within your brand standards, authorized systems and approved operating procedures, providing structured customer and commercial operations support.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <TravelDiscoveryCta
              service="airline-operations"
              label="Get an Outsourcing Quote"
              className="inline-flex h-11 items-center justify-center rounded-md bg-gold-dark px-6 text-sm font-medium text-paper transition-opacity hover:opacity-90"
              ctaLocation="hero-primary"
            />
            <TravelDiscoveryCta
              service="airline-operations"
              label="Book a Consultation"
              className="inline-flex h-11 items-center justify-center rounded-md border border-paper/20 px-6 text-sm font-medium text-paper/80 transition-opacity hover:opacity-90"
              ctaLocation="hero-secondary"
            />
          </div>
          <div className="mt-6 flex flex-wrap gap-4">
            {["24/7 Operational Coverage", "White-Label Delivery", "Structured Service Governance"].map((item) => (
              <span key={item} className="flex items-center gap-1.5 text-xs text-paper/50">
                <span className="h-1 w-1 rounded-full bg-gold-dark" />
                {item}
              </span>
            ))}
          </div>
        </div>
        <div className="relative min-h-[300px] lg:min-h-0">
          <Image
            src="/images/travel/av-hero.jpg"
            alt="Premium private jet at dawn outside executive aviation terminal"
            fill
            className="object-cover"
            sizes="(max-width: 1023px) 100vw, 50vw"
            priority
          />
        </div>
      </section>

      {/* Section 2 — Introduction */}
      <section id="aviation-operations-outsourcing" className="py-16 md:py-22">
        <div className="container">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div className="overflow-hidden rounded-xl">
              <Image
                src="/images/travel/av-fbo-interior.jpg"
                alt="Luxury FBO terminal interior overlooking aircraft on the apron"
                width={700}
                height={480}
                className="h-[480px] w-full object-cover rounded-xl"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">An Extension of Your Aviation Business</p>
              <h2 className="text-3xl font-medium leading-tight text-ink md:text-4xl">
                Outsourced Customer Operations for Airlines &amp; Aviation Businesses
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-soft">
                Airline and aviation businesses operate in an environment where responsiveness, discretion, operational consistency and customer communication are essential. Passenger inquiries, reservation changes, charter quotation requests and administrative workloads require continuous attention, particularly during peak travel periods and irregular operations.
              </p>
              <p className="mt-3 text-base leading-relaxed text-ink-soft">
                Guest Squad provides managed customer operations and dedicated remote personnel to support agreed passenger-facing, commercial and administrative workflows. Our delivery model is structured around your brand standards, authorized systems, documented responsibilities and service governance requirements, allowing your internal teams to focus on their core aviation responsibilities.
              </p>
              <ul className="mt-6 flex flex-col gap-3">
                {[
                  "Extend passenger communication and reservation support capacity.",
                  "Capture charter inquiries outside regular operating hours.",
                  "Follow up on qualified charter sales opportunities.",
                  "Provide additional customer support during travel disruptions.",
                  "Reduce repetitive reservation and administrative workloads.",
                  "Maintain consistent brand-aligned passenger communications.",
                  "Establish documented operational responsibilities.",
                  "Improve visibility through agreed quality assurance and reporting.",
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

      {/* Section 3 — Aviation businesses */}
      <section id="aviation-businesses" className="py-16 md:py-22 bg-surface">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Commercial &amp; Business Aviation Sectors</p>
            <h2 className="text-3xl font-medium leading-tight text-ink md:text-4xl">Airline &amp; Aviation Businesses We Support</h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Our outsourcing services are structured around the customer operations, commercial and administrative requirements of aviation businesses, from commercial airlines to private jet operators and aircraft management companies.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { img: "/images/travel/av-commercial.jpg", alt: "Commercial aircraft at international airport terminal at sunset", title: "Commercial & Regional Airlines", body: "Support passenger communications, reservation administration, customer contact center operations, group booking assistance and approved disruption-related workflows." },
              { img: "/images/travel/av-private-dusk.jpg", alt: "Premium private jet at dusk on illuminated airport apron", title: "Private Jet & Air Charter Operators", body: "Extend charter inquiry handling, approved quotation assistance, client communication, VIP passenger support and after-hours commercial coverage." },
              { img: "/images/travel/av-charter-lounge.jpg", alt: "Aviation executives in private terminal lounge discussing charter operations", title: "Air Charter Brokerages", body: "Support charter sales teams with lead qualification, authorized aircraft availability inquiries, quotation administration, prospect follow-ups and CRM workflows." },
              { img: "/images/travel/av-hangar.jpg", alt: "Business aviation fleet inside a modern aircraft hangar", title: "Aircraft Management Companies", body: "Provide dedicated remote personnel for client communications, administrative coordination, customer records and approved non-regulated commercial workflows." },
              { img: "/images/travel/av-interior.jpg", alt: "Premium private jet interior with luxury leather seating and bespoke cabinetry", title: "Business Aviation & Corporate Flight Departments", body: "Assist with executive client communications, approved itinerary administration, customer requests and non-regulated administrative coordination." },
              { img: "/images/travel/av-cta.jpg", alt: "Premium private jet on reflective apron at golden hour", title: "FBO & Executive Aviation Service Providers", body: "Support approved customer inquiry handling, arrival information, client communications and concierge coordination for executive aviation service businesses." },
            ].map((card) => (
              <div key={card.title} className="overflow-hidden rounded-xl border border-line bg-paper">
                <Image
                  src={card.img}
                  alt={card.alt}
                  width={600}
                  height={160}
                  className="h-40 w-full object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1023px) 50vw, 33vw"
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

      {/* Section 4 — Core services */}
      <section id="aviation-capabilities" className="py-16 md:py-22">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Our Aviation Capabilities</p>
            <h2 className="text-3xl font-medium leading-tight text-ink md:text-4xl">
              Airline Reservations, Passenger Support &amp; Aviation Outsourcing Services
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Guest Squad provides structured support across airline customer communications, reservations, private aviation charter sales and approved administrative workflows, complementing your internal aviation teams.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: <Users className="h-4 w-4 text-gold-dark" />,
                title: "Airline Contact Center & Passenger Support",
                body: "Provide brand-aligned telephone, email, live chat and approved messaging support for airline passenger inquiries and customer service workflows.",
                items: ["Passenger inquiry handling", "Pre-departure assistance", "Approved baggage policy information", "Special service request intake", "Reservation status assistance", "Post-flight customer communications", "Customer case administration"],
              },
              {
                icon: <CalendarCheck className="h-4 w-4 text-gold-dark" />,
                title: "Airline Reservations & Authorized Booking Support",
                body: "Assist with approved flight reservation inquiries, passenger booking records, group reservations and authorized booking administration within existing airline systems.",
                items: ["Flight reservation inquiries", "Passenger booking record administration", "Reservation confirmation follow-ups", "Approved booking amendments", "Cancellation request administration", "Group and corporate reservations", "Authorized ticket servicing assistance, subject to qualification"],
              },
              {
                icon: <TrendingUp className="h-4 w-4 text-gold-dark" />,
                title: "Private Jet Charter Sales Support",
                body: "Extend the capacity of your charter sales team through professional inquiry qualification, approved quotation preparation and structured commercial support.",
                items: ["Charter lead qualification", "Aircraft availability inquiry coordination", "Approved quotation assistance", "Broker and operator communications", "Sales follow-ups", "Prospect and CRM administration"],
              },
              {
                icon: <AlertTriangle className="h-4 w-4 text-gold-dark" />,
                title: "Airline Disruption & IROPS Customer Support",
                body: "Provide additional passenger communication capacity during irregular operations, helping customers remain informed while authorized aviation teams manage the disruption.",
                items: ["Passenger notification support", "Approved flight status updates", "Schedule change communications", "Authorized rebooking assistance", "Refund and claims request intake", "Customer case administration", "Escalation to designated personnel"],
              },
              {
                icon: <Star className="h-4 w-4 text-gold-dark" />,
                title: "VIP & Executive Aviation Client Services",
                body: "Support premium client experiences through discreet, professional and personalized communication aligned with your organization's service standards.",
                items: ["VIP client communications", "Passenger preference administration", "Approved itinerary assistance", "Authorized concierge coordination", "Pre-departure information", "After-hours executive client support"],
              },
              {
                icon: <FolderOpen className="h-4 w-4 text-gold-dark" />,
                title: "Aviation Back-Office Outsourcing",
                body: "Reduce administrative workloads through structured support for approved commercial and passenger service processes.",
                items: ["Customer and reservation records", "Documentation administration", "Refund and claims intake", "Customer case management", "Approved commercial workflows", "Reservation quality checks", "Pending inquiry administration"],
              },
            ].map((card) => (
              <article key={card.title} className="rounded-xl border border-line bg-surface p-6">
                <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-gold-dark/10">{card.icon}</div>
                <h3 className="text-sm font-semibold text-ink">{card.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{card.body}</p>
                <ul className="mt-4 flex flex-col gap-1.5">
                  {card.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-ink-soft">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gold-dark/70" />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mt-6 text-xs text-ink-muted border-t border-line pt-5 max-w-3xl">
            All specialist booking, ticketing and passenger workflows operate within client-authorized systems and agreed procedures. Guest Squad does not provide flight dispatch, aircraft operational control, flight planning, crew scheduling decisions, airworthiness determinations or independent regulated aviation activities.
          </p>
        </div>
      </section>

      {/* Section 5 — Mid-page CTA */}
      <section id="outsourcing-quote" className="bg-ink py-14">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Structured Aviation Operations Support</p>
            <h2 className="mt-3 text-3xl font-bold leading-tight text-paper md:text-4xl">
              Need More Passenger Support or Charter Sales Capacity?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-paper/70">
              Tell us about your passenger volumes, charter inquiries, operational requirements and coverage needs. We&rsquo;ll develop a proposed outsourcing model aligned with your aviation business.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <TravelDiscoveryCta
                service="airline-operations"
                label="Get My Outsourcing Quote"
                className="inline-flex h-11 items-center justify-center rounded-md bg-gold-dark px-6 text-sm font-medium text-paper transition-opacity hover:opacity-90"
                ctaLocation="mid-page-primary"
              />
              <TravelDiscoveryCta
                service="airline-operations"
                label="Discuss Your Requirements"
                className="inline-flex h-11 items-center justify-center rounded-md border border-paper/20 px-6 text-sm font-medium text-paper/80 transition-opacity hover:opacity-90"
                ctaLocation="mid-page-secondary"
              />
            </div>
            <p className="mt-5 text-xs text-paper/40">Passenger operations · Charter sales · Dedicated staffing · Service governance</p>
          </div>
        </div>
      </section>

      {/* Section 6 — Airline reservations workflows */}
      <section id="airline-reservations-workflows" className="py-16 md:py-22">
        <div className="container">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Authorized Airline Reservation Support</p>
            <h2 className="text-3xl font-medium leading-tight text-ink md:text-4xl">Airline Reservations &amp; Passenger Service Workflows</h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Airline reservations and passenger services involve structured workflows that require accurate customer information, approved system access and clearly defined authorization boundaries. Guest Squad can support selected reservations and passenger service responsibilities according to your airline&rsquo;s operational requirements, personnel qualifications and approved procedures.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "Flight Reservation Inquiries", body: "Provide approved information about flight schedules, availability, fares and reservation requirements using authorized airline systems and information sources." },
              { title: "Passenger Name Record Administration", body: "Assist with Passenger Name Record (PNR) administration, approved customer information updates and authorized reservation record workflows." },
              { title: "Reservation Confirmation & Status Assistance", body: "Communicate booking confirmations, approved reservation status information and relevant customer instructions." },
              { title: "Authorized Ticket Servicing Assistance", body: "Support permitted ticket servicing administration, booking amendments and cancellation requests through appropriately qualified personnel and authorized procedures. Specialist transactions require explicit approval." },
              { title: "Ancillary Service Support", body: "Assist passengers with approved seat selection information, baggage options, supplementary services and applicable ancillary service inquiries." },
              { title: "Special Service Request Administration", body: "Record Special Service Requests (SSR), communicate approved passenger requirements and escalate requests requiring specialist handling or authorization." },
              { title: "Group & Corporate Reservations", body: "Qualify group and corporate booking inquiries, collect reservation requirements and assist with approved group booking administration." },
              { title: "Refund & Claims Request Administration", body: "Collect approved customer information, record requests, administer supporting documentation and communicate authorized case status updates." },
            ].map((w) => (
              <div key={w.title} className="flex items-start gap-4 rounded-xl border border-line bg-surface p-5">
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-gold-dark" />
                <div>
                  <h3 className="text-sm font-semibold text-ink">{w.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{w.body}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Capability levels */}
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            <div className="rounded-xl border border-line bg-paper p-6">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark">Level 1</p>
              <h3 className="text-sm font-semibold text-ink">General Passenger Customer Support</h3>
              <p className="mt-2 text-xs text-ink-muted">Recommended initial airline service scope.</p>
              <ul className="mt-3 flex flex-col gap-1.5">
                {["Passenger inquiries", "Approved policy information", "Reservation status communication", "Customer case intake", "General pre-departure assistance", "Escalation coordination"].map((i) => (
                  <li key={i} className="text-sm text-ink-soft before:mr-2 before:text-gold-dark before:content-['✓']">{i}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-line bg-paper p-6">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark">Level 2</p>
              <h3 className="text-sm font-semibold text-ink">Authorized Reservation Administration</h3>
              <p className="mt-2 text-xs text-ink-muted">Subject to approved access, training and personnel qualifications.</p>
              <ul className="mt-3 flex flex-col gap-1.5">
                {["PNR administration", "Approved booking changes", "Special Service Request workflows", "Group reservation administration", "Authorized passenger reservation updates"].map((i) => (
                  <li key={i} className="text-sm text-ink-soft before:mr-2 before:text-gold-dark before:content-['✓']">{i}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-line bg-paper p-6">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark">Level 3</p>
              <h3 className="text-sm font-semibold text-ink">Specialist Ticket Servicing</h3>
              <p className="mt-2 text-xs text-ink-muted">Separately assessed engagement with appropriately qualified personnel required. Not assumed as part of general support.</p>
              <ul className="mt-3 flex flex-col gap-1.5">
                {["Ticket issuance", "Exchanges", "Reissues", "Refund transactions", "Specialist fare-related workflows"].map((i) => (
                  <li key={i} className="text-sm text-ink-soft before:mr-2 before:text-gold-dark before:content-['✓']">{i}</li>
                ))}
              </ul>
            </div>
          </div>
          <p className="mt-6 text-xs text-ink-muted max-w-3xl">
            Guest Squad does not claim independent airline ticketing authority, IATA accreditation, access to airline inventory or unrestricted authority to execute financial transactions. All specialist reservation and ticketing activities remain subject to client authorization, contractual responsibilities, system permissions and personnel qualifications.
          </p>
        </div>
      </section>

      {/* Section 7 — IROPS */}
      <section id="airline-irops-support" className="py-16 md:py-22 bg-surface">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Support When Passenger Demand Increases</p>
            <h2 className="text-3xl font-medium leading-tight text-ink md:text-4xl">Airline Disruption &amp; Irregular Operations Support</h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Irregular operations (IROPS) can generate significant increases in passenger inquiries, reservation requests and customer service workloads. Guest Squad can provide additional customer communication and approved administrative support during agreed coverage periods, helping passengers receive consistent information while your authorized airline personnel retain operational control.
            </p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "Flight Delay Communications", body: "Communicate airline-approved delay information, customer instructions and relevant service updates." },
              { title: "Flight Cancellation Assistance", body: "Provide approved information about cancellation procedures, available customer options and designated escalation channels." },
              { title: "Schedule Change Notifications", body: "Support authorized passenger communications concerning revised departure times, itinerary changes and other schedule updates." },
              { title: "Missed Connection Customer Assistance", body: "Record affected customer requests, communicate approved next steps and escalate cases requiring airline authorization." },
              { title: "Authorized Rebooking Support", body: "Assist with permitted reservation changes and rebooking administration through approved systems and appropriately qualified personnel." },
              { title: "Baggage Customer Case Administration", body: "Record baggage-related inquiries, administer customer cases and communicate approved status information or escalation instructions. Physical baggage handling or unrestricted tracing system access is not claimed." },
              { title: "Refund & Compensation Request Intake", body: "Collect required information, record passenger requests and communicate approved case status updates. Eligibility decisions and financial transactions remain with authorized personnel." },
              { title: "Disruption-Related Contact Center Overflow", body: "Provide agreed additional customer communication capacity during periods of increased passenger contact volumes." },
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
          <p className="mt-6 text-xs text-ink-muted max-w-3xl mx-auto text-center">
            Flight operations control, aircraft dispatch, safety decisions, emergency response, passenger compensation decisions and other regulated aviation responsibilities remain with appropriately authorized personnel. Guest Squad provides remote customer service and administrative assistance, not operational aviation control or emergency response.
          </p>
        </div>
      </section>

      {/* Section 8 — Private aviation charter sales */}
      <section id="private-aviation-charter-sales" className="border-y border-line/30 bg-ink">
        <div className="container grid gap-0 lg:grid-cols-2">
          <div className="relative min-h-[400px] lg:min-h-0">
            <Image
              src="/images/travel/av-interior.jpg"
              alt="Premium private jet interior with luxury leather seating and bespoke cabinetry"
              fill
              className="object-cover"
              sizes="(max-width: 1023px) 100vw, 50vw"
            />
          </div>
          <div className="flex flex-col justify-center px-6 py-14 md:px-10 lg:py-18 xl:px-14">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Private &amp; Business Aviation</p>
            <h2 className="text-3xl font-medium leading-tight text-paper md:text-4xl">
              Private Jet Charter Sales &amp; Broker Support
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-paper/65">
              Private aviation clients expect responsiveness, discretion and professional attention throughout the charter inquiry and reservation journey. Guest Squad provides outsourced charter sales administration and client communication support for private jet operators, charter brokers and business aviation companies.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {[
                { title: "Charter Inquiry Qualification", body: "Collect prospective customer requirements including routes, dates, passenger count, budget and aircraft preferences. Record qualified opportunities and escalate specialist requests to designated charter personnel." },
                { title: "Aircraft Availability Inquiry Coordination", body: "Support authorized aircraft availability searches and communications with approved operators or charter partners, including aircraft category and applicable empty-leg inquiries." },
                { title: "Charter Quotation Assistance", body: "Prepare and communicate approved charter quotations according to authorized pricing, commercial terms and operator information. Collect additional requirements and support approved alternative quotation workflows." },
                { title: "Broker & Operator Coordination", body: "Coordinate approved information requests, quotation records, pending supplier responses and administrative communications between charter brokers and aircraft operators." },
                { title: "Charter Sales Follow-Up & CRM Administration", body: "Follow up on outstanding quotations, inquiries and pending booking decisions according to agreed sales procedures. Maintain approved CRM records and escalate negotiations to authorized personnel." },
                { title: "Executive Client & Trip Administration", body: "Communicate approved itinerary details, passenger requirements, FBO information, arrival instructions and pre-flight arrangements. Support authorized concierge coordination and VIP passenger communication." },
              ].map((card) => (
                <div key={card.title} className="rounded-xl border border-line/30 bg-paper/5 p-4">
                  <h3 className="text-xs font-semibold text-gold-dark">{card.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-paper/60">{card.body}</p>
                </div>
              ))}
            </div>
            <div className="mt-6">
              <TravelDiscoveryCta
                service="airline-operations"
                label="Request Private Aviation Support"
                className="inline-flex h-10 items-center justify-center rounded-md border border-gold-dark/60 px-6 text-sm font-medium text-gold-dark transition-colors hover:border-gold-dark hover:bg-gold-dark/10"
                ctaLocation="private-aviation-section"
              />
            </div>
            <p className="mt-4 text-xs text-paper/35">
              Guest Squad does not act as an aircraft operator or independent charter broker. Flight feasibility, aircraft suitability, dispatch, flight planning, contract execution and other regulated responsibilities remain with authorized personnel.
            </p>
          </div>
        </div>
      </section>

      {/* Section 9 — Operational governance */}
      <section id="operational-accountability" className="py-16 md:py-22">
        <div className="container">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Control. Consistency. Accountability.</p>
            <h2 className="text-3xl font-medium leading-tight text-ink md:text-4xl">Managed Aviation Operations With Accountability</h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Our service delivery model is structured around clearly defined responsibilities, documented procedures, approved access permissions, agreed performance expectations and operational oversight. Guest Squad works with aviation businesses to establish service governance arrangements appropriate to the contracted customer, commercial and administrative responsibilities.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: <ShieldCheck className="h-5 w-5 text-gold-dark" />, title: "Confidentiality & Data Protection", body: "Service arrangements can incorporate confidentiality agreements, approved data-handling procedures, client-defined access requirements and role-based permissions appropriate to the contracted scope." },
              { icon: <BadgeCheck className="h-5 w-5 text-gold-dark" />, title: "Quality Assurance", body: "Establish documented quality assessment procedures, interaction reviews, reservation accuracy checks, performance feedback and corrective action processes aligned with agreed service requirements." },
              { icon: <GitBranch className="h-5 w-5 text-gold-dark" />, title: "Defined Escalation Frameworks", body: "Establish clear authorization boundaries, escalation ownership, exception-handling responsibilities and decision-making procedures for customer and administrative workflows." },
              { icon: <GraduationCap className="h-5 w-5 text-gold-dark" />, title: "Role-Specific Training", body: "Recruit, assess and train personnel according to your aviation products, passenger policies, authorized systems, customer communication standards and assigned responsibilities." },
              { icon: <BarChart2 className="h-5 w-5 text-gold-dark" />, title: "Performance Governance & Reporting", body: "Agree on service-level expectations, operational reporting requirements, performance indicators and structured service review arrangements." },
              { icon: <RefreshCw className="h-5 w-5 text-gold-dark" />, title: "Operational Continuity", body: "Define coverage requirements, staffing continuity, approved backup arrangements, shift handovers and pending case management according to the contracted scope." },
            ].map((gov) => (
              <div key={gov.title} className="rounded-xl border border-line bg-surface p-6">
                <div className="mb-3">{gov.icon}</div>
                <h3 className="text-sm font-semibold text-ink">{gov.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{gov.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-xl border border-line bg-paper p-6 max-w-3xl">
            <h3 className="text-sm font-semibold text-ink mb-2">Operational Knowledge Base</h3>
            <p className="text-sm leading-relaxed text-ink-soft">During onboarding, an operational knowledge base can be developed around your airline products, passenger service policies, baggage rules, reservation procedures, charter products, approved communication standards and escalation workflows. Personnel are trained against documented procedures and validated before assuming agreed operational responsibilities.</p>
          </div>
        </div>
      </section>

      {/* Section 10 — Technology */}
      <section id="aviation-reservation-systems" className="border-y border-line bg-ink">
        <div className="container grid gap-0 lg:grid-cols-[1fr_1fr]">
          <div className="flex flex-col justify-center py-14 pr-0 lg:pr-12">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Your Systems. Your Operational Control.</p>
            <h2 className="text-3xl font-medium leading-tight text-paper">Airline Reservation &amp; Aviation Management Systems</h2>
            <p className="mt-4 text-sm leading-relaxed text-paper/65">
              Guest Squad teams can be recruited, assessed and onboarded to support authorized workflows within existing passenger service, airline reservations, charter management and customer communication systems.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-paper/65">
              Technology requirements, personnel qualifications, data-access permissions and operational procedures are assessed before deployment.
            </p>
            <p className="mt-6 text-xs text-paper/35 leading-relaxed">
              The platforms shown are illustrative examples. Service compatibility depends on technical assessment, personnel qualifications, client-authorized access, platform permissions and onboarding requirements. No official platform partnerships, certifications or direct API integrations are claimed.
            </p>
          </div>
          <div className="border-t border-line/30 py-14 lg:border-l lg:border-t-0 lg:pl-12">
            <div className="flex flex-col gap-7">
              <div>
                <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-paper/50">Airline Passenger Service &amp; Reservation Systems</h3>
                <div className="grid grid-cols-3 gap-3">
                  {["Amadeus Altéa", "SabreSonic", "Navitaire"].map((p) => (
                    <div key={p} className="flex h-12 items-center justify-center rounded-lg border border-line/30 bg-paper/5 px-3 text-sm font-medium text-paper/80 text-center leading-tight">{p}</div>
                  ))}
                </div>
                <p className="mt-3 text-xs text-paper/40">Support may be configured around authorized reservation administration, passenger booking records, customer inquiries and approved passenger service workflows, subject to system permissions and personnel qualifications.</p>
              </div>
              <div>
                <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-paper/50">Business Aviation &amp; Charter Management Systems</h3>
                <div className="grid grid-cols-4 gap-3">
                  {["Avinode", "TripManager", "FL3XX", "Leon Software"].map((p) => (
                    <div key={p} className="flex h-12 items-center justify-center rounded-lg border border-line/30 bg-paper/5 px-3 text-sm font-medium text-paper/80 text-center leading-tight">{p}</div>
                  ))}
                </div>
                <p className="mt-3 text-xs text-paper/40">Support approved charter requests, aircraft availability inquiry coordination, quotation administration, customer records and commercial workflows according to the client&rsquo;s authorized system access.</p>
              </div>
              <div>
                <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-paper/50">Customer Operations &amp; Communication Systems</h3>
                <div className="grid grid-cols-3 gap-3">
                  {["Salesforce", "Zendesk", "Telephone", "Email", "Live Chat", "Client CRM"].map((p) => (
                    <div key={p} className="flex h-12 items-center justify-center rounded-lg border border-line/30 bg-paper/5 px-3 text-sm font-medium text-paper/80 text-center leading-tight">{p}</div>
                  ))}
                </div>
                <p className="mt-3 text-xs text-paper/40">Assist with passenger communications, customer cases, charter inquiries, quotation follow-ups and administrative records using your existing customer operations environment.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 11 — Delivery models */}
      <section id="aviation-outsourcing-plans" className="py-16 md:py-22 bg-surface">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Tailored to Your Aviation Business</p>
            <h2 className="text-3xl font-medium leading-tight text-ink md:text-4xl">Managed Aviation Outsourcing &amp; Dedicated Staffing</h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Choose managed airline customer operations, outsourced private aviation charter sales support or dedicated remote personnel according to your organization&rsquo;s service requirements, commercial objectives and operational governance needs.
            </p>
          </div>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            <div className="rounded-xl border border-line bg-paper p-7 flex flex-col">
              <h3 className="text-base font-semibold text-gold-dark">Managed Airline Customer Operations</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">Outsource agreed passenger service, reservation administration and customer communication workstreams through a structured managed service.</p>
              <ul className="mt-4 flex flex-col gap-2 flex-1">
                {["Airline contact center support", "Passenger communications", "Authorized reservation administration", "Customer case management", "Disruption-related overflow assistance", "Defined operational responsibilities", "Service supervision", "Documented workflows", "Quality assurance and reporting", "Agreed service-level expectations"].map((b) => (
                  <li key={b} className="text-sm text-ink-soft before:mr-2 before:text-gold-dark before:content-['✓']">{b}</li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-ink-muted">Suitable for commercial airlines, regional airlines and passenger aviation businesses.</p>
              <div className="mt-6">
                <TravelDiscoveryCta
                  service="airline-operations"
                  label="Request Managed Airline Support"
                  className="inline-flex h-10 items-center justify-center rounded-md border border-gold-dark px-5 text-sm font-medium text-gold-dark transition-colors hover:bg-gold-dark hover:text-paper"
                  ctaLocation="managed-airline-cta"
                />
              </div>
            </div>
            <div className="rounded-xl border border-line bg-paper p-7 flex flex-col">
              <h3 className="text-base font-semibold text-gold-dark">Managed Private Aviation Charter Sales Desk</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">Extend your private aviation sales and customer communication capacity through an outsourced charter administration team aligned with your approved commercial procedures.</p>
              <ul className="mt-4 flex flex-col gap-2 flex-1">
                {["Charter inquiry qualification", "Aircraft availability inquiry coordination", "Approved quotation assistance", "Broker and operator communications", "Sales follow-ups", "CRM administration", "VIP client communications", "After-hours charter inquiry handling", "Operational supervision and sales reporting"].map((b) => (
                  <li key={b} className="text-sm text-ink-soft before:mr-2 before:text-gold-dark before:content-['✓']">{b}</li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-ink-muted">Suitable for private jet operators, air charter brokerages and business aviation companies.</p>
              <div className="mt-6">
                <TravelDiscoveryCta
                  service="airline-operations"
                  label="Request Charter Sales Support"
                  className="inline-flex h-10 items-center justify-center rounded-md border border-gold-dark px-5 text-sm font-medium text-gold-dark transition-colors hover:bg-gold-dark hover:text-paper"
                  ctaLocation="charter-sales-cta"
                />
              </div>
            </div>
            <div className="rounded-xl border border-line bg-paper p-7 flex flex-col">
              <h3 className="text-base font-semibold text-gold-dark">Dedicated Remote Aviation Operations Staffing</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">Extend your internal capabilities with dedicated customer-facing and administrative personnel recruited and onboarded according to your operational requirements.</p>
              <ul className="mt-4 flex flex-col gap-2 flex-1">
                {["Airline passenger service representatives", "Reservation administrators", "Charter sales assistants", "Air charter broker assistants", "VIP client service representatives", "Customer case administrators", "Back-office coordinators", "Customer operations personnel"].map((b) => (
                  <li key={b} className="text-sm text-ink-soft before:mr-2 before:text-gold-dark before:content-['✓']">{b}</li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-ink-muted">Suitable for aviation businesses requiring additional dedicated operational capacity.</p>
              <div className="mt-6">
                <TravelDiscoveryCta
                  service="airline-operations"
                  label="Request Dedicated Staffing"
                  className="inline-flex h-10 items-center justify-center rounded-md border border-gold-dark px-5 text-sm font-medium text-gold-dark transition-colors hover:bg-gold-dark hover:text-paper"
                  ctaLocation="dedicated-staffing-cta"
                />
              </div>
            </div>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-4">
            {[
              { name: "Business-Hours Support", body: "Configure customer and commercial operations support around agreed business hours and organizational requirements." },
              { name: "After-Hours & Overnight Coverage", body: "Extend passenger communications, charter inquiry handling and approved customer support into evenings, overnight hours, weekends and holidays." },
              { name: "Seasonal & Disruption Overflow", body: "Provide agreed additional customer operations capacity during peak travel periods, seasonal demand increases and disruption-related contact volume surges." },
              { name: "Full 24/7 Operations", body: "Configure contracted customer communication and approved administrative coverage across different time zones, subject to staffing and continuity requirements." },
            ].map((opt) => (
              <div key={opt.name} className="rounded-xl border border-line bg-paper p-5 text-center">
                <h3 className="text-sm font-semibold text-gold-dark">{opt.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{opt.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm leading-relaxed text-ink-muted max-w-3xl">
            Pricing is tailored to passenger contact volumes, charter inquiry volumes, coverage hours, workflow complexity, language requirements, personnel qualifications, technology access, confidentiality requirements and preferred delivery model. Specialist reservation and ticket servicing responsibilities may require a different commercial arrangement.
          </p>
        </div>
      </section>

      {/* Section 12 — Controlled deployment */}
      <section id="aviation-controlled-deployment" className="py-16 md:py-22">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">A Structured Approach to Service Deployment</p>
            <h2 className="text-3xl font-medium leading-tight text-ink md:text-4xl">Aviation Outsourcing Onboarding &amp; Controlled Deployment</h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Aviation outsourcing requires clearly defined operational responsibilities, approved system access, qualified personnel and appropriate service governance. Guest Squad uses a structured implementation approach to assess requirements, configure workflows, validate personnel readiness and introduce agreed customer operations support.
            </p>
          </div>
          <div className="mt-10 grid gap-0 lg:grid-cols-5">
            {[
              { n: "01", title: "Discovery & Operational Requirements", body: "Review your organization, passenger volumes, charter inquiry volumes, coverage requirements, existing systems, service objectives and operational responsibilities." },
              { n: "02", title: "Service Design & Governance", body: "Define the proposed service scope, operating procedures, access permissions, confidentiality requirements, service-level expectations, reporting arrangements and escalation boundaries." },
              { n: "03", title: "Recruitment, Training & Validation", body: "Recruit and assess appropriate personnel. Provide business-specific training covering approved aviation products, customer policies, authorized systems and operating procedures. Validate agent readiness before live deployment." },
              { n: "04", title: "Controlled Deployment & Evaluation", body: "Introduce approved customer operations workflows according to agreed access requirements, operational responsibilities and evaluation criteria. A limited pilot may be arranged where appropriate to the operational scope." },
              { n: "05", title: "Ongoing Performance & Continuous Improvement", body: "Review agreed service levels, quality assurance results, operational reporting, customer cases, commercial workflows and improvement opportunities throughout the engagement." },
            ].map((step, i) => (
              <div key={step.n} className={`flex flex-col bg-paper p-6 border-line ${i === 0 ? "rounded-l-xl border" : i === 4 ? "border border-l-0 rounded-r-xl" : "border border-l-0"}`}>
                <span className="mb-3 text-2xl font-light text-gold-dark/50">{step.n}</span>
                <h3 className="text-sm font-semibold text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{step.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <TravelDiscoveryCta
              service="airline-operations"
              label="Discuss a Pilot or Controlled Deployment"
              className="inline-flex h-11 items-center justify-center rounded-md bg-gold-dark px-6 text-sm font-medium text-paper transition-opacity hover:opacity-90"
              ctaLocation="deployment-cta"
            />
            <p className="mt-3 text-xs text-ink-muted">Pilot scope, duration, staffing arrangements, security requirements, system access, commercial terms and evaluation criteria must be agreed before deployment.</p>
          </div>
        </div>
      </section>

      {/* Section 13 — FAQs */}
      <section id="aviation-outsourcing-faqs" className="py-16 md:py-22 bg-surface">
        <div className="container">
          <div className="grid gap-10 lg:grid-cols-[1fr_320px] lg:items-start">
            <div className="rounded-xl border border-line bg-paper p-7">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Frequently Asked Questions</p>
              <h2 className="text-2xl font-medium text-ink">Airline &amp; Aviation Outsourcing FAQs</h2>
              <div className="mt-6">
                <FaqAccordion items={FAQS} defaultOpenCount={1} />
              </div>
            </div>
            <div className="rounded-xl border border-line/20 bg-ink p-7 h-fit lg:sticky lg:top-8">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-gold-dark mb-2">Next Step</p>
              <h3 className="text-xl font-medium text-paper mb-3">Let&rsquo;s Build Your Aviation Operations Team</h3>
              <p className="text-sm leading-relaxed text-paper/70 mb-5">
                Discuss your passenger service requirements, charter sales workflows, system environment and operational coverage needs with our team.
              </p>
              <TravelDiscoveryCta
                service="airline-operations"
                label="Request an Outsourcing Quote"
                className="flex w-full items-center justify-center rounded-md bg-gold-dark px-5 py-2.5 text-sm font-medium text-paper transition-opacity hover:opacity-90"
                ctaLocation="faq-sidebar-primary"
              />
              <div className="mt-3">
                <TravelDiscoveryCta
                  service="airline-operations"
                  label="Book a Consultation"
                  className="flex w-full items-center justify-center rounded-md border border-paper/20 px-5 py-2.5 text-sm font-medium text-paper/80 transition-opacity hover:opacity-90"
                  ctaLocation="faq-sidebar-secondary"
                />
              </div>
              <div className="mt-6 border-t border-line/20 pt-5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-paper/40 mb-3">Related Services</p>
                <div className="flex flex-col gap-2">
                  <a href="/travel/services/travel-agencies" className="flex items-center gap-1.5 text-sm text-gold-dark underline underline-offset-2 hover:opacity-80">Travel Agencies &amp; Air Ticketing</a>
                  <a href="/travel/services/ground-transportation" className="flex items-center gap-1.5 text-sm text-gold-dark underline underline-offset-2 hover:opacity-80">Ground Transportation</a>
                  <a href="/travel/services/marine-cruise" className="flex items-center gap-1.5 text-sm text-gold-dark underline underline-offset-2 hover:opacity-80">Marine &amp; Cruise</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 14 — Final CTA */}
      <section id="contact-aviation-team" className="bg-ink py-16 md:py-20">
        <div className="container text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Your Brand. Your Systems. Your Operational Control.</p>
          <h2 className="text-3xl font-medium leading-tight text-paper md:text-4xl">
            Build Your Outsourced Aviation Operations Team
          </h2>
          <p className="mt-3 max-w-2xl mx-auto text-base leading-relaxed text-paper/65">
            Whether you need additional passenger support capacity, a managed charter sales desk, after-hours customer communications or dedicated remote aviation personnel, Guest Squad can help configure an outsourcing solution aligned with your operational requirements.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <TravelDiscoveryCta
              service="airline-operations"
              label="Get Your Customized Quote"
              className="inline-flex h-11 items-center justify-center rounded-md bg-gold-dark px-6 text-sm font-medium text-paper transition-opacity hover:opacity-90"
              ctaLocation="final-cta-primary"
            />
            <TravelDiscoveryCta
              service="airline-operations"
              label="Book a Consultation"
              className="inline-flex h-11 items-center justify-center rounded-md border border-paper/20 px-6 text-sm font-medium text-paper/80 transition-opacity hover:opacity-90"
              ctaLocation="final-cta-secondary"
            />
          </div>
          <p className="mt-4 text-xs text-paper/40">Defined responsibilities. Brand-aligned delivery. Structured service governance.</p>
        </div>
      </section>
    </>
  );
}
