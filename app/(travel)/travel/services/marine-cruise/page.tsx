import type { Metadata } from "next";
import Image from "next/image";
import { FileText, Users, Shield, BarChart2 } from "lucide-react";
import { buildMetadata, breadcrumbSchema, compactOrganizationSchema, faqSchema } from "@/lib/seo";
import { TravelDiscoveryCta } from "@/components/site/travel-discovery-cta";
import { JsonLd } from "@/components/site/json-ld";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { ServicePageViewTracker } from "@/components/site/service-page-view-tracker";
import { SITE } from "@/lib/site-data";

const PATH = "/travel/services/marine-cruise";

export const metadata: Metadata = buildMetadata({
  title: "Yacht Charter & Marine Reservations Outsourcing | Guest Squad",
  description:
    "Outsource yacht charter sales, boat rental reservations and cruise passenger support. Flexible 24/7 managed operations and dedicated remote staffing.",
  path: PATH,
  ogImage: `${SITE.url}/images/travel/marine-hero.jpg`,
  ogImageAlt: "Guest Squad outsourced yacht charter sales, marine reservations and cruise passenger support.",
});

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SITE.url}${PATH}#service`,
  name: "Yacht Charter & Marine Reservations Outsourcing",
  serviceType: "Outsourced Charter Sales, Marine Reservations and Passenger Support",
  category: "Marine & Cruise Customer Operations Outsourcing",
  description: "Outsourced yacht charter sales administration, marine reservations, passenger support and back-office operations for yacht charter companies, charter brokers, boat rental operators and cruise businesses.",
  url: `${SITE.url}${PATH}`,
  provider: { "@id": `${SITE.url}/#organization` },
  brand: { "@id": `${SITE.url}/#organization` },
  audience: [
    { "@type": "BusinessAudience", audienceType: "Yacht charter companies" },
    { "@type": "BusinessAudience", audienceType: "Yacht charter brokers" },
    { "@type": "BusinessAudience", audienceType: "Charter fleet operators" },
    { "@type": "BusinessAudience", audienceType: "Boat rental operators" },
    { "@type": "BusinessAudience", audienceType: "Marine tourism companies" },
    { "@type": "BusinessAudience", audienceType: "Cruise and expedition operators" },
    { "@type": "BusinessAudience", audienceType: "Ferry and passenger vessel operators" },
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
  name: "Yacht Charter & Marine Reservations Outsourcing | Guest Squad",
  description: "Outsource yacht charter sales, boat rental reservations and cruise passenger support. Flexible 24/7 managed operations and dedicated remote staffing.",
  isPartOf: { "@id": `${SITE.url}/#website` },
  about: { "@id": `${SITE.url}${PATH}#service` },
  dateModified: "2026-12-15",
};

const FAQS = [
  {
    q: "What is yacht charter outsourcing?",
    a: "Yacht charter outsourcing allows charter companies and brokers to delegate selected sales administration, reservation, customer support and back-office functions to an external operations team working within approved systems and procedures.",
  },
  {
    q: "What types of marine businesses does Guest Squad support?",
    a: "Guest Squad supports yacht charter companies, charter brokers, fleet operators, boat rental businesses, marine tourism providers, cruise operators, expedition companies and passenger vessel businesses.",
  },
  {
    q: "Is Guest Squad a yacht charter broker?",
    a: "Guest Squad is a B2B travel operations outsourcing provider. We support charter businesses with agreed sales administration, reservations and customer operations rather than acting as an independent yacht broker or vessel operator.",
  },
  {
    q: "Can Guest Squad handle yacht charter sales inquiries?",
    a: "Our teams can qualify charter inquiries, collect customer requirements, check approved availability, prepare authorized quotations and follow up on prospective booking opportunities according to your sales procedures.",
  },
  {
    q: "Can outsourced agents assist yacht charter brokers?",
    a: "Remote charter sales assistants may support lead qualification, fleet availability searches, quotation administration, booking option monitoring, customer communications and approved back-office workflows.",
  },
  {
    q: "Can your agents check yacht and boat availability?",
    a: "Our teams can check approved fleet availability, vessel information, sailing schedules and reservation conditions within authorized booking systems, subject to onboarding and access requirements.",
  },
  {
    q: "Can you manage charter booking options and provisional holds?",
    a: "Authorized booking option administration may include monitoring existing provisional holds, identifying expiry dates and following up on pending decisions according to approved procedures. Extensions and contractual commitments require appropriate authorization.",
  },
  {
    q: "Can your agents assist with charter deposits and documentation?",
    a: "Our teams can assist with approved payment reminders, reservation records and outstanding documentation. Financial transactions, contract execution and handling customer funds require appropriate authorization and are not assumed as part of general support.",
  },
  {
    q: "Can your agents work with Booking Manager or NauSYS?",
    a: "Support can be configured around Booking Manager, NauSYS and other charter reservation systems, subject to approved system access, workflow requirements, agent training and onboarding assessment.",
  },
  {
    q: "Do you provide boat rental answering services?",
    a: "Guest Squad can provide branded telephone and digital customer support for boat rental inquiries, availability checks, booking assistance, departure information and agreed reservation workflows.",
  },
  {
    q: "Can you provide cruise reservations and passenger support?",
    a: "Cruise and passenger support may include reservation inquiries, group booking administration, pre-departure assistance, passenger communication and approved supplementary service workflows, subject to operational requirements.",
  },
  {
    q: "How do you handle weather cancellations and itinerary changes?",
    a: "Our teams communicate operator-approved decisions, assist with permitted reservation changes and refund request administration, and escalate exceptions to authorized marine personnel.",
  },
  {
    q: "Can we outsource only after-hours or seasonal support?",
    a: "After-hours, overnight, weekend, overflow, seasonal and full 24/7 coverage can be arranged according to agreed operational requirements.",
  },
  {
    q: "Can we hire a dedicated yacht charter assistant?",
    a: "Dedicated remote staffing can be arranged for charter sales administration, reservation support, customer communication and back-office responsibilities, subject to recruitment and training requirements.",
  },
  {
    q: "How much does yacht charter and marine outsourcing cost?",
    a: "Pricing depends on contact volumes, coverage hours, fleet size, workflow complexity, charter sales responsibilities, seasonal requirements and whether shared or dedicated personnel are required.",
  },
  {
    q: "Can we start with a two-week pilot?",
    a: "A two-week pilot can be arranged with agreed workflows, coverage hours, staffing arrangements, commercial terms and evaluation criteria before proceeding with a broader engagement.",
  },
];

export default function MarineCruisePage() {
  return (
    <>
      <ServicePageViewTracker serviceName="travel-marine-cruise" />
      <JsonLd
        data={[
          compactOrganizationSchema(),
          serviceJsonLd,
          webPageJsonLd,
          breadcrumbSchema([
            { name: "Home", path: "/", noLink: true },
            { name: "Travel", path: "/travel" },
            { name: "Marine & Cruise", path: PATH },
          ]),
          faqSchema(FAQS),
        ]}
      />

      <Breadcrumbs
        items={[
          { name: "Home", path: "/", noLink: true },
          { name: "Travel", path: "/travel" },
          { name: "Marine & Cruise", path: PATH },
        ]}
      />

      {/* Section 1 — Hero */}
      <section id="hero" className="border-b border-line bg-ink">
        <div className="grid lg:grid-cols-2 lg:min-h-[520px]">
          <div className="flex flex-col justify-center px-6 py-20 md:px-12 md:py-24 lg:px-16">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              Marine &amp; Cruise Operations Outsourcing
            </p>
            <h1 className="text-4xl font-bold leading-tight text-paper md:text-5xl lg:text-6xl">
              Yacht Charter &amp; Marine Reservations Outsourcing
            </h1>
            <p className="mt-4 text-xl font-medium text-gold-dark/80 md:text-2xl">
              Capture more charter inquiries. Create more booking opportunities. Reduce operational workload.
            </p>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-paper/70">
              Guest Squad provides outsourced charter sales, reservations, passenger support and back-office operations for yacht charter companies, boat rental operators and cruise businesses.
            </p>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-paper/55">
              Our human-led teams work under your brand and within your existing reservation systems and approved operating procedures, helping you extend operational coverage and focus on growing your marine business.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <TravelDiscoveryCta
                service="marine-cruise"
                label="Get an Outsourcing Quote"
                className="inline-flex h-11 items-center justify-center rounded-md bg-gold-dark px-6 text-sm font-medium text-paper transition-opacity hover:opacity-90"
                ctaLocation="hero-primary"
              />
              <TravelDiscoveryCta
                service="marine-cruise"
                label="Book a Discovery Call"
                className="inline-flex h-11 items-center justify-center rounded-md border border-paper/20 px-6 text-sm font-medium text-paper/80 transition-opacity hover:opacity-90"
                ctaLocation="hero-secondary"
              />
            </div>
            <div className="mt-6 flex flex-wrap gap-4">
              {["24/7 Coverage", "Your Fleet & Systems", "Seasonal & Year-Round Support"].map((item) => (
                <span key={item} className="flex items-center gap-1.5 text-xs text-paper/50">
                  <span className="h-1 w-1 rounded-full bg-gold-dark" />
                  {item}
                </span>
              ))}
            </div>
          </div>
          <div className="relative hidden lg:block">
            <Image
              src="/images/travel/marine-hero.jpg"
              alt="Premium yacht sailing in open blue water"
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
              <p className="text-xs text-ink-soft">Reservations and passenger support</p>
            </div>
            <div className="flex flex-col items-center gap-1 px-6 text-center">
              <p className="text-lg font-semibold text-ink">Human-led</p>
              <p className="text-xs text-ink-soft">Trained marine operations teams</p>
            </div>
            <div className="flex flex-col items-center gap-1 px-6 text-center">
              <p className="text-lg font-semibold text-ink">Flexible</p>
              <p className="text-xs text-ink-soft">Seasonal and year-round coverage</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3 — Introduction */}
      <section id="marine-operations-outsourcing" className="py-16 md:py-22">
        <div className="container">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div className="overflow-hidden rounded-xl">
              <Image
                src="/images/travel/marine-introduction.jpg"
                alt="Marine reservations professional working in a modern waterfront office"
                width={700}
                height={420}
                className="h-[420px] w-full object-cover rounded-xl"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">You Deliver Exceptional Voyages. We Support the Operations.</p>
              <h2 className="text-3xl font-medium leading-tight text-ink md:text-4xl">
                Outsourced Operations for Yacht Charter &amp; Marine Businesses
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-soft">
                Marine businesses manage more than delivering exceptional experiences on the water. Charter inquiries, fleet availability, quotation follow-ups, booking administration and passenger communication require consistent operational attention.
              </p>
              <p className="mt-3 text-base leading-relaxed text-ink-soft">
                Guest Squad provides outsourced marine reservations and customer operations teams that work as an extension of your business. We support charter sales administration, customer communications, booking workflows and back-office responsibilities within your existing systems and approved procedures.
              </p>
              <p className="mt-3 text-base leading-relaxed text-ink-soft">
                Whether you need additional charter sales capacity, after-hours reservations, seasonal customer support or a fully managed marine operations desk, our flexible outsourcing models help extend your operational coverage without requiring you to build another internal team.
              </p>
              <ul className="mt-6 flex flex-col gap-3">
                {[
                  "Capture charter and reservation inquiries outside regular office hours.",
                  "Give charter brokers more time to focus on qualified sales opportunities.",
                  "Follow up on outstanding quotations and booking requests.",
                  "Maintain consistent passenger communication.",
                  "Support booking administration and reservation accuracy.",
                  "Extend operational capacity during peak sailing seasons.",
                  "Reduce repetitive customer service and back-office workloads.",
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
      <section id="marine-outsourcing-services" className="py-16 md:py-22 bg-surface">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">What We Handle</p>
            <h2 className="text-3xl font-medium leading-tight text-ink md:text-4xl">
              Marine Reservations, Charter Sales &amp; Passenger Support Services
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Our outsourced marine operations teams support the customer journey from the first charter inquiry to confirmed reservations, pre-departure communication and post-booking administration.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                img: "/images/travel/marine-reservations.jpg",
                alt: "Marine reservations specialist reviewing booking availability",
                title: "Yacht Charter & Marine Reservations Management",
                body: "Check fleet availability, sailing schedules, vessel specifications, approved pricing and booking conditions. Process reservations, confirmations and permitted amendments within your existing reservation systems and authorized procedures.",
              },
              {
                img: "/images/travel/marine-charter-sales.jpg",
                alt: "Yacht charter representative discussing charter options with prospective customers",
                title: "Yacht Charter Sales & Lead Management",
                body: "Qualify private, corporate and group charter inquiries, prepare approved quotations, monitor authorized booking options and follow up with prospective customers according to your sales procedures.",
              },
              {
                img: "/images/travel/marine-customer-support.jpg",
                alt: "Professional customer support specialist working in a premium office",
                title: "24/7 Marine Call Center & Passenger Support",
                body: "Provide white-label telephone, email, live chat and WhatsApp assistance for charter inquiries, marine reservations, passenger questions and approved special arrangements under your business's brand.",
              },
              {
                img: "/images/travel/marine-embarkation.jpg",
                alt: "Passengers preparing to board a cruise ship or passenger vessel",
                title: "Pre-Departure & Embarkation Support",
                body: "Communicate departure reminders, boarding instructions, marina locations, approved documentation requirements, transfer information and check-in procedures to customers before their scheduled voyage.",
              },
              {
                img: "/images/travel/marine-excursions.jpg",
                alt: "Cruise passengers enjoying a coastal shore excursion",
                title: "Cruise Reservations, Group Sales & Upgrades",
                body: "Support approved cabin reservations, group inquiries, shore excursion bookings, onboard packages, upgrades and supplementary service sales according to your operating procedures.",
              },
              {
                img: "/images/travel/marine-back-office.jpg",
                alt: "Marine operations coordinator working with computer and telephone",
                title: "Marine Back-Office & Disruption Support",
                body: "Maintain booking records, assist with approved deposit reminders, coordinate supplier communications, administer cancellation requests, communicate operator-approved itinerary changes and escalate operational exceptions.",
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

      {/* Section 5 — Mid-page CTA */}
      <section id="outsourcing-quote" className="bg-ink py-14">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Flexible Support for Your Marine Business</p>
            <h2 className="mt-3 text-3xl font-bold leading-tight text-paper md:text-4xl">
              Need More Charter Sales &amp; Reservation Coverage?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-paper/70">
              Tell us about your fleet, charter inquiries, booking volumes and sailing seasons. We&rsquo;ll recommend an outsourcing model tailored to your marine business.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <TravelDiscoveryCta
                service="marine-cruise"
                label="Get My Outsourcing Quote"
                className="inline-flex h-11 items-center justify-center rounded-md bg-gold-dark px-6 text-sm font-medium text-paper transition-opacity hover:opacity-90"
                ctaLocation="mid-page-primary"
              />
              <TravelDiscoveryCta
                service="marine-cruise"
                label="Discuss Your Requirements"
                className="inline-flex h-11 items-center justify-center rounded-md border border-paper/20 px-6 text-sm font-medium text-paper/80 transition-opacity hover:opacity-90"
                ctaLocation="mid-page-secondary"
              />
            </div>
            <p className="mt-5 text-xs text-paper/40">Charter sales · Reservations · Passenger support · Seasonal staffing</p>
          </div>
        </div>
      </section>

      {/* Section 6 — Marine businesses */}
      <section id="marine-businesses" className="py-16 md:py-22">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Built for Businesses on the Water</p>
            <h2 className="text-3xl font-medium leading-tight text-ink md:text-4xl">Marine &amp; Cruise Businesses We Support</h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Our outsourcing services are designed around the sales, reservations and customer operations requirements of yacht charter companies, marine tourism providers and passenger transport businesses.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { img: "/images/travel/industry-yacht-charter.jpg", alt: "Luxury yacht anchored in clear blue water", title: "Yacht Charter Companies", body: "Support charter inquiries, fleet availability, reservation administration, customer communications and approved charter booking workflows for crewed and bareboat charter businesses." },
              { img: "/images/travel/marine-charter-sales.jpg", alt: "Yacht charter broker reviewing fleet options", title: "Yacht Charter Brokers", body: "Assist with lead qualification, vessel searches, approved charter quotations, booking option monitoring, customer follow-ups and broker administration." },
              { img: "/images/travel/industry-boat-rental.jpg", alt: "Recreational boats at a premium marina", title: "Boat Rental Operators", body: "Handle rental inquiries, availability checks, booking confirmations, customer questions, departure instructions and seasonal reservation workloads." },
              { img: "/images/travel/marine-excursions.jpg", alt: "Sailing tour passengers on a coastal excursion", title: "Marine Tourism & Excursion Companies", body: "Support reservations, customer communication and approved administrative workflows for sailing tours, fishing charters, sightseeing cruises and water-based experiences." },
              { img: "/images/travel/industry-cruise.jpg", alt: "Cruise ship sailing through scenic coastal landscape", title: "Cruise & Expedition Operators", body: "Assist with cruise reservations, cabin inquiries, group bookings, passenger communication, pre-departure assistance and approved supplementary service sales." },
              { img: "/images/travel/industry-ferry.jpg", alt: "Modern passenger ferry sailing across open water", title: "Ferry & Passenger Vessel Operators", body: "Support ticket inquiries, sailing schedule communications, reservation administration, passenger assistance and operator-approved disruption updates." },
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

      {/* Section 7 — Charter sales specialist */}
      <section id="charter-sales-operations" className="py-16 md:py-22 bg-surface">
        <div className="container">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Specialist Charter Sales Support</p>
            <h2 className="text-3xl font-medium leading-tight text-ink md:text-4xl">Yacht Charter Sales &amp; Broker Support Operations</h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Yacht charter sales involve more than responding to an inquiry. Charter companies and brokers need to qualify customer requirements, review fleet availability, prepare quotations, monitor booking options and maintain communication throughout the reservation process.
            </p>
            <p className="mt-3 text-base leading-relaxed text-ink-soft">
              Guest Squad provides outsourced charter sales administration and reservations support based on your approved sales procedures, system access and operational requirements.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Charter Inquiry Qualification",
                body: "Collect prospective customer requirements, including preferred charter dates, destinations, group size, budget, vessel preferences and applicable charter arrangements. Record qualified inquiries and escalate opportunities requiring specialist broker involvement.",
              },
              {
                title: "Fleet Availability & Vessel Matching",
                body: "Check authorized fleet inventory, vessel specifications, charter dates and availability according to approved search criteria. Support customer inquiries for crewed yachts, bareboat charters, catamarans and motor yachts, where applicable.",
              },
              {
                title: "Charter Quotation Support",
                body: "Prepare and communicate approved charter quotations based on authorized pricing, charter terms and vessel availability. Collect additional customer requirements and support the preparation of alternative offers.",
              },
              {
                title: "Charter Option & Booking Hold Administration",
                body: "Monitor authorized provisional bookings, option expiry dates and outstanding customer decisions. Communicate relevant deadlines and escalate requests requiring extensions or further authorization.",
              },
              {
                title: "Charter Sales Follow-Up",
                body: "Follow up on outstanding quotations, prospective customer inquiries and pending reservation decisions according to agreed sales procedures. Escalate negotiations, pricing exceptions and contractual questions to authorized charter personnel.",
              },
              {
                title: "Reservation, Deposit & Documentation Administration",
                body: "Maintain approved booking records, communicate payment schedules, send authorized deposit reminders and track outstanding charter documentation, including administrative communication concerning security deposits and charter agreement requirements, where applicable.",
              },
            ].map((card) => (
              <div key={card.title} className="rounded-xl border border-line bg-paper p-6">
                <h3 className="text-sm font-semibold text-ink">{card.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{card.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-xs text-ink-muted max-w-3xl">
            Specialist charter sales administration depends on approved operating procedures, system permissions and delegated responsibilities. Negotiations, charter agreement execution, financial transactions and other regulated activities remain subject to appropriate authorization. Guest Squad does not represent itself as an independent yacht charter broker or vessel operator.
          </p>
        </div>
      </section>

      {/* Section 8 — Operational scenarios */}
      <section id="marine-passenger-support" className="py-16 md:py-22">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">When Your Customers Need You Most</p>
            <h2 className="text-3xl font-medium leading-tight text-ink md:text-4xl">24/7 Marine &amp; Passenger Support</h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Marine operations continue beyond regular office hours. Charter inquiries, sailing schedule changes, marina arrival questions and passenger assistance requests can occur when your team is unavailable or focused on vessel operations. Guest Squad helps manage approved customer communication and reservation workflows during agreed coverage hours, while escalating issues requiring specialist or operational authorization.
            </p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "After-Hours Charter Inquiries", body: "Capture customer requirements, record qualified charter opportunities and support permitted reservation inquiries outside regular business hours." },
              { title: "Last-Minute Vessel Availability Requests", body: "Check approved fleet availability, vessel information and booking conditions before communicating available options." },
              { title: "Expiring Charter Options", body: "Monitor authorized booking option deadlines, follow up according to agreed procedures and escalate pending decisions to charter personnel." },
              { title: "Marina Arrival & Boarding Questions", body: "Provide approved marina locations, meeting points, arrival instructions and boarding information to customers." },
              { title: "Weather-Related Cancellations", body: "Communicate operator-approved cancellation decisions, rescheduling options and applicable refund procedures." },
              { title: "Sailing Schedule & Itinerary Changes", body: "Notify affected customers of approved schedule changes, itinerary updates and revised departure information." },
              { title: "Passenger Documentation Inquiries", body: "Provide operator-approved information about check-in procedures, required documentation and pre-departure arrangements. Independent immigration or visa advice is not provided." },
              { title: "Peak-Season Reservation Surges", body: "Extend charter inquiry, reservation and customer communication capacity during peak sailing seasons and periods of increased demand." },
            ].map((s) => (
              <div key={s.title} className="flex items-start gap-4 rounded-xl border border-line bg-surface p-5">
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-gold-dark" />
                <div>
                  <h3 className="text-sm font-semibold text-ink">{s.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{s.body}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-6 text-xs text-ink-muted max-w-3xl mx-auto text-center">
            Maritime safety, vessel suitability, navigation, sailing authorization, emergency response and on-site operational responsibilities remain with qualified and authorized marine personnel. Guest Squad provides remote customer and administrative support, not maritime emergency response or independent safety decision-making.
          </p>
        </div>
      </section>

      {/* Section 9 — Technology */}
      <section id="marine-reservation-systems" className="border-y border-line bg-ink">
        <div className="container grid gap-0 lg:grid-cols-[1fr_1fr]">
          <div className="flex flex-col justify-center py-14 pr-10">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Your Fleet. Your Systems. Our People.</p>
            <h2 className="text-3xl font-medium leading-tight text-paper">Yacht Charter &amp; Marine Reservation Systems</h2>
            <p className="mt-4 text-sm leading-relaxed text-paper/65">
              Guest Squad works within your existing charter management systems, marine reservation platforms, CRM and communication channels, allowing you to retain your current technology and approved operating procedures.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-paper/65">
              Our teams are onboarded according to your fleet information, booking processes, system permissions and workflow requirements.
            </p>
            <p className="mt-6 text-xs text-paper/35">
              Supported systems and workflows depend on authorized access, agent experience, training and onboarding assessment. Platform names are examples of systems that may be assessed.
            </p>
          </div>
          <div className="border-l border-line/30 py-14 pl-10">
            <div className="flex flex-col gap-6">
              <div>
                <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-paper/50">Yacht Charter Reservation Platforms</h3>
                <div className="grid grid-cols-3 gap-3">
                  {["Booking Manager", "NauSYS", "YachtSys"].map((p) => (
                    <div key={p} className="flex h-12 items-center justify-center rounded-lg border border-line/30 bg-paper/5 px-3 text-sm font-medium text-paper/80 text-center leading-tight">
                      {p}
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-xs text-paper/40">Assist with approved fleet availability searches, charter quotations, reservation administration, booking option monitoring and charter-related customer communication.</p>
              </div>
              <div>
                <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-paper/50">Boat Rental &amp; Marine Activity Systems</h3>
                <div className="grid grid-cols-3 gap-3">
                  {["Docklyne", "FareHarbor", "Bókun", "Checkfront", "Rezdy", "Other Systems"].map((p) => (
                    <div key={p} className="flex h-12 items-center justify-center rounded-lg border border-line/30 bg-paper/5 px-3 text-sm font-medium text-paper/80 text-center leading-tight">
                      {p}
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-xs text-paper/40">Support approved boat rental availability checks, booking confirmations, participant records, reservation amendments and customer communication.</p>
              </div>
              <div>
                <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-paper/50">Customer Communication &amp; CRM</h3>
                <div className="grid grid-cols-3 gap-3">
                  {["Telephone", "Email", "Live Chat", "WhatsApp", "CRM Systems", "Other Tools"].map((p) => (
                    <div key={p} className="flex h-12 items-center justify-center rounded-lg border border-line/30 bg-paper/5 px-3 text-sm font-medium text-paper/80 text-center leading-tight">
                      {p}
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-xs text-paper/40">Handle charter inquiries, quotation follow-ups, booking assistance, passenger communications and approved customer records using your existing communication tools.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 10 — Delivery models */}
      <section id="marine-outsourcing-plans" className="py-16 md:py-22 bg-surface">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Flexible Marine Outsourcing</p>
            <h2 className="text-3xl font-medium leading-tight text-ink md:text-4xl">Flexible Marine &amp; Cruise Outsourcing Plans</h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Choose outsourced charter sales support, managed reservations coverage or dedicated remote personnel according to your fleet size, inquiry volumes, sailing seasons and operational requirements.
            </p>
          </div>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            <div className="rounded-xl border border-line bg-paper p-7 flex flex-col">
              <h3 className="text-base font-semibold text-gold-dark">Managed Yacht Charter Sales Desk</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                An outsourced charter sales administration team supporting inquiry qualification, approved quotations, follow-ups and reservation workflows according to your business&rsquo;s sales procedures.
              </p>
              <ul className="mt-4 flex flex-col gap-2 flex-1">
                {["Charter inquiry handling", "Lead qualification", "Fleet availability checks", "Approved quotation preparation", "Booking option administration", "Sales follow-ups", "CRM and reservation record updates", "Operational supervision and reporting"].map((b) => (
                  <li key={b} className="text-sm text-ink-soft before:mr-2 before:text-gold-dark before:content-['✓']">{b}</li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-ink-muted">Suitable for yacht charter companies, charter brokers and fleet operators.</p>
              <div className="mt-6">
                <TravelDiscoveryCta
                  service="marine-cruise"
                  label="Request Charter Sales Support"
                  className="inline-flex h-10 items-center justify-center rounded-md border border-gold-dark px-5 text-sm font-medium text-gold-dark transition-colors hover:bg-gold-dark hover:text-paper"
                  ctaLocation="charter-sales-cta"
                />
              </div>
            </div>
            <div className="rounded-xl border border-line bg-paper p-7 flex flex-col">
              <h3 className="text-base font-semibold text-gold-dark">Managed Marine Reservations &amp; Passenger Support</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                An outsourced reservations and customer support desk managed by Guest Squad, with agreed coverage, documented workflows and operational supervision.
              </p>
              <ul className="mt-4 flex flex-col gap-2 flex-1">
                {["Marine and boat rental reservations", "Passenger and guest communication", "After-hours support", "Seasonal and overflow coverage", "Pre-departure assistance", "Approved booking administration", "Operational escalation", "Quality assurance and reporting"].map((b) => (
                  <li key={b} className="text-sm text-ink-soft before:mr-2 before:text-gold-dark before:content-['✓']">{b}</li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-ink-muted">Suitable for boat rental operators, marine tourism companies, cruise businesses and passenger vessel operators.</p>
              <div className="mt-6">
                <TravelDiscoveryCta
                  service="marine-cruise"
                  label="Request Managed Operations"
                  className="inline-flex h-10 items-center justify-center rounded-md border border-gold-dark px-5 text-sm font-medium text-gold-dark transition-colors hover:bg-gold-dark hover:text-paper"
                  ctaLocation="managed-operations-cta"
                />
              </div>
            </div>
            <div className="rounded-xl border border-line bg-paper p-7 flex flex-col">
              <h3 className="text-base font-semibold text-gold-dark">Dedicated Remote Marine Operations Staffing</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                Remote marine operations professionals recruited and onboarded according to your required roles, working hours and operational responsibilities.
              </p>
              <ul className="mt-4 flex flex-col gap-2 flex-1">
                {["Yacht charter sales assistants", "Charter broker assistants", "Marine reservations specialists", "Boat rental booking agents", "Passenger customer support agents", "Sales support coordinators", "Booking administrators", "Back-office operations staff"].map((b) => (
                  <li key={b} className="text-sm text-ink-soft before:mr-2 before:text-gold-dark before:content-['✓']">{b}</li>
                ))}
              </ul>
              <div className="mt-6">
                <TravelDiscoveryCta
                  service="marine-cruise"
                  label="Request Dedicated Staffing"
                  className="inline-flex h-10 items-center justify-center rounded-md border border-gold-dark px-5 text-sm font-medium text-gold-dark transition-colors hover:bg-gold-dark hover:text-paper"
                  ctaLocation="dedicated-staffing-cta"
                />
              </div>
            </div>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-4">
            {[
              { name: "After-Hours Coverage", body: "Extend charter inquiry, reservation and passenger support into evenings, overnight hours, weekends and holidays." },
              { name: "Overflow Support", body: "Add operational capacity during periods of increased charter inquiries and reservation volumes." },
              { name: "Seasonal Marine Staffing", body: "Configure temporary or recurring coverage around peak charter seasons, sailing schedules and anticipated customer demand." },
              { name: "Full 24/7 Operations", body: "Maintain agreed charter sales, reservation and customer support coverage across different time zones." },
            ].map((opt) => (
              <div key={opt.name} className="rounded-xl border border-line bg-paper p-5 text-center">
                <h3 className="text-sm font-semibold text-gold-dark">{opt.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{opt.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm leading-relaxed text-ink-muted max-w-3xl">
            Pricing is tailored to your fleet size, contact volumes, coverage hours, charter sales responsibilities, booking complexity, seasonal requirements and preferred staffing model. Specialist charter sales responsibilities may require a different commercial arrangement from general reservations and customer support.
          </p>
        </div>
      </section>

      {/* Section 11 — Operational accountability */}
      <section id="operational-accountability" className="py-16 md:py-22">
        <div className="container">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">More Than Remote Staffing</p>
            <h2 className="text-3xl font-medium leading-tight text-ink md:text-4xl">Managed Marine Operations With Accountability</h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Our managed operations model is designed around documented fleet information, approved charter sales procedures and operational visibility, helping marine businesses maintain control while outsourcing selected functions.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-line bg-surface p-6">
              <FileText className="h-6 w-6 text-gold-dark mb-3" aria-hidden="true" />
              <h3 className="text-sm font-semibold text-ink">Fleet &amp; Charter Knowledge Base</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">Document vessel specifications, charter products, destinations, approved pricing information, inclusions, passenger policies, marina instructions and common customer questions during onboarding.</p>
            </div>
            <div className="rounded-xl border border-line bg-surface p-6">
              <Shield className="h-6 w-6 text-gold-dark mb-3" aria-hidden="true" />
              <h3 className="text-sm font-semibold text-ink">Documented Operating Procedures</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">Define approved inquiry qualification, quotation preparation, booking option administration, reservation handling, payment reminder responsibilities and escalation procedures.</p>
            </div>
            <div className="rounded-xl border border-line bg-surface p-6">
              <Users className="h-6 w-6 text-gold-dark mb-3" aria-hidden="true" />
              <h3 className="text-sm font-semibold text-ink">Operational Supervision &amp; Shift Handovers</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">Configure agreed coverage management, service oversight, pending quotation handovers, outstanding reservation monitoring and escalation coordination.</p>
            </div>
            <div className="rounded-xl border border-line bg-surface p-6">
              <BarChart2 className="h-6 w-6 text-gold-dark mb-3" aria-hidden="true" />
              <h3 className="text-sm font-semibold text-ink">Quality Assurance &amp; Sales Reporting</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">Use agreed reporting and quality checks to provide visibility into charter inquiries, quotation activity, booking records, customer communications and operational exceptions.</p>
            </div>
          </div>
          <p className="mt-6 text-sm leading-relaxed text-ink-muted max-w-3xl">
            Reporting can be configured around agreed commercial and operational metrics, including incoming inquiries, qualified charter leads, quotations prepared, pending booking options, confirmed reservations, outstanding follow-ups, reservation accuracy and escalated incidents.
          </p>
        </div>
      </section>

      {/* Section 12 — Pilot */}
      <section id="marine-operations-pilot" className="py-16 md:py-22 bg-surface">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Getting Started</p>
            <h2 className="text-3xl font-medium leading-tight text-ink md:text-4xl">Start With a Two-Week Marine Operations Pilot</h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Evaluate outsourced charter sales assistance, marine reservations or passenger support through a structured pilot with agreed workflows, coverage requirements and performance evaluation criteria.
            </p>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { n: "01", title: "Understand Your Marine Business", body: "Review your fleet, charter products, destinations, booking systems, inquiry volumes, sailing seasons, customer segments and operational requirements." },
              { n: "02", title: "Configure Your Knowledge Base & Workflows", body: "Document vessel information, approved pricing procedures, charter quotation workflows, booking conditions, customer communication standards, system permissions and escalation boundaries." },
              { n: "03", title: "Train & Validate Your Operations Team", body: "Prepare agents on your brand, fleet information, reservation systems, approved sales procedures and operational responsibilities. Validate agent understanding before live operations begin." },
              { n: "04", title: "Launch & Evaluate Your Two-Week Pilot", body: "Evaluate agreed service coverage, inquiry handling, quotation administration, booking accuracy, customer communication and operational workflows before expanding the engagement." },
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
              service="marine-cruise"
              label="Discuss Your Two-Week Pilot"
              className="inline-flex h-11 items-center justify-center rounded-md bg-gold-dark px-6 text-sm font-medium text-paper transition-opacity hover:opacity-90"
              ctaLocation="pilot-cta"
            />
            <p className="mt-3 text-xs text-ink-muted">Pilot scope, staffing arrangements, commercial terms and evaluation criteria are agreed before launch.</p>
          </div>
        </div>
      </section>

      {/* Section 13 — FAQs */}
      <section id="marine-outsourcing-faqs" className="py-16 md:py-22">
        <div className="container">
          <div className="grid gap-10 lg:grid-cols-[1fr_320px] lg:items-start">
            <div className="rounded-xl border border-line bg-paper p-7">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Frequently Asked Questions</p>
              <h2 className="text-2xl font-medium text-ink">Yacht Charter &amp; Marine Outsourcing FAQs</h2>
              <div className="mt-6">
                <FaqAccordion items={FAQS} defaultOpenCount={1} />
              </div>
            </div>
            <div className="rounded-xl border border-line/20 bg-ink p-7 h-fit lg:sticky lg:top-8">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-gold-dark mb-2">Next Step</p>
              <h3 className="text-xl font-medium text-paper mb-3">Let&rsquo;s Build Your Marine Operations Team</h3>
              <p className="text-sm leading-relaxed text-paper/70 mb-5">
                Discuss your fleet, charter sales requirements, reservation volumes and operating seasons with our team.
              </p>
              <TravelDiscoveryCta
                service="marine-cruise"
                label="Request an Outsourcing Quote"
                className="flex w-full items-center justify-center rounded-md bg-gold-dark px-5 py-2.5 text-sm font-medium text-paper transition-opacity hover:opacity-90"
                ctaLocation="faq-sidebar-primary"
              />
              <div className="mt-3">
                <TravelDiscoveryCta
                  service="marine-cruise"
                  label="Book a Discovery Call"
                  className="flex w-full items-center justify-center rounded-md border border-paper/20 px-5 py-2.5 text-sm font-medium text-paper/80 transition-opacity hover:opacity-90"
                  ctaLocation="faq-sidebar-secondary"
                />
              </div>
              <div className="mt-6 border-t border-line/20 pt-5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-paper/40 mb-3">Related Services</p>
                <div className="flex flex-col gap-2">
                  <a href="/travel/services/tours-activities" className="flex items-center gap-1.5 text-sm text-gold-dark underline underline-offset-2 hover:opacity-80">Tours &amp; Activities</a>
                  <a href="/travel/services/ground-transportation" className="flex items-center gap-1.5 text-sm text-gold-dark underline underline-offset-2 hover:opacity-80">Ground Transportation</a>
                  <a href="/travel/services/travel-agencies" className="flex items-center gap-1.5 text-sm text-gold-dark underline underline-offset-2 hover:opacity-80">Travel Agencies &amp; Air Ticketing</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 14 — Final CTA */}
      <section id="contact-marine-team" className="bg-ink py-16 md:py-20">
        <div className="container text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Your Fleet. Your Customers. Our Operational Support.</p>
          <h2 className="text-3xl font-medium leading-tight text-paper md:text-4xl">
            Build Your Outsourced Marine Reservations Desk
          </h2>
          <p className="mt-3 max-w-2xl mx-auto text-base leading-relaxed text-paper/65">
            Whether you need additional charter sales capacity, after-hours reservations, seasonal staffing or a fully managed passenger support desk, Guest Squad can help configure an outsourcing solution around your marine business requirements.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <TravelDiscoveryCta
              service="marine-cruise"
              label="Get Your Customized Quote"
              className="inline-flex h-11 items-center justify-center rounded-md bg-gold-dark px-6 text-sm font-medium text-paper transition-opacity hover:opacity-90"
              ctaLocation="final-cta-primary"
            />
            <TravelDiscoveryCta
              service="marine-cruise"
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
