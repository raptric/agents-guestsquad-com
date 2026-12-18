import type { Metadata } from "next";
import Image from "next/image";
import { CalendarCheck, Headphones, Users, Ticket, LifeBuoy, FileText } from "lucide-react";
import { buildMetadata, breadcrumbSchema, compactOrganizationSchema, faqSchema } from "@/lib/seo";
import { TravelDiscoveryCta } from "@/components/site/travel-discovery-cta";
import { JsonLd } from "@/components/site/json-ld";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { ServicePageViewTracker } from "@/components/site/service-page-view-tracker";
import { SITE } from "@/lib/site-data";

const PATH = "/travel/services/rail-operations";

export const metadata: Metadata = buildMetadata({
  title: "Rail Customer Service & Reservations Outsourcing | Guest Squad",
  description:
    "Outsource rail reservations, passenger support, group sales and booking administration. Flexible managed operations and dedicated remote staffing for rail businesses.",
  path: PATH,
  ogImage: `${SITE.url}/images/travel/rail-hero.webp`,
  ogImageAlt: "Guest Squad rail reservations and passenger support outsourcing services.",
});

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SITE.url}${PATH}#service`,
  name: "Rail Customer Service & Reservations Outsourcing",
  serviceType: "Rail Customer Service and Reservations Outsourcing",
  category: "Travel & Tourism Business Process Outsourcing",
  description:
    "Managed rail reservations, passenger communications, group sales administration, authorized booking support and dedicated remote staffing for rail operators, rail tourism businesses and ticketing platforms.",
  url: `${SITE.url}${PATH}`,
  provider: { "@id": `${SITE.url}/#organization` },
  brand: { "@id": `${SITE.url}/#organization` },
  audience: [
    { "@type": "BusinessAudience", audienceType: "Rail operators" },
    { "@type": "BusinessAudience", audienceType: "Luxury and scenic rail operators" },
    { "@type": "BusinessAudience", audienceType: "Rail tour operators" },
    { "@type": "BusinessAudience", audienceType: "Heritage railways" },
    { "@type": "BusinessAudience", audienceType: "Rail ticketing platforms" },
    { "@type": "BusinessAudience", audienceType: "Passenger rail operators" },
    { "@type": "BusinessAudience", audienceType: "Rail travel agencies" },
    { "@type": "BusinessAudience", audienceType: "Multimodal travel businesses" },
  ],
  availableChannel: {
    "@type": "ServiceChannel",
    name: "Discuss Your Requirements",
    serviceUrl: `${SITE.url}/travel/contact`,
  },
  mainEntityOfPage: { "@id": `${SITE.url}${PATH}#webpage` },
};

const webPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${SITE.url}${PATH}#webpage`,
  url: `${SITE.url}${PATH}`,
  name: "Rail Customer Service & Reservations Outsourcing | Guest Squad",
  description:
    "Outsource rail reservations, passenger support, group sales and booking administration. Flexible managed operations and dedicated remote staffing for rail businesses.",
  isPartOf: { "@id": `${SITE.url}/#website` },
  about: { "@id": `${SITE.url}${PATH}#service` },
  dateModified: "2026-12-16",
};

const FAQS = [
  {
    q: "What rail operations can be outsourced?",
    a: "Rail businesses can outsource defined customer-facing, commercial and administrative functions, including reservations, passenger communications, group sales, ticketing administration and back-office workflows. Guest Squad does not undertake train control, signalling or safety-critical railway operations.",
  },
  {
    q: "Which types of rail businesses does Guest Squad support?",
    a: "Our service models are designed for passenger rail operators, luxury and scenic rail businesses, rail tour operators, heritage railways, ticketing platforms and rail-focused travel agencies. Each engagement is assessed according to its specific operational requirements.",
  },
  {
    q: "What outsourcing delivery models are available?",
    a: "Guest Squad offers managed operations and dedicated staffing arrangements. Managed services cover defined operational workflows with agreed service management responsibilities, while dedicated staffing provides assigned personnel for specific business functions.",
  },
  {
    q: "Can you provide after-hours and 24/7 passenger support?",
    a: "Business-hours, after-hours, weekend, seasonal and 24/7 coverage arrangements can be assessed according to anticipated contact volumes, staffing requirements and contracted service responsibilities.",
  },
  {
    q: "Can Guest Squad work with our existing rail reservation systems?",
    a: "We assess existing reservation, ticketing and customer service environments during service design. Support is subject to appropriate system access, workflow training, technical requirements and client authorization.",
  },
  {
    q: "Can you support ticketing, refunds and compensation administration?",
    a: "Guest Squad can support authorized ticketing administration, refund request intake, compensation case documentation and agreed processing workflows. Specialist transactions and financial approvals remain subject to appropriate qualifications and authorization.",
  },
  {
    q: "How do you support passenger communications during disruptions?",
    a: "Our teams can communicate approved service updates, handle passenger inquiries, document customer cases, support authorized rebooking requests and escalate matters to designated client personnel. Operational control and safety decisions remain with the responsible railway operator.",
  },
  {
    q: "How do you manage service quality and operational accountability?",
    a: "Service arrangements are established around documented procedures, appropriate personnel training, agreed performance indicators, quality review, operational reporting and defined escalation responsibilities. Information handling and data protection requirements are established within the applicable contractual framework.",
  },
  {
    q: "How does onboarding and service deployment work?",
    a: "Onboarding includes operational assessment, service design, knowledge base preparation, personnel readiness and authorized technology access. Where appropriate, a controlled pilot or limited-scope deployment can be agreed before expanding the service.",
  },
  {
    q: "How are commercial arrangements and pricing established?",
    a: "Commercial arrangements depend on the required service scope, operating hours, contact volumes, personnel requirements, technology environment and delivery responsibilities. Pricing and contractual terms are established following an operational requirements assessment.",
  },
];

const SEGMENTS = [
  {
    heading: "Luxury & Scenic Rail Operators",
    body: "Reservation administration, premium journey inquiries, group sales and pre-departure passenger communications.",
    image: "/images/travel/rail-luxury-scenic.webp",
    alt: "Panoramic scenic rail car interior with mountain autumn views through floor-to-ceiling windows",
  },
  {
    heading: "Rail Tour Operators",
    body: "Rail holiday reservations, itinerary administration, customer support and seasonal booking operations.",
    image: "/images/travel/rail-tour-operators.webp",
    alt: "Rail tour planning workspace with route map on laptop and train station view",
  },
  {
    heading: "Rail Ticketing Platforms",
    body: "Customer communications, booking administration, authorized amendments and refund case handling.",
    image: "/images/travel/rail-ticketing.webp",
    alt: "Passenger at busy station platform viewing train booking confirmation on smartphone",
  },
  {
    heading: "Heritage & Tourist Railways",
    body: "Visitor inquiries, excursion reservations, group bookings and seasonal customer service coverage.",
    image: "/images/travel/rail-heritage.webp",
    alt: "Classic steam locomotive at heritage railway station platform",
  },
  {
    heading: "Private & Regional Passenger Rail",
    body: "Passenger contact handling, journey information, extended coverage and approved disruption communications.",
    image: "/images/travel/rail-private-regional.webp",
    alt: "Passengers waiting at regional rail station platform with blue passenger train arriving",
  },
  {
    heading: "Rail Travel Agencies & Multimodal Businesses",
    body: "Rail reservations, itinerary coordination and customer support across connected travel services.",
    image: "/images/travel/rail-travel-agencies.webp",
    alt: "Travellers with luggage at airport-connected rail platform representing multimodal travel",
  },
];

const CAPABILITIES = [
  {
    id: "reservations",
    icon: CalendarCheck,
    heading: "Reservations & Booking Operations",
    intro: "Support reservation workflows from initial journey inquiries through booking confirmation and pre-departure administration.",
    items: [
      "Reservation inquiries and availability checks",
      "Journey planning and itinerary assistance",
      "Seat reservations and booking administration",
      "Booking confirmations and passenger communications",
    ],
    note: null,
  },
  {
    id: "contact-center",
    icon: Headphones,
    heading: "Passenger Contact Centre",
    intro: "Provide additional customer service capacity across agreed communication channels and operating hours.",
    items: [
      "Telephone, email, live chat and messaging support",
      "Passenger inquiries and journey information",
      "Complaints, lost property and customer case administration",
      "After-hours and overflow contact handling",
    ],
    note: null,
  },
  {
    id: "group-sales",
    icon: Users,
    heading: "Commercial & Group Sales Support",
    intro: "Support internal commercial teams through structured inquiry handling and reservation follow-up processes.",
    items: [
      "Rail journey and group booking inquiries",
      "Corporate and travel trade correspondence",
      "Quotation administration and sales follow-ups",
      "Approved package communications and CRM updates",
    ],
    note: null,
  },
  {
    id: "ticketing",
    icon: Ticket,
    heading: "Rail Ticketing Administration",
    intro: "Support agreed ticketing-related workflows within authorized systems and established commercial policies.",
    items: [
      "Fare, rail pass and ticket condition inquiries",
      "Authorized ticket amendment and cancellation administration",
      "Refund request intake and case documentation",
      "Reservation reconciliation and record maintenance",
    ],
    note: "Specialist ticket issuance, exchanges and financial approvals require appropriate training, permissions and authorization.",
  },
  {
    id: "disruption",
    icon: LifeBuoy,
    heading: "Passenger Disruption & Assistance",
    intro: "Extend passenger communications and administrative capacity during service disruptions.",
    items: [
      "Communication of approved service updates",
      "Missed connection and alternative journey inquiries",
      "Rebooking and delay compensation case administration",
      "Passenger assistance requests and authorized escalations",
    ],
    note: null,
  },
  {
    id: "back-office",
    icon: FileText,
    heading: "Back-Office Operations",
    intro: "Support recurring administrative processes associated with reservations, passenger services and commercial operations.",
    items: [
      "Reservation and customer record administration",
      "Group booking and itinerary documentation",
      "Customer correspondence and approved supplier communication",
      "Case management and operational reporting",
    ],
    note: null,
  },
];

const GOVERNANCE_ITEMS = [
  {
    heading: "Service Ownership & Accountability",
    body: "Define the scope of outsourced responsibilities, operational supervision, client communication and escalation ownership.",
  },
  {
    heading: "Knowledge Base & Operating Procedures",
    body: "Document client-approved journey information, reservation rules, customer policies, service procedures and operational instructions.",
  },
  {
    heading: "Personnel Readiness & Quality Assurance",
    body: "Establish role-specific training, workflow validation and appropriate quality review arrangements before personnel undertake agreed responsibilities.",
  },
  {
    heading: "Service-Level Management",
    body: "Agree relevant performance indicators, service expectations and operational reporting requirements.",
  },
  {
    heading: "Information Governance & Access Controls",
    body: "Establish authorized system access, agreed information handling procedures and applicable contractual data protection responsibilities.",
  },
  {
    heading: "Capacity & Service Continuity",
    body: "Assess expected operational demand, coverage requirements, staffing arrangements and appropriate contingency procedures.",
  },
];

const ONBOARDING_STEPS = [
  {
    num: "01",
    heading: "Operational Assessment",
    body: "Review business requirements, customer volumes, existing processes, service expectations and technology environments.",
  },
  {
    num: "02",
    heading: "Service Design",
    body: "Define service responsibilities, coverage requirements, knowledge base content, operating procedures and escalation arrangements.",
  },
  {
    num: "03",
    heading: "Personnel & Systems Readiness",
    body: "Establish personnel requirements, training, authorized access and workflow readiness criteria.",
  },
  {
    num: "04",
    heading: "Controlled Deployment",
    body: "Introduce agreed workflows through a controlled deployment or limited-scope pilot where appropriate.",
  },
  {
    num: "05",
    heading: "Service Management",
    body: "Review operational performance, reporting, service requirements and improvement opportunities within the agreed delivery model.",
  },
];

export default function RailOperationsPage() {
  return (
    <>
      <ServicePageViewTracker serviceName="travel-rail-operations" />
      <JsonLd
        data={[
          compactOrganizationSchema(),
          serviceJsonLd,
          webPageJsonLd,
          breadcrumbSchema([
            { name: "Home", path: "/", noLink: true },
            { name: "Travel", path: "/travel" },
            { name: "Rail & Passenger Transport", path: PATH },
          ]),
          faqSchema(FAQS),
        ]}
      />

      <Breadcrumbs
        items={[
          { name: "Home", path: "/", noLink: true },
          { name: "Travel", path: "/travel" },
          { name: "Rail & Passenger Transport", path: PATH },
        ]}
      />

      {/* Section 1 — Hero */}
      <section id="rail-hero" className="border-b border-line bg-ink">
        <div className="grid lg:grid-cols-2 lg:min-h-[500px]">
          <div className="flex flex-col justify-center px-6 py-20 md:px-12 md:py-24 lg:px-16">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              Rail &amp; Passenger Transport
            </p>
            <h1 className="text-4xl font-bold leading-tight text-paper md:text-5xl lg:text-[3.25rem]">
              Rail Customer Service &amp; Reservations Outsourcing
            </h1>
            <p className="mt-4 text-lg font-medium text-paper/80">
              Managed passenger operations, commercial support and dedicated service teams.
            </p>
            <div className="mt-4 max-w-lg space-y-3 text-sm leading-relaxed text-paper/65">
              <p>
                Guest Squad provides outsourced customer operations for rail operators, rail tourism businesses and ticketing platforms, combining managed service delivery and dedicated staffing with client-specific operating procedures.
              </p>
              <p>
                Our service models support reservations, passenger communications, commercial administration and back-office operations within your existing systems and operational framework.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <TravelDiscoveryCta
                service="rail-operations"
                label="Discuss Your Requirements"
                className="inline-flex h-11 items-center justify-center rounded-md bg-gold-dark px-7 text-sm font-medium text-paper transition-opacity hover:opacity-90"
                ctaLocation="hero-primary"
              />
              <a
                href="#rail-outsourcing-services"
                className="text-sm font-medium text-paper/70 underline-offset-4 hover:text-paper hover:underline"
              >
                Explore our capabilities →
              </a>
            </div>
          </div>
          <div className="relative hidden lg:block">
            <Image
              src="/images/travel/rail-hero.webp"
              alt="Modern passenger rail service representing rail reservations and passenger operations"
              fill
              sizes="50vw"
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-ink/15" />
          </div>
        </div>
      </section>

      {/* Section 2 — Rail Industry & Operating Approach */}
      <section id="rail-outsourcing-introduction" className="border-b border-line py-16 md:py-20">
        <div className="container">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Our Approach</p>
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-ink md:text-4xl">
                An Integrated Approach to Rail Customer Operations
              </h2>
            </div>
            <div className="space-y-3 text-base leading-relaxed text-ink-soft">
              <p>
                Rail businesses require consistent passenger service, efficient reservation administration and the operational flexibility to respond to changing customer demand.
              </p>
              <p>
                Guest Squad combines managed operations and dedicated remote staffing within a structured service framework aligned with your existing systems, policies and service standards.
              </p>
              <p>
                Our delivery models can support individual operational functions or broader customer service responsibilities, depending on the nature and requirements of your business.
              </p>
            </div>
          </div>

          <div id="rail-industries" className="mt-14">
            <h3 className="mb-6 text-lg font-semibold text-ink">Rail &amp; Passenger Transport Businesses</h3>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {SEGMENTS.map((seg) => (
                <div key={seg.heading} className="overflow-hidden rounded-lg border border-line bg-paper">
                  <div className="relative h-40 w-full">
                    <Image
                      src={seg.image}
                      alt={seg.alt}
                      fill
                      sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                      className="object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-5">
                    <h4 className="text-sm font-semibold text-ink">{seg.heading}</h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{seg.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 3 — Rail Outsourcing Capabilities */}
      <section id="rail-outsourcing-services" className="border-b border-line bg-surface py-16 md:py-20">
        <div className="container">
          <h2 className="text-3xl font-bold tracking-tight text-ink md:text-4xl">Rail Outsourcing Capabilities</h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-soft">
            Guest Squad supports customer-facing, commercial and administrative functions across the rail passenger journey. Responsibilities are defined according to the agreed service scope, operating procedures and system permissions.
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <article key={cap.id} id={cap.id} className="flex flex-col rounded-xl border border-line bg-paper p-6 shadow-sm">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-gold-dark/10">
                    <Icon className="h-5 w-5 text-gold-dark" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-sm font-semibold text-ink">{cap.heading}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{cap.intro}</p>
                  <ul className="mt-4 space-y-2 border-t border-line pt-4">
                    {cap.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-ink-soft">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold-dark" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  {cap.note && (
                    <p className="mt-4 border-t border-line pt-3 text-xs leading-relaxed text-ink-muted">{cap.note}</p>
                  )}
                </article>
              );
            })}
          </div>

          <p className="mt-5 text-xs leading-relaxed text-ink-muted">
            Guest Squad provides customer-facing, commercial and administrative outsourcing. Railway operations, signalling, train control, safety-critical decisions and regulated transportation responsibilities remain with the authorized operator.
          </p>
        </div>
      </section>

      {/* Section 4 — Engagement Models */}
      <section id="rail-delivery-models" className="border-b border-line py-16 md:py-20">
        <div className="container">
          <h2 className="text-3xl font-bold tracking-tight text-ink md:text-4xl">Rail Outsourcing Engagement Models</h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-soft">
            Service arrangements are configured around your operational requirements, customer volumes, coverage periods and internal resources. Guest Squad offers managed service delivery and dedicated staffing arrangements that can operate alongside existing teams.
          </p>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {[
              {
                heading: "Managed Reservations & Commercial Operations",
                desc: "An outsourcing arrangement covering defined reservation, group sales and commercial administration processes.",
                suitable: "Suitable for rail tourism businesses, luxury rail operators and reservations departments requiring additional managed operational capacity.",
                scope: "Service scope may include reservation inquiry handling, quotation administration, booking workflows and commercial reporting.",
              },
              {
                heading: "Managed Passenger Contact Centre",
                desc: "A managed customer operations arrangement covering agreed communication channels, passenger service responsibilities and coverage periods.",
                suitable: "Suitable for passenger rail operators, ticketing platforms and businesses requiring extended customer contact handling.",
                scope: "Service scope may include passenger inquiries, customer cases, complaints administration, approved disruption communications and escalation support.",
              },
              {
                heading: "Dedicated Operations Teams",
                desc: "Dedicated personnel assigned to specific reservation, passenger service, commercial or administrative responsibilities.",
                suitable: "Suitable for businesses requiring ongoing workforce capacity aligned with their internal operating procedures and technology environment.",
                scope: "Personnel responsibilities, supervision arrangements, working hours and reporting requirements are established during service design.",
              },
            ].map((model) => (
              <div key={model.heading} className="rounded-lg border border-line bg-surface p-7">
                <h3 className="text-base font-semibold text-ink">{model.heading}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{model.desc}</p>
                <p className="mt-3 text-xs leading-relaxed text-ink-muted">{model.suitable}</p>
                <p className="mt-2 text-xs leading-relaxed text-ink-muted">{model.scope}</p>
              </div>
            ))}
          </div>

          <div id="rail-flexible-coverage" className="mt-8 rounded-lg border border-line bg-surface p-7">
            <h3 className="text-base font-semibold text-ink">Coverage &amp; Capacity Planning</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">Delivery arrangements can be configured around:</p>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {[
                "Business-hours operations",
                "After-hours, weekend and public holiday coverage",
                "Seasonal and promotional booking demand",
                "Overflow and customer service backlog requirements",
                "Extended or 24/7 coverage",
                "Disruption-related passenger contact volumes",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-ink-soft">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gold-dark" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-ink-muted">Coverage is subject to assessed staffing requirements, anticipated volumes and contracted responsibilities.</p>
          </div>

          <p className="mt-5 text-xs leading-relaxed text-ink-muted">
            Commercial terms are established following assessment of service scope, operating hours, customer volumes, personnel requirements and delivery responsibilities.
          </p>
        </div>
      </section>

      {/* Section 5 — Rail Technology & Systems */}
      <section id="rail-systems" className="border-b border-line bg-surface py-16 md:py-20">
        <div className="container">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-ink md:text-4xl">
                Rail Reservation Systems &amp; Technology
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-soft">
                Guest Squad&rsquo;s delivery model is designed to operate within existing client technology environments. System access, workflow requirements and personnel training are assessed during service design.
              </p>
              <div className="mt-8 space-y-6 divide-y divide-line">
                {[
                  {
                    heading: "Reservation & Distribution Systems",
                    body: "Client-authorized rail reservation, distribution, ticketing and travel administration platforms.",
                  },
                  {
                    heading: "Customer Service & CRM Systems",
                    body: "Customer relationship management, helpdesk and case management environments, including platforms such as Salesforce, HubSpot and Zendesk where applicable.",
                  },
                  {
                    heading: "Passenger Communications & Reporting",
                    body: "Approved telephone, email, live chat and messaging channels, passenger information tools and operational reporting environments.",
                  },
                ].map((cat, i) => (
                  <div key={cat.heading} className={i > 0 ? "pt-6" : ""}>
                    <h3 className="text-sm font-semibold text-ink">{cat.heading}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{cat.body}</p>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-xs leading-relaxed text-ink-muted">
                Support is subject to technical assessment, authorized access, personnel qualifications and agreed operating procedures. References to third-party platforms do not imply affiliation, endorsement or certification.
              </p>
            </div>
            <div className="relative h-72 overflow-hidden rounded-lg lg:h-80">
              <Image
                src="/images/travel/rail-systems.webp"
                alt="Rail customer service agent with headset working across dual customer service screens"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 6 — Service Governance */}
      <section id="rail-operational-accountability" className="border-b border-line py-16 md:py-20">
        <div className="container">
          <div className="grid gap-12 lg:grid-cols-[340px_1fr] lg:gap-20 lg:items-start">
            <div className="lg:sticky lg:top-24">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Service Delivery Framework</p>
              <h2 className="text-3xl font-bold tracking-tight text-ink md:text-4xl">
                Service Governance &amp; Operational Assurance
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-soft">
                Effective outsourcing requires clearly defined operational responsibilities, appropriate personnel preparation and transparent service management.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                Guest Squad&rsquo;s delivery framework establishes agreed operating procedures, authorization boundaries and performance expectations before service commencement.
              </p>

              <div className="mt-8 border-t border-line pt-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-ink-muted">Performance Indicators</p>
                <ul className="mt-4 space-y-2.5">
                  {[
                    "Customer inquiry response times",
                    "Reservation administration accuracy",
                    "Customer case resolution or escalation",
                    "Outstanding case volumes",
                    "Quality assurance results",
                    "Commercial follow-up completion",
                  ].map((kpi) => (
                    <li key={kpi} className="flex items-center gap-3 text-sm text-ink-soft">
                      <span className="h-px w-4 shrink-0 bg-gold-dark" />
                      {kpi}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-xs leading-relaxed text-ink-muted">
                  Indicators and commitments are established within the applicable service agreement.
                </p>
              </div>
            </div>

            <div className="space-y-0 divide-y divide-line">
              {GOVERNANCE_ITEMS.map((item, i) => (
                <div key={item.heading} className="flex gap-6 py-7">
                  <span className="mt-0.5 shrink-0 text-xs font-bold tabular-nums text-gold-dark/50">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-ink">{item.heading}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{item.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 7 — Transition & Service Deployment */}
      <section id="rail-onboarding" className="border-b border-line bg-surface py-16 md:py-20">
        <div className="container">
          <h2 className="text-3xl font-bold tracking-tight text-ink md:text-4xl">
            Transition &amp; Service Deployment
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-soft">
            Guest Squad follows a structured approach to assessing and transferring agreed customer-facing and administrative workflows, with the objective of minimising unnecessary disruption to existing operations.
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-5">
            {ONBOARDING_STEPS.map((step) => (
              <div key={step.num}>
                <span className="mb-2 block text-2xl font-bold text-gold-dark/40">{step.num}</span>
                <h3 className="text-sm font-semibold text-ink">{step.heading}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">{step.body}</p>
              </div>
            ))}
          </div>

          <p className="mt-8 text-sm leading-relaxed text-ink-muted">
            Deployment scope, acceptance criteria, timelines and commercial terms are agreed before service commencement.
          </p>
        </div>
      </section>

      {/* Section 8 — Commercial Engagement */}
      <section id="rail-final-cta" className="bg-ink py-16 md:py-20">
        <div className="container max-w-2xl text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Commercial Engagement</p>
          <h2 className="text-3xl font-bold text-paper md:text-4xl">
            Discuss Your Rail Outsourcing Requirements
          </h2>
          <p className="mt-4 text-base leading-relaxed text-paper/70">
            Speak with Guest Squad about your reservation operations, passenger service requirements and existing delivery arrangements.
          </p>
          <p className="mt-2 text-sm leading-relaxed text-paper/55">
            We can assess the appropriate outsourcing scope, operational responsibilities and engagement model for your business.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
            <TravelDiscoveryCta
              service="rail-operations"
              label="Schedule a Consultation"
              className="inline-flex h-11 items-center justify-center rounded-md bg-gold-dark px-7 text-sm font-medium text-paper transition-opacity hover:opacity-90"
              ctaLocation="final-cta-primary"
            />
            <a
              href="/travel/contact"
              className="text-sm font-medium text-paper/70 underline-offset-4 hover:text-paper hover:underline"
            >
              Contact our team
            </a>
          </div>
        </div>
      </section>

      {/* Section 9 — FAQs */}
      <section id="rail-faqs" className="border-b border-line py-16 md:py-20">
        <div className="container">
          <div className="grid gap-10 lg:grid-cols-[1fr_280px] lg:gap-16">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-ink md:text-4xl">Rail Outsourcing FAQs</h2>
              <div className="mt-8">
                <FaqAccordion items={FAQS} />
              </div>
            </div>

            <aside>
              <div className="rounded-lg border border-line bg-surface p-6">
                <p className="text-sm font-semibold text-ink">Related Services</p>
                <ul className="mt-3 space-y-2.5">
                  {[
                    { href: "/travel/services/tours-activities", label: "Tour operator reservations & customer support" },
                    { href: "/travel/services/travel-agencies", label: "Travel agency & booking administration support" },
                    { href: "/travel/services/ground-transportation", label: "Ground transportation operations support" },
                    { href: "/travel", label: "Travel & tourism outsourcing services" },
                  ].map((link) => (
                    <li key={link.href}>
                      <a href={link.href} className="text-sm text-gold-dark underline-offset-2 hover:underline">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
