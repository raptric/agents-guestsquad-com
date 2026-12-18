import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  buildMetadata,
  breadcrumbSchema,
  compactOrganizationSchema,
  faqSchema,
} from "@/lib/seo";
import { JsonLd } from "@/components/site/json-ld";
import { Section, SectionHeading } from "@/components/site/section";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { TravelDiscoveryCta } from "@/components/site/travel-discovery-cta";
import { SITE } from "@/lib/site-data";

export const metadata: Metadata = buildMetadata({
  title: "Travel & Tourism Outsourcing Services | Guest Squad",
  description:
    "Travel BPO and outsourcing services for travel businesses. Managed reservations, sales support, 24/7 customer service and dedicated remote teams.",
  path: "/travel",
  ogImage: "/images/travel/og-travel-home.jpg",
  ogImageAlt:
    "Guest Squad travel and tourism outsourcing services, managed reservations, passenger support and dedicated travel operations teams.",
});

const PATH = "/travel";

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SITE.url}/travel#service`,
  name: "Travel & Tourism Operations Outsourcing",
  serviceType: "Travel BPO, Reservations and Customer Operations Outsourcing",
  category: "Travel & Tourism Business Process Outsourcing",
  description:
    "Specialized travel business process outsourcing services, including managed reservations, travel customer support, sales assistance, passenger operations, back-office administration and dedicated remote staffing.",
  url: `${SITE.url}/travel`,
  provider: { "@id": `${SITE.url}/#organization` },
  audience: [
    { "@type": "BusinessAudience", audienceType: "Ground transportation companies" },
    { "@type": "BusinessAudience", audienceType: "Travel agencies" },
    { "@type": "BusinessAudience", audienceType: "Travel management companies" },
    { "@type": "BusinessAudience", audienceType: "Online travel agencies" },
    { "@type": "BusinessAudience", audienceType: "Tour operators" },
    { "@type": "BusinessAudience", audienceType: "Activity providers" },
    { "@type": "BusinessAudience", audienceType: "Yacht charter companies" },
    { "@type": "BusinessAudience", audienceType: "Marine tourism businesses" },
    { "@type": "BusinessAudience", audienceType: "Cruise operators" },
    { "@type": "BusinessAudience", audienceType: "Airlines" },
    { "@type": "BusinessAudience", audienceType: "Private aviation businesses" },
  ],
  availableChannel: {
    "@type": "ServiceChannel",
    name: "Get a Travel Outsourcing Quote",
    serviceUrl: `${SITE.url}/travel/contact`,
  },
  mainEntityOfPage: { "@id": `${SITE.url}/travel#webpage` },
};

const webPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${SITE.url}/travel#webpage`,
  url: `${SITE.url}/travel`,
  name: "Travel & Tourism Outsourcing Services | Guest Squad",
  description:
    "Travel BPO and outsourcing services for travel businesses. Managed reservations, sales support, 24/7 customer service and dedicated remote teams.",
  inLanguage: "en",
  dateModified: "2026-12-15",
  isPartOf: { "@id": `${SITE.url}/#website` },
  about: { "@id": `${SITE.url}/#organization` },
  mainEntity: { "@id": `${SITE.url}/travel#service` },
  breadcrumb: { "@id": `${SITE.url}/travel#breadcrumb` },
};

const INDUSTRIES = [
  {
    title: "Ground Transportation",
    description:
      "Outsourced limo dispatch, chauffeur coordination, airport transfer reservations and passenger support for limousine, black car and ground transportation companies.",
    linkText: "Explore Limo Dispatch & Reservations Outsourcing",
    href: "/travel/services/ground-transportation",
    image: "/images/travel/gt-hero.jpg",
    alt: "Professional chauffeur standing beside a luxury transfer vehicle",
  },
  {
    title: "Travel Agencies & Air Ticketing",
    description:
      "Outsourced travel reservations, itinerary administration, traveler support, back-office operations and authorized air ticketing assistance for travel agencies, OTAs and travel management companies.",
    linkText: "Explore Travel Agency Outsourcing",
    href: "/travel/services/travel-agencies",
    image: "/images/travel/ta-hero.jpg",
    alt: "Travel consultant at desk reviewing itinerary with a client",
  },
  {
    title: "Tours & Activities",
    description:
      "Tour reservations, booking sales, OTA inbox management, departure-day assistance and seasonal staffing for tour operators, attractions and activity providers.",
    linkText: "Explore Tour Operator Outsourcing",
    href: "/travel/services/tours-activities",
    image: "/images/travel/tours-hero.jpg",
    alt: "Tour guide leading a group through a historic Mediterranean village",
  },
  {
    title: "Marine & Cruise",
    description:
      "Yacht charter sales administration, charter quotation follow-ups, boat rental reservations and passenger support for charter brokers, marine businesses and cruise operators.",
    linkText: "Explore Yacht Charter & Marine Reservations Outsourcing",
    href: "/travel/services/marine-cruise",
    image: "/images/travel/marine-hero.jpg",
    alt: "Cruise ship at port with blue ocean in the background",
  },
  {
    title: "Airline & Aviation",
    description:
      "Airline reservations administration, passenger support, disruption-related communications, private aviation charter sales assistance and dedicated remote personnel.",
    linkText: "Explore Airline & Aviation Outsourcing",
    href: "/travel/services/airline-operations",
    image: "/images/travel/av-hero.jpg",
    alt: "Commercial aircraft on tarmac at golden hour",
  },
  {
    title: "Rail & Passenger Transport",
    description:
      "Rail reservations, passenger customer support, group sales administration and dedicated remote staffing for rail operators, scenic rail businesses, rail tour companies and ticketing platforms.",
    linkText: "Explore Rail Reservations & Passenger Support Outsourcing",
    href: "/travel/services/rail-operations",
    image: "/images/travel/rail-hero.webp",
    alt: "Modern passenger rail service representing rail reservations and passenger operations",
  },
];

const BPO_SERVICES = [
  {
    title: "Travel Reservations & Booking Outsourcing",
    body: "Handle reservation inquiries, approved availability checks, booking confirmations, reservation records, permitted amendments and cancellation requests within your existing booking environment.",
  },
  {
    title: "Travel Call Center & Customer Support",
    body: "Provide white-label telephone, email, live chat and approved messaging support for traveler inquiries, reservation questions, customer cases and agreed customer service workflows.",
  },
  {
    title: "Travel Sales & Reservation Assistance",
    body: "Qualify booking inquiries, prepare approved quotations, follow up on prospective customers, support group reservations and administer sales opportunities according to your commercial procedures.",
  },
  {
    title: "After-Hours & 24/7 Travel Support",
    body: "Extend customer communication, reservation inquiries and agreed operational coverage into evenings, overnight hours, weekends and holidays.",
  },
  {
    title: "Travel Back-Office Outsourcing",
    body: "Support approved booking records, itinerary administration, customer documentation, case management, administrative processing and operational coordination.",
  },
  {
    title: "Traveler & Passenger Assistance",
    body: "Provide pre-departure information, approved itinerary details, arrival and meeting-point instructions, passenger communication and post-travel customer assistance.",
  },
  {
    title: "Disruption & Escalation Support",
    body: "Communicate operator-approved schedule changes, cancellations and customer instructions. Administer customer cases and escalate exceptions requiring authorized operational decisions.",
  },
  {
    title: "Seasonal & Overflow Operations",
    body: "Provide agreed additional customer support, reservation administration and commercial capacity during peak seasons, operational disruptions and periods of increased demand.",
  },
];

const JOURNEY_STAGES = [
  {
    n: "01",
    stage: "Inquiry & Sales",
    body: "Handle availability questions, qualify prospective customer requirements, assist with approved quotations and maintain pre-booking communications.",
  },
  {
    n: "02",
    stage: "Reservations & Booking",
    body: "Support booking requests, reservation confirmations, approved record administration, booking conditions and permitted reservation amendments.",
  },
  {
    n: "03",
    stage: "Pre-Departure Support",
    body: "Communicate approved itinerary information, departure instructions, documentation requirements and customer arrangements before travel.",
  },
  {
    n: "04",
    stage: "In-Travel Assistance",
    body: "Provide customer communication, approved operational updates, passenger assistance and escalation coordination during the journey.",
  },
  {
    n: "05",
    stage: "Post-Travel Operations",
    body: "Support customer follow-ups, feedback handling, complaint and claims intake, outstanding reservation cases and back-office administration.",
  },
];

const TECH_CATEGORIES = [
  {
    title: "Travel Agency & GDS Systems",
    items: ["Amadeus", "Sabre", "Travelport"],
    note: "Support may include approved travel reservation administration, booking records and authorized ticketing-related workflows.",
    link: "/travel/services/travel-agencies",
    linkText: "Travel Agency & Air Ticketing Outsourcing",
  },
  {
    title: "Tour & Activity Booking Platforms",
    items: ["FareHarbor", "Bókun", "Rezdy", "Checkfront", "Peek Pro"],
    note: "Support may include booking administration, availability inquiries, customer communication and approved distribution workflows.",
    link: "/travel/services/tours-activities",
    linkText: "Tour Operator Outsourcing",
  },
  {
    title: "Marine & Charter Reservation Systems",
    items: ["Booking Manager", "NauSYS", "YachtSys", "Docklyne"],
    note: "Support may include authorized fleet availability inquiries, charter quotation administration, marine reservations and customer communications.",
    link: "/travel/services/marine-cruise",
    linkText: "Marine & Charter Reservations Outsourcing",
  },
  {
    title: "Ground Transportation Systems",
    items: ["Limo Anywhere", "Moovs", "Client-specific dispatch systems"],
    note: "Support may include approved reservations, chauffeur coordination, passenger communication and dispatch administration.",
    link: "/travel/services/ground-transportation",
    linkText: "Limo Dispatch & Reservations Outsourcing",
  },
  {
    title: "Airline & Private Aviation Systems",
    items: ["Amadeus Altéa", "SabreSonic", "Navitaire", "Avinode", "FL3XX"],
    note: "Support may include authorized passenger reservations, charter sales administration and customer operations, subject to specialist qualifications.",
    link: "/travel/services/airline-operations",
    linkText: "Airline & Aviation Operations Outsourcing",
  },
  {
    title: "Rail Reservation & Ticketing Platforms",
    items: ["Client-specific rail booking systems", "Rail distribution platforms", "Ticketing administration tools"],
    note: "Support may include authorized reservation inquiries, booking administration, passenger communications and approved ticketing workflows.",
    link: "/travel/services/rail-operations",
    linkText: "Rail Reservations & Passenger Support Outsourcing",
  },
  {
    title: "Customer Communication & CRM",
    items: ["Salesforce", "Zendesk", "Client-specific CRM platforms", "Telephone", "Email", "Live chat", "WhatsApp"],
    note: "Support may include customer cases, reservation inquiries, sales follow-ups and approved communication workflows.",
    link: null,
    linkText: null,
  },
];

const COVERAGE_MODELS = [
  {
    title: "Business-Hours Support",
    body: "Extend reservation, customer and administrative capacity during agreed operating hours.",
  },
  {
    title: "After-Hours Coverage",
    body: "Support approved operations during evenings, overnight hours, weekends and holidays.",
  },
  {
    title: "Overflow Support",
    body: "Add operational capacity during increased reservation and customer contact volumes.",
  },
  {
    title: "Seasonal Staffing",
    body: "Configure temporary or recurring operational coverage around peak travel seasons.",
  },
  {
    title: "Full 24/7 Operations",
    body: "Establish contracted around-the-clock coverage according to staffing, service continuity and operational requirements.",
  },
];

const ACCOUNTABILITY = [
  {
    title: "Business-Specific Operational Knowledge Base",
    body: "Document your products, destinations, routes, schedules, booking rules, customer policies, service information and frequently encountered customer scenarios during onboarding.",
  },
  {
    title: "Documented Operating Procedures",
    body: "Define approved reservation workflows, communication standards, decision boundaries, escalation requirements and operational responsibilities.",
  },
  {
    title: "Agent Training & Validation",
    body: "Recruit or assign personnel according to agreed role requirements. Train agents on your products, brand, systems and operating procedures, and validate readiness before deployment.",
  },
  {
    title: "Operational Supervision & Continuity",
    body: "Configure coverage management, shift handovers, operational supervision, pending case management and approved service continuity arrangements.",
  },
  {
    title: "Confidentiality & Access Controls",
    body: "Establish appropriate confidentiality arrangements, client-authorized system access, role-based permissions and approved data-handling procedures according to the contracted scope.",
  },
  {
    title: "Quality Assurance & Operational Reporting",
    body: "Use agreed service metrics, interaction reviews, booking accuracy checks, commercial activity reporting and operational feedback to support service visibility and continuous improvement.",
  },
];

const ONBOARDING = [
  {
    n: "01",
    title: "Discovery & Requirements",
    body: "Review your business model, customer segments, reservation volumes, operating hours, technology environment, commercial objectives and required responsibilities.",
  },
  {
    n: "02",
    title: "Knowledge Base & Service Design",
    body: "Document products, customer policies, operating procedures, approved workflows, system permissions, escalation boundaries and agreed service expectations.",
  },
  {
    n: "03",
    title: "Team Recruitment, Training & Validation",
    body: "Recruit or assign suitable personnel, provide business-specific training and validate operational readiness before live service begins.",
  },
  {
    n: "04",
    title: "Pilot or Controlled Deployment",
    body: "Introduce agreed workflows through a suitable pilot or controlled deployment, allowing both parties to evaluate operational requirements, service quality and coverage arrangements.",
  },
  {
    n: "05",
    title: "Managed Delivery & Continuous Improvement",
    body: "Implement agreed staffing, operational supervision, quality assurance, performance reporting and service improvement processes throughout the engagement.",
  },
];

const FAQS = [
  {
    q: "What is travel BPO?",
    a: "Travel business process outsourcing, or travel BPO, allows travel businesses to delegate selected reservations, customer service, sales administration and back-office responsibilities to an external operations provider.",
  },
  {
    q: "What is travel operations outsourcing?",
    a: "Travel operations outsourcing involves assigning agreed customer-facing, commercial and administrative workflows to an external team working within your business's approved systems and operating procedures.",
  },
  {
    q: "What does Guest Squad Travel do?",
    a: "Guest Squad provides specialized travel outsourcing services, including managed reservations, sales assistance, traveler and passenger support, back-office operations and dedicated remote staffing for travel and tourism businesses.",
  },
  {
    q: "Is Guest Squad a travel agency?",
    a: "No. Guest Squad is a B2B travel operations outsourcing provider. We support the operations of travel businesses rather than independently selling flights, tours, cruises or travel packages to consumers.",
  },
  {
    q: "Which travel businesses does Guest Squad support?",
    a: "Our travel outsourcing services are designed for ground transportation companies, travel agencies, tour operators, activity providers, yacht charter companies, marine businesses, cruise operators, airlines and private aviation organizations.",
  },
  {
    q: "What travel operations can we outsource?",
    a: "Outsourced services may include reservation inquiries, booking administration, customer communication, sales follow-ups, passenger support, after-hours operations and back-office workflows, depending on your approved service scope.",
  },
  {
    q: "Can Guest Squad manage travel reservations and bookings?",
    a: "Guest Squad can support approved availability inquiries, reservation requests, booking confirmations, permitted amendments and reservation administration within authorized booking systems.",
  },
  {
    q: "Do you provide travel call center outsourcing?",
    a: "Yes. Managed travel contact center services can be configured for telephone, email, live chat and approved messaging channels, supporting agreed reservation, customer service and passenger communication workflows.",
  },
  {
    q: "Can you support travel sales inquiries and booking opportunities?",
    a: "Our teams can assist with inquiry qualification, approved quotation preparation, group reservation requests, charter inquiries, customer follow-ups and sales administration according to your commercial procedures.",
  },
  {
    q: "Do you provide after-hours and 24/7 travel support?",
    a: "Business-hours, after-hours, overnight, weekend, seasonal, overflow and full 24/7 coverage can be configured according to your operational requirements and agreed staffing arrangements.",
  },
  {
    q: "Can we hire dedicated remote travel agents or virtual assistants?",
    a: "Dedicated remote personnel can be recruited for travel reservations, customer support, commercial administration, charter sales assistance and back-office operations, subject to role requirements, qualifications and training.",
  },
  {
    q: "Can your teams work within our existing travel reservation systems?",
    a: "Support for existing reservation platforms, GDS environments, CRM and communication systems is assessed during discovery. Compatibility depends on authorized access, personnel qualifications, technical requirements and onboarding.",
  },
  {
    q: "How are agents trained on our travel business?",
    a: "Onboarding can include a business-specific operational knowledge base covering your products, booking rules, customer policies, systems, approved workflows and escalation procedures. Personnel are trained and validated according to the agreed responsibilities.",
  },
  {
    q: "How do you manage service quality and escalations?",
    a: "Managed operations can include documented procedures, operational supervision, quality assurance, agreed performance reporting and defined escalation responsibilities. Decisions outside the approved service scope are referred to authorized client personnel.",
  },
  {
    q: "How much does travel outsourcing cost?",
    a: "Pricing depends on contact volumes, coverage hours, workflow complexity, staffing requirements, language requirements, technology access and the selected delivery model. Guest Squad develops commercial proposals around each business's operational needs.",
  },
  {
    q: "Can we start with a pilot?",
    a: "A pilot or controlled deployment may be arranged according to the service scope. A two-week pilot can be suitable for selected operations, while specialist or enterprise engagements may require additional assessment, training and access approvals.",
  },
];

export default function TravelHomePage() {
  return (
    <>
      <JsonLd
        data={[
          compactOrganizationSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/", noLink: true },
            { name: "Travel", path: PATH },
          ]),
          serviceJsonLd,
          webPageJsonLd,
          faqSchema(FAQS),
        ]}
      />

      {/* ── Section 1 — Hero ── */}
      <section id="hero" className="relative min-h-[600px] bg-ink md:min-h-[680px]">
        <Image
          src="/images/travel/travel-agent-world-map.jpg"
          alt="Travel operations professional reviewing a world map at a planning desk"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/70 to-ink/20" />
        <div className="relative container flex min-h-[600px] items-center py-24 md:min-h-[680px]">
          <div className="max-w-2xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              Your Global Travel Operations Partner
            </p>
            <h1 className="text-4xl font-bold leading-tight text-paper md:text-5xl">
              Travel &amp; Tourism Operations Outsourcing
            </h1>
            <p className="mt-3 text-lg font-medium text-paper/80">
              More booking opportunities. Better customer coverage. Less operational workload.
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-paper/70">
              Guest Squad provides specialized travel BPO services, including managed reservations, sales assistance, passenger support and back-office operations for travel and tourism businesses.
            </p>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-paper/60">
              Our human-led teams work under your brand and within your existing systems, with flexible coverage and dedicated staffing options.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <TravelDiscoveryCta
                service="general"
                label="Get an Outsourcing Quote"
                ctaLocation="hero_primary"
                className="inline-flex h-11 items-center justify-center rounded-md bg-gold-dark px-7 text-sm font-medium text-paper transition-opacity hover:opacity-90"
              />
              <TravelDiscoveryCta
                service="general"
                label="Book a Discovery Call"
                ctaLocation="hero_secondary"
                className="inline-flex h-11 items-center justify-center rounded-md border border-paper/30 bg-paper/10 px-7 text-sm font-medium text-paper backdrop-blur-sm transition-colors hover:bg-paper/20"
              />
            </div>
            <div className="mt-6 flex flex-wrap gap-5">
              {["24/7 Coverage Available", "Human-Led Teams", "Your Brand & Systems"].map((item) => (
                <div key={item} className="flex items-center gap-2 text-xs text-paper/60">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold-dark" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Section 2 — Trust & Coverage Strip ── */}
      <div className="border-b border-line bg-paper">
        <div className="container">
          <div className="grid grid-cols-2 divide-x divide-line md:grid-cols-4">
            {[
              { stat: "24/7/365", label: "Coverage options available" },
              { stat: "Managed Teams", label: "Trained human-led professionals" },
              { stat: "Your Existing Systems", label: "Client-authorized technology and workflows" },
              { stat: "Flexible Coverage", label: "Seasonal or year-round operations" },
            ].map((item) => (
              <div key={item.stat} className="px-6 py-6 text-center md:py-7">
                <p className="text-lg font-semibold text-ink">{item.stat}</p>
                <p className="mt-1 text-xs leading-snug text-ink-soft">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Section 3 — Buyer Problems & Business Outcomes ── */}
      <section id="travel-operations-outsourcing" className="py-16 md:py-20">
        <div className="container">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
                Outsourced Operations Built Around Your Business
              </p>
              <h2 className="text-3xl font-medium leading-tight text-ink md:text-4xl">
                Outsourced Operations for Travel &amp; Tourism Businesses
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-soft">
                Travel businesses manage more than delivering exceptional journeys. Reservation inquiries, customer communication, sales follow-ups, booking administration and operational exceptions require consistent attention.
              </p>
              <p className="mt-3 text-base leading-relaxed text-ink-soft">
                Guest Squad provides outsourced travel operations teams that work as an extension of your business, supporting agreed customer-facing, commercial and administrative workflows within your existing systems and approved procedures.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                Whether you need additional reservation capacity, after-hours customer support, seasonal staffing or a fully managed operations desk, our flexible outsourcing models help extend your operational capabilities without requiring you to build another internal department.
              </p>
            </div>
            <div>
              <ul className="flex flex-col gap-3">
                {[
                  "Capture reservation and sales inquiries outside regular office hours.",
                  "Follow up on outstanding quotations and booking opportunities.",
                  "Extend customer support across telephone and digital channels.",
                  "Reduce repetitive reservation and administrative workloads.",
                  "Provide additional operational capacity during peak travel periods.",
                  "Maintain consistent brand-aligned customer communication.",
                  "Establish documented operating procedures.",
                  "Improve operational visibility through agreed reporting.",
                ].map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3 text-sm text-ink-soft">
                    <span className="mt-0.5 shrink-0 text-gold-dark">✓</span>
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── Section 4 — Five Specialist Travel Industries ── */}
      <Section id="industries" surface>
        <SectionHeading
          eyebrow="Industry-Specific Travel Outsourcing"
          title="Travel Industries We Support"
          description="Every travel business has different reservation processes, customer expectations and operational requirements. Guest Squad provides industry-specific outsourcing solutions across ground transportation, travel agencies, tours, marine operations and aviation."
          align="center"
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((industry) => (
            <Link
              key={industry.href}
              href={industry.href}
              className="group relative overflow-hidden rounded-xl bg-ink"
            >
              <div className="relative h-52">
                <Image
                  src={industry.image}
                  alt={industry.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1023px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/30 to-transparent" />
              </div>
              <div className="p-5">
                <h3 className="text-base font-semibold text-paper">{industry.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-paper/65">{industry.description}</p>
                <p className="mt-4 text-xs font-medium text-gold-dark">
                  {industry.linkText} →
                </p>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* ── Section 5 — Core Travel BPO Services ── */}
      <Section id="travel-bpo-services">
        <SectionHeading
          eyebrow="What We Do"
          title="Travel BPO & Outsourcing Services"
          description="Guest Squad provides specialized travel business process outsourcing services across reservations, customer communication, sales assistance and back-office operations. Our teams are trained around your business's products, systems, operating procedures and approved responsibilities."
          align="center"
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {BPO_SERVICES.map((svc) => (
            <article key={svc.title} className="rounded-xl border border-line bg-paper p-5">
              <h3 className="text-sm font-semibold text-ink">{svc.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{svc.body}</p>
            </article>
          ))}
        </div>
        <p className="mt-6 text-xs text-ink-muted">
          Guest Squad supports approved customer-facing, commercial and administrative operations. Regulated activities, safety decisions, financial transactions and other restricted responsibilities require appropriate authorization and are assessed separately.
        </p>
      </Section>

      {/* ── Section 6 — Mid-Page Commercial CTA ── */}
      <section id="outsourcing-quote" className="bg-ink py-16 md:py-20">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              Flexible Travel Operations Support
            </p>
            <h2 className="text-3xl font-medium leading-tight text-paper md:text-4xl">
              Need More Operational Coverage Without Expanding Your Internal Team?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-paper/70">
              Tell us about your travel business, reservation volumes, customer support requirements and operating hours. We&rsquo;ll recommend an outsourcing model tailored to your operation.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <TravelDiscoveryCta
                service="general"
                label="Get My Outsourcing Quote"
                ctaLocation="mid_page_primary"
                className="inline-flex h-11 items-center justify-center rounded-md bg-gold-dark px-7 text-sm font-medium text-paper transition-opacity hover:opacity-90"
              />
              <TravelDiscoveryCta
                service="general"
                label="Discuss Your Requirements"
                ctaLocation="mid_page_secondary"
                className="inline-flex h-11 items-center justify-center rounded-md border border-paper/30 bg-paper/10 px-7 text-sm font-medium text-paper backdrop-blur-sm transition-colors hover:bg-paper/20"
              />
            </div>
            <p className="mt-5 text-xs text-paper/35 tracking-wide">
              Managed operations · Dedicated teams · Flexible coverage
            </p>
          </div>
        </div>
      </section>

      {/* ── Section 7 — Traveler Journey Coverage ── */}
      <Section id="traveler-journey">
        <SectionHeading
          eyebrow="Customer Operations From Inquiry to Follow-Up"
          title="Travel Customer Operations Across the Traveler Journey"
          description="From the first reservation inquiry to post-travel follow-up, Guest Squad can support agreed customer and administrative workflows throughout the traveler journey."
          align="center"
        />
        <div className="mt-10 grid gap-0 divide-y divide-line overflow-hidden rounded-xl border border-line bg-paper sm:grid-cols-5 sm:divide-x sm:divide-y-0">
          {JOURNEY_STAGES.map((stage) => (
            <div key={stage.n} className="p-6">
              <p className="text-2xl font-light text-gold-dark">{stage.n}</p>
              <h3 className="mt-3 text-sm font-semibold text-ink">{stage.stage}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{stage.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ── Section 8 — Travel Reservation Systems & Technology ── */}
      <section id="travel-reservation-systems" className="bg-ink py-16 md:py-20">
        <div className="container">
          <div className="mb-10 max-w-2xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              Your Systems. Your Workflows. Our People.
            </p>
            <h2 className="text-3xl font-medium leading-tight text-paper md:text-4xl">
              Travel Reservation Systems &amp; Technology
            </h2>
            <p className="mt-4 text-base leading-relaxed text-paper/70">
              Guest Squad teams can be onboarded to support approved workflows within your existing reservation platforms, Global Distribution Systems (GDS), Online Travel Agency (OTA) channels, customer relationship management (CRM) systems and operational tools. Our service model is designed to work with your technology environment, subject to system access, personnel qualifications, training and operational requirements.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {TECH_CATEGORIES.map((cat) => (
              <div key={cat.title} className="rounded-xl border border-paper/10 bg-paper/5 p-5">
                <h3 className="text-sm font-semibold text-paper">{cat.title}</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {cat.items.map((item) => (
                    <li key={item} className="rounded-md border border-paper/15 bg-paper/10 px-2.5 py-1 text-xs text-paper/70">
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-xs leading-relaxed text-paper/50">{cat.note}</p>
                {cat.link && cat.linkText && (
                  <Link href={cat.link} className="mt-3 inline-block text-xs font-medium text-gold-dark hover:text-gold-dark/80">
                    {cat.linkText} →
                  </Link>
                )}
              </div>
            ))}
          </div>
          <p className="mt-8 text-xs text-paper/35">
            Platform names are provided for illustration. Support is subject to technical assessment, authorized system access, personnel qualifications and agreed operating procedures. References to third-party platforms do not imply affiliation, endorsement or certification.
          </p>
        </div>
      </section>

      {/* ── Section 9 — Managed Operations & Dedicated Staffing ── */}
      <Section id="travel-outsourcing-plans" surface>
        <SectionHeading
          eyebrow="Flexible Outsourcing Models"
          title="Managed Travel Outsourcing & Dedicated Staffing"
          description="Choose a fully managed travel operations service or dedicated remote personnel according to your business model, contact volumes, reservation requirements and preferred level of operational support."
          align="center"
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {/* Card 1 — Managed Operations */}
          <div className="rounded-xl border border-line bg-paper p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-gold-dark">Fully Managed Service</p>
            <h3 className="mt-3 text-xl font-medium text-ink">Managed Travel Operations</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              Guest Squad manages agreed reservation, customer support, commercial and administrative workflows through a structured service model that includes appropriate staffing, operational supervision, training, quality assurance and reporting.
            </p>
            <ul className="mt-5 flex flex-col gap-2.5">
              {[
                "Managed reservations and booking desks",
                "Travel customer contact center services",
                "Charter and group sales administration",
                "Shared or dedicated coverage configurations",
                "After-hours and overflow support",
                "Documented operational procedures",
                "Operational supervision",
                "Quality assurance and reporting",
              ].map((b) => (
                <li key={b} className="flex items-start gap-2 text-sm text-ink-soft">
                  <span className="mt-0.5 shrink-0 text-gold-dark">✓</span>
                  {b}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs text-ink-muted">
              Suitable for travel businesses seeking outsourced operational capacity without managing an entire additional internal team.
            </p>
            <div className="mt-6">
              <TravelDiscoveryCta
                service="general"
                label="Request Managed Operations →"
                ctaLocation="managed_operations_card"
                className="text-sm font-medium text-gold-dark hover:text-gold-dark/80"
              />
            </div>
          </div>
          {/* Card 2 — Dedicated Staffing */}
          <div className="rounded-xl border border-line bg-paper p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-gold-dark">Dedicated Operational Resources</p>
            <h3 className="mt-3 text-xl font-medium text-ink">Dedicated Remote Travel Staffing</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              Extend your internal operations with dedicated remote personnel recruited and onboarded according to your travel business&rsquo;s systems, working hours, roles and approved responsibilities.
            </p>
            <p className="mt-3 text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">Available roles, subject to recruitment</p>
            <ul className="mt-3 flex flex-col gap-2.5">
              {[
                "Travel reservations agents",
                "Travel customer service representatives",
                "Tour reservation assistants",
                "Charter sales assistants",
                "Travel booking administrators",
                "Ground transportation dispatch coordinators",
                "Passenger service representatives",
                "Travel back-office personnel",
              ].map((b) => (
                <li key={b} className="flex items-start gap-2 text-sm text-ink-soft">
                  <span className="mt-0.5 shrink-0 text-gold-dark">✓</span>
                  {b}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs text-ink-muted">
              Suitable for travel businesses requiring consistent dedicated workforce capacity.
            </p>
            <div className="mt-6">
              <TravelDiscoveryCta
                service="general"
                label="Request Dedicated Staffing →"
                ctaLocation="dedicated_staffing_card"
                className="text-sm font-medium text-gold-dark hover:text-gold-dark/80"
              />
            </div>
          </div>
        </div>

        {/* Coverage models */}
        <div className="mt-10">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.15em] text-ink-muted">Coverage models</p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {COVERAGE_MODELS.map((model) => (
              <div key={model.title} className="rounded-xl border border-line bg-paper p-5">
                <h3 className="text-sm font-semibold text-ink">{model.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{model.body}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Pricing explanation */}
        <div className="mt-8 rounded-xl border border-line bg-surface p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-ink-muted">Pricing</p>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">
            Pricing is tailored to your contact volumes, reservation complexity, coverage hours, language requirements, personnel qualifications, technology access and preferred outsourcing model. Shared managed coverage, dedicated managed teams and dedicated remote staffing can be configured according to your business requirements. Specialist commercial or regulated administrative workflows may require separate assessment and pricing.
          </p>
        </div>
      </Section>

      {/* ── Section 10 — Operational Knowledge Base & Accountability ── */}
      <Section id="operational-accountability">
        <SectionHeading
          eyebrow="More Than Remote Staffing"
          title="Managed Travel Operations With Accountability"
          description="Guest Squad's managed service approach is designed around business-specific knowledge, documented procedures, trained personnel and operational oversight. Our objective is to provide structured operational capacity while allowing your business to retain control over customer policies, commercial decisions, technology access and service standards."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ACCOUNTABILITY.map((item) => (
            <div key={item.title} className="rounded-xl border border-line bg-paper p-6">
              <h3 className="text-sm font-semibold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ── Section 11 — Onboarding & Pilot Programs ── */}
      <Section id="travel-onboarding" surface>
        <SectionHeading
          eyebrow="From Discovery to Managed Delivery"
          title="Travel Outsourcing Onboarding & Pilot Programs"
          description="Every travel operation has different products, customer requirements, reservation workflows and technology environments. Guest Squad uses a structured onboarding process to understand your business, configure operating procedures, prepare personnel and introduce agreed operational support."
          align="center"
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {ONBOARDING.map((step) => (
            <div key={step.n} className="relative pl-5">
              <div className="absolute left-0 top-0 h-full w-px bg-line" />
              <div className="absolute -left-[3px] top-[3px] h-1.5 w-1.5 rounded-full bg-gold-dark" />
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">{step.n}</p>
              <h3 className="mt-2 text-base font-medium text-ink">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{step.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 rounded-xl border border-line bg-paper p-6">
          <p className="text-sm leading-relaxed text-ink-soft">
            A two-week pilot may be available for selected travel operations and customer support engagements. Pilot scope, duration, staffing, system access, commercial terms and evaluation criteria are agreed before deployment. Specialist airline, ticketing or complex enterprise engagements may require a longer assessment and controlled implementation process.
          </p>
        </div>
        <div className="mt-8 text-center">
          <TravelDiscoveryCta
            service="general"
            label="Discuss Your Pilot or Operational Requirements"
            ctaLocation="onboarding_cta"
            className="inline-flex h-11 items-center justify-center rounded-md bg-gold-dark px-7 text-sm font-medium text-paper transition-opacity hover:opacity-90"
          />
        </div>
      </Section>

      {/* ── Section 12 — Commercial FAQs ── */}
      <Section id="travel-outsourcing-faqs">
        <div className="grid gap-8 lg:grid-cols-[1fr_320px] lg:items-start">
          <div className="rounded-xl border border-line bg-paper p-7">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Frequently Asked Questions</p>
            <h2 className="text-2xl font-medium text-ink">Travel BPO &amp; Outsourcing FAQs</h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              Answers to what most travel businesses ask us before getting started.
            </p>
            <div className="mt-6">
              <FaqAccordion items={FAQS} />
            </div>
          </div>
          <div className="flex flex-col gap-5">
            <div className="rounded-xl bg-ink p-7">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Get Started</p>
              <h3 className="text-lg font-medium text-paper">Let&rsquo;s Build Your Travel Operations Team</h3>
              <p className="mt-3 text-sm leading-relaxed text-paper/65">
                Discuss your travel business, reservation volumes, customer support requirements and operating hours with our team.
              </p>
              <div className="mt-5 flex flex-col gap-3">
                <TravelDiscoveryCta
                  service="general"
                  label="Request an Outsourcing Quote"
                  ctaLocation="faq_sidebar_primary"
                  className="inline-flex w-full items-center justify-center rounded-md bg-gold-dark px-5 py-2.5 text-sm font-medium text-paper transition-opacity hover:opacity-90"
                />
                <TravelDiscoveryCta
                  service="general"
                  label="Book a Discovery Call"
                  ctaLocation="faq_sidebar_secondary"
                  className="inline-flex w-full items-center justify-center rounded-md border border-paper/25 bg-paper/10 px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-paper/20"
                />
              </div>
            </div>
            <div className="rounded-xl border border-line bg-paper p-7">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">Our Industries</p>
              <ul className="flex flex-col gap-2">
                {INDUSTRIES.map((ind) => (
                  <li key={ind.href}>
                    <Link href={ind.href} className="text-sm text-ink-soft transition-colors hover:text-gold-dark">
                      {ind.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* ── Section 13 — Final Commercial CTA ── */}
      <section id="contact-travel-team" className="relative overflow-hidden bg-ink py-20 md:py-24">
        <div className="absolute inset-0 opacity-10">
          <Image
            src="/images/travel/travel-agent-headset.jpg"
            alt=""
            fill
            aria-hidden="true"
            className="object-cover object-center"
          />
        </div>
        <div className="relative container text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
            Travel Never Stops. Neither Do We.
          </p>
          <h2 className="text-3xl font-medium leading-tight text-paper md:text-4xl lg:text-5xl">
            Build Your Outsourced Travel Operations Team
          </h2>
          <p className="mt-5 mx-auto max-w-2xl text-base leading-relaxed text-paper/65">
            Whether you need managed reservations, additional customer support, sales assistance, after-hours coverage or dedicated remote personnel, Guest Squad can help configure a travel outsourcing solution aligned with your business requirements.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <TravelDiscoveryCta
              service="general"
              label="Get Your Customized Quote"
              ctaLocation="final_cta_primary"
              className="inline-flex h-11 items-center justify-center rounded-md bg-gold-dark px-8 text-sm font-medium text-paper transition-opacity hover:opacity-90"
            />
            <TravelDiscoveryCta
              service="general"
              label="Book a Discovery Call"
              ctaLocation="final_cta_secondary"
              className="inline-flex h-11 items-center justify-center rounded-md border border-paper/30 bg-paper/10 px-7 text-sm font-medium text-paper backdrop-blur-sm transition-colors hover:bg-paper/20"
            />
          </div>
          <p className="mt-5 text-xs text-paper/35 tracking-wide">
            Your brand. Your systems. Flexible human-led operations.
          </p>
        </div>
      </section>
    </>
  );
}
