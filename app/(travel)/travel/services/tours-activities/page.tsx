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

const PATH = "/travel/services/tours-activities";

export const metadata: Metadata = buildMetadata({
  title: "Tour Operator Outsourcing & Reservations Support | Guest Squad",
  description:
    "Outsource tour bookings, reservations, OTA inboxes and 24/7 customer support. Managed operations and dedicated staffing for tour and activity providers.",
  path: PATH,
  ogImage: `${SITE.url}/images/travel/tours-hero.jpg`,
  ogImageAlt: "Guest Squad outsourced tour reservations, booking operations and customer support for tour and activity providers.",
});

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SITE.url}${PATH}#service`,
  name: "Tour Operator Outsourcing & Reservations Support",
  serviceType: "Outsourced Tour Reservations, Customer Support and Booking Operations",
  category: "Tour & Activity Operations Outsourcing",
  description: "Outsourced tour reservations, booking sales, customer support, authorized OTA booking administration and back-office operations for tour operators, activity providers and experience businesses.",
  url: `${SITE.url}${PATH}`,
  provider: { "@id": `${SITE.url}/#organization` },
  brand: { "@id": `${SITE.url}/#organization` },
  audience: [
    { "@type": "BusinessAudience", audienceType: "Tour operators" },
    { "@type": "BusinessAudience", audienceType: "Activity providers" },
    { "@type": "BusinessAudience", audienceType: "Experience businesses" },
    { "@type": "BusinessAudience", audienceType: "Adventure tourism businesses" },
    { "@type": "BusinessAudience", audienceType: "Visitor attractions" },
    { "@type": "BusinessAudience", audienceType: "Group tour companies" },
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
  name: "Tour Operator Outsourcing & Reservations Support | Guest Squad",
  description: "Outsource tour bookings, reservations, OTA inboxes and 24/7 customer support. Managed operations and dedicated staffing for tour and activity providers.",
  isPartOf: { "@id": `${SITE.url}/#website` },
  about: { "@id": `${SITE.url}${PATH}#service` },
  dateModified: "2026-12-15",
};

const FAQS = [
  {
    q: "What is tour operator outsourcing?",
    a: "Tour operator outsourcing allows tour and activity businesses to delegate selected reservation, customer communication, booking administration and back-office functions to an external operations team working within approved systems and procedures.",
  },
  {
    q: "What types of tour and activity businesses do you support?",
    a: "Guest Squad supports day tour operators, multi-day tour companies, activity and adventure providers, visitor attractions, private tour businesses, food tours, walking tours and cultural experience providers.",
  },
  {
    q: "Is Guest Squad a tour operator or an outsourcing provider?",
    a: "Guest Squad is a B2B travel operations outsourcing provider. We support tour and activity businesses with agreed operational functions rather than selling tours or experiences directly to consumers.",
  },
  {
    q: "Can your agents handle tour reservations and check availability?",
    a: "Our teams can handle booking inquiries, check approved availability and capacity, administer reservations and communicate booking confirmations within your existing reservation systems and procedures.",
  },
  {
    q: "Can you handle private and group tour inquiries?",
    a: "Yes. Our teams can qualify inquiries, collect booking requirements, prepare approved quotations and follow up on private or group reservation opportunities.",
  },
  {
    q: "Can you manage customer messages from Viator or GetYourGuide?",
    a: "Authorized marketplace customer communications and booking administration may be supported, subject to platform permissions, approved account access, agent training and operator procedures.",
  },
  {
    q: "Can your agents work with FareHarbor, Bókun or Rezdy?",
    a: "Support can be configured around these and other tour reservation platforms, subject to system access, workflow requirements and agent onboarding.",
  },
  {
    q: "Do you provide 24/7 and after-hours tour operator support?",
    a: "After-hours, overnight, weekend, holiday, overflow and full 24/7 coverage can be arranged according to agreed operational requirements.",
  },
  {
    q: "Can you assist guests on the day of their tour?",
    a: "Our teams can provide approved meeting-point directions, pickup information, arrival instructions, booking assistance and escalation coordination during agreed coverage hours.",
  },
  {
    q: "How do you handle weather cancellations and tour disruptions?",
    a: "Our teams follow documented operator procedures, communicate approved cancellation decisions, assist with permitted rescheduling and refund request administration, and escalate issues requiring authorization.",
  },
  {
    q: "Can you handle cancellations, booking changes and refunds?",
    a: "Our teams can manage permitted reservation amendments, cancellation inquiries and refund request administration according to your booking policies. Financial transactions require appropriate authorization.",
  },
  {
    q: "Will your agents understand our tours and experiences?",
    a: "During onboarding, agents are trained on documented tour information, schedules, meeting points, inclusions, participant requirements and operating procedures. Their understanding is validated before live service delivery.",
  },
  {
    q: "Can we outsource seasonal tour operations?",
    a: "Yes. Coverage can be configured around peak booking seasons, promotional periods, scheduled departures and temporary increases in reservation or customer support volumes.",
  },
  {
    q: "Can we hire a dedicated tour operator assistant?",
    a: "Dedicated remote staffing can be arranged for reservations, booking sales, customer support and administrative roles, subject to recruitment and training requirements.",
  },
  {
    q: "How much does tour operator outsourcing cost?",
    a: "Pricing depends on operating hours, booking and inquiry volumes, communication channels, workflow complexity, seasonal staffing requirements and whether shared or dedicated personnel are required.",
  },
  {
    q: "Can we start with a two-week pilot?",
    a: "A two-week pilot can be arranged with agreed workflows, coverage hours, staffing arrangements, commercial terms and evaluation criteria before proceeding with a broader engagement.",
  },
];

export default function ToursActivitiesPage() {
  return (
    <>
      <ServicePageViewTracker serviceName="travel-tours-activities" />
      <JsonLd
        data={[
          compactOrganizationSchema(),
          serviceJsonLd,
          webPageJsonLd,
          breadcrumbSchema([
            { name: "Home", path: "/", noLink: true },
            { name: "Travel", path: "/travel" },
            { name: "Tours & Activities", path: PATH },
          ]),
          faqSchema(FAQS),
        ]}
      />

      <Breadcrumbs
        items={[
          { name: "Home", path: "/", noLink: true },
          { name: "Travel", path: "/travel" },
          { name: "Tours & Activities", path: PATH },
        ]}
      />

      {/* Section 1 — Hero */}
      <section id="hero" className="border-b border-line bg-ink">
        <div className="grid lg:grid-cols-2 lg:min-h-[520px]">
          <div className="flex flex-col justify-center px-6 py-20 md:px-12 md:py-24 lg:px-16">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              Tours &amp; Activities Outsourcing
            </p>
            <h1 className="text-4xl font-bold leading-tight text-paper md:text-5xl lg:text-6xl">
              Tour Operator Outsourcing &amp; Reservations Support
            </h1>
            <p className="mt-4 text-xl font-medium text-gold-dark/80 md:text-2xl">
              More bookings. Smoother departures. Less operational workload.
            </p>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-paper/70">
              Guest Squad provides outsourced tour reservations, booking sales, traveler support and back-office operations for tour operators, activity providers and visitor attractions.
            </p>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-paper/55">
              Our human-led teams work under your brand and within your existing reservation systems, helping you extend coverage and focus on delivering exceptional experiences.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <TravelDiscoveryCta
                service="tours-activities"
                label="Get an Outsourcing Quote"
                className="inline-flex h-11 items-center justify-center rounded-md bg-gold-dark px-6 text-sm font-medium text-paper transition-opacity hover:opacity-90"
                ctaLocation="hero-primary"
              />
              <TravelDiscoveryCta
                service="tours-activities"
                label="Book a Discovery Call"
                className="inline-flex h-11 items-center justify-center rounded-md border border-paper/20 px-6 text-sm font-medium text-paper/80 transition-opacity hover:opacity-90"
                ctaLocation="hero-secondary"
              />
            </div>
            <div className="mt-6 flex flex-wrap gap-4">
              {["24/7 Coverage", "Your Brand & Systems", "Seasonal & Year-Round Support"].map((item) => (
                <span key={item} className="flex items-center gap-1.5 text-xs text-paper/50">
                  <span className="h-1 w-1 rounded-full bg-gold-dark" />
                  {item}
                </span>
              ))}
            </div>
          </div>
          <div className="relative hidden lg:block">
            <Image
              src="/images/travel/tours-hero.jpg"
              alt="Tour guide leading a group through a historic Mediterranean village"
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
              <p className="text-xs text-ink-soft">Booking and traveler support</p>
            </div>
            <div className="flex flex-col items-center gap-1 px-6 text-center">
              <p className="text-lg font-semibold text-ink">Human-led</p>
              <p className="text-xs text-ink-soft">Trained tour operations teams</p>
            </div>
            <div className="flex flex-col items-center gap-1 px-6 text-center">
              <p className="text-lg font-semibold text-ink">Flexible</p>
              <p className="text-xs text-ink-soft">Seasonal and year-round coverage</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3 — Introduction */}
      <section id="tour-operator-outsourcing" className="py-16 md:py-22">
        <div className="container">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div className="overflow-hidden rounded-xl">
              <Image
                src="/images/travel/travel-agent-headset.jpg"
                alt="Travel agent with headset managing tour bookings at her desk"
                width={700}
                height={420}
                className="h-[420px] w-full object-cover rounded-xl"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">You Deliver the Experience. We Support the Operations.</p>
              <h2 className="text-3xl font-medium leading-tight text-ink md:text-4xl">
                Outsourced Operations for Tour &amp; Activity Providers
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-soft">
                Tour operators and activity providers manage more than delivering memorable experiences. Booking inquiries, availability checks, guest questions, departure schedules and reservation changes create continuous operational demands that can distract your team from serving customers.
              </p>
              <p className="mt-3 text-base leading-relaxed text-ink-soft">
                Guest Squad provides outsourced tour operations teams that work as an extension of your business. We support reservations, booking sales, customer communications and back-office workflows within your existing systems and approved operating procedures.
              </p>
              <p className="mt-3 text-base leading-relaxed text-ink-soft">
                Whether you need additional coverage during peak seasons, after-hours customer support or a fully managed reservations desk, our flexible outsourcing models help extend your operational capacity without requiring you to build another internal team.
              </p>
              <ul className="mt-6 flex flex-col gap-3">
                {[
                  "Capture booking inquiries outside regular operating hours.",
                  "Give guides and operations teams more time to focus on experience delivery.",
                  "Keep customers informed before their scheduled departure.",
                  "Support private and group booking opportunities.",
                  "Manage reservation changes and disruption-related communications.",
                  "Extend operational capacity during peak booking seasons.",
                  "Reduce repetitive reservation and administrative workloads.",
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
      <section id="tour-outsourcing-services" className="py-16 md:py-22 bg-surface">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">What We Handle</p>
            <h2 className="text-3xl font-medium leading-tight text-ink md:text-4xl">
              Tour Reservations, Booking Sales &amp; Customer Support Services
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Our outsourced tour operations teams support the customer journey from the first booking inquiry to departure-day communication and post-tour administration, helping tour businesses manage reservations and maintain consistent customer service.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                img: "/images/travel/tours-booking-system.jpg",
                alt: "Tour operator managing bookings on dual screens",
                title: "Tour Reservations & Booking Management",
                body: "Check tour availability, departure schedules, participant capacity and approved pricing. Process reservations, booking confirmations, amendments and cancellations within your existing reservation systems and authorized procedures.",
              },
              {
                img: "/images/travel/travel-agent-phone-map.jpg",
                alt: "Travel agent on phone with map",
                title: "24/7 Tour Operator Call Center & Customer Support",
                body: "Provide white-label telephone, email, live chat and WhatsApp support for tour inquiries, reservation assistance, customer questions and agreed escalation workflows under your business's brand.",
              },
              {
                img: "/images/travel/travel-agency-consultation.jpg",
                alt: "Travel agent consulting with clients",
                title: "Tour Booking Sales & Group Inquiries",
                body: "Qualify prospective customers, prepare approved quotations, handle private and group tour inquiries, follow up on booking opportunities and support permitted upgrades and add-on sales.",
              },
              {
                img: "/images/travel/tours-ground-transport.jpg",
                alt: "Tour guide with group by van showing tablet",
                title: "Pre-Tour & Departure-Day Guest Communication",
                body: "Provide booking reminders, meeting-point instructions, pickup information, arrival guidance, voucher information and answers to common participant questions before scheduled experiences.",
              },
              {
                img: "/images/travel/travel-agent-world-map.jpg",
                alt: "Travel agent at desk with world map",
                title: "Tour Cancellations, Rescheduling & Disruption Support",
                body: "Communicate operator-approved weather cancellations, manage permitted reservation amendments, administer refund requests and escalate incidents requiring operational or managerial authorization.",
              },
              {
                img: "/images/travel/travel-agency-team.jpg",
                alt: "Travel agency team working at operations desk",
                title: "Tour Operator Back-Office & OTA Administration",
                body: "Maintain reservation records, update participant information, coordinate supplier confirmations, manage authorized marketplace inquiries and assist with post-tour feedback and administrative workflows.",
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
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Flexible Support for Tour &amp; Activity Providers</p>
            <h2 className="mt-3 text-3xl font-bold leading-tight text-paper md:text-4xl">
              Need More Booking Coverage Without Expanding Your Team?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-paper/70">
              Tell us about your tour volumes, booking channels, peak seasons and operating hours. We&rsquo;ll recommend an outsourcing model tailored to your business.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <TravelDiscoveryCta
                service="tours-activities"
                label="Get My Outsourcing Quote"
                className="inline-flex h-11 items-center justify-center rounded-md bg-gold-dark px-6 text-sm font-medium text-paper transition-opacity hover:opacity-90"
                ctaLocation="mid-page-primary"
              />
              <TravelDiscoveryCta
                service="tours-activities"
                label="Discuss Your Requirements"
                className="inline-flex h-11 items-center justify-center rounded-md border border-paper/20 px-6 text-sm font-medium text-paper/80 transition-opacity hover:opacity-90"
                ctaLocation="mid-page-secondary"
              />
            </div>
            <p className="mt-5 text-xs text-paper/40">
              Reservations · OTA support · Seasonal staffing · 24/7 coverage
            </p>
          </div>
        </div>
      </section>

      {/* Section 6 — Businesses supported */}
      <section id="tour-activity-businesses" className="py-16 md:py-22">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Built for the Experience Economy</p>
            <h2 className="text-3xl font-medium leading-tight text-ink md:text-4xl">Tour &amp; Activity Businesses We Support</h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Our outsourcing services are designed around the reservation, customer communication and operational requirements of tour operators, activity providers, visitor attractions and experience businesses.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { img: "/images/travel/tours-city-guide-italy.jpg", alt: "Tour guide leading guests through Italian village", title: "Day Tour & Sightseeing Operators", body: "Support availability inquiries, day tour reservations, scheduled departures, meeting-point instructions and visitor communications." },
              { img: "/images/travel/travel-agency-team.jpg", alt: "Group tour operations team coordinating multi-day itineraries", title: "Multi-Day & Group Tour Companies", body: "Assist with group inquiries, reservation administration, itinerary communications, participant records and approved supplier coordination." },
              { img: "/images/travel/activities-rafting.jpg", alt: "Group white water rafting on mountain river", title: "Adventure & Outdoor Activity Providers", body: "Support participant inquiries, availability and capacity checks, pre-activity instructions and operator-approved disruption communications." },
              { img: "/images/travel/activities-aquarium.jpg", alt: "Visitors at large aquarium exhibit", title: "Attractions & Visitor Experiences", body: "Handle visitor inquiries, admission ticket assistance, timed-entry reservation support and customer communication for ticketed attractions." },
              { img: "/images/travel/tours-street-guide.jpg", alt: "Food tour guide with group at local street food market", title: "Food, Walking & Cultural Tours", body: "Manage small-group bookings, customer questions, meeting-point guidance, booking amendments and pre-tour communications." },
              { img: "/images/travel/tours-ground-transport.jpg", alt: "Private tour guide with group reviewing itinerary", title: "Private Tours & Experience Companies", body: "Support customized quotations, private booking inquiries, itinerary administration and approved coordination workflows." },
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

      {/* Section 7 — Departure-day & after-hours scenarios */}
      <section id="departure-day-support" className="py-16 md:py-22 bg-surface">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">When Your Guests Need You Most</p>
            <h2 className="text-3xl font-medium leading-tight text-ink md:text-4xl">24/7 &amp; Departure-Day Tour Operator Support</h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Tour operations continue beyond regular office hours. Last-minute bookings, meeting-point questions, schedule changes and weather-related disruptions can occur when your guides and operations teams are busy delivering experiences. Guest Squad helps manage customer communications and approved reservation workflows during agreed coverage hours, keeping your operational team informed when an issue requires escalation.
            </p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Guests Unable to Find Meeting Points",
                body: "Provide approved meeting-point directions, arrival instructions and relevant contact information while coordinating escalation when required.",
              },
              {
                title: "Last-Minute Booking Inquiries",
                body: "Check approved availability, departure capacity and booking conditions before processing permitted reservations.",
              },
              {
                title: "Weather-Related Tour Cancellations",
                body: "Communicate operator-approved cancellation decisions, available alternatives, rescheduling options and applicable refund procedures.",
              },
              {
                title: "Late-Arriving Guests",
                body: "Communicate agreed late-arrival procedures, notify the relevant operations team and assist customers with approved alternatives.",
              },
              {
                title: "Booking Amendments & Rescheduling",
                body: "Process permitted date changes, participant updates and reservation amendments according to the operator's booking policies.",
              },
              {
                title: "Seasonal Booking Surges",
                body: "Extend customer communication and reservation support during holidays, peak travel seasons and periods of increased demand.",
              },
              {
                title: "Pickup & Departure Changes",
                body: "Communicate approved changes to pickup points, departure schedules and arrival instructions.",
              },
              {
                title: "No-Shows & Operational Exceptions",
                body: "Record booking exceptions, communicate applicable policies and escalate issues requiring operator review or authorization.",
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
          <p className="mt-6 text-xs text-ink-muted max-w-3xl mx-auto text-center">
            Safety decisions, emergency response, tour cancellation authority and on-site operational responsibilities remain with appropriately authorized personnel.
          </p>
        </div>
      </section>

      {/* Section 8 — OTA & marketplace support */}
      <section id="ota-marketplace-support" className="py-16 md:py-22">
        <div className="container">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Support Across Your Booking Channels</p>
            <h2 className="text-3xl font-medium leading-tight text-ink md:text-4xl">OTA Booking &amp; Experience Marketplace Support</h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Tour operators and activity providers receive reservations through direct websites, online experience marketplaces and connected reservation systems. Guest Squad can support approved booking administration and customer communication workflows across your existing distribution channels, helping your business maintain consistent traveler support and reservation records.
            </p>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-4">
            {[
              { name: "Viator", body: "Authorized reservation inquiries, traveler messages and approved booking administration." },
              { name: "GetYourGuide", body: "Traveler communications, booking assistance and permitted reservation changes." },
              { name: "Klook", body: "Approved customer inquiries, voucher information and booking-related administration." },
              { name: "Airbnb Experiences", body: "Authorized guest communication and experience-related booking inquiries." },
            ].map((p) => (
              <div key={p.name} className="rounded-xl border border-line bg-surface p-5">
                <p className="text-sm font-semibold text-ink">{p.name}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">{p.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "OTA Inbox Management",
                body: "Respond to authorized customer inquiries, experience questions and booking-related messages through approved marketplace communication channels.",
              },
              {
                title: "Booking & Availability Administration",
                body: "Verify reservation details, check availability in approved systems and assist with booking record updates and discrepancies.",
              },
              {
                title: "Voucher & Participant Assistance",
                body: "Provide approved voucher redemption information, meeting-point instructions, participant requirements and other pre-experience assistance.",
              },
              {
                title: "Amendments, Cancellations & Refund Requests",
                body: "Assist with permitted booking changes, cancellation requests and refund administration according to the operator's policies and marketplace requirements.",
              },
              {
                title: "Distribution Exception Escalation",
                body: "Identify reservation discrepancies, conflicting availability information and unresolved booking requests, escalating them to authorized personnel.",
              },
              {
                title: "Post-Experience Communication",
                body: "Assist with approved customer follow-ups, feedback administration and platform-compliant review communications.",
              },
            ].map((card) => (
              <div key={card.title} className="rounded-xl border border-line bg-surface p-6">
                <h3 className="text-sm font-semibold text-ink">{card.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{card.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-xs text-ink-muted max-w-3xl">
            Marketplace support depends on approved account access, platform permissions, operational procedures and agent training. Guest Squad does not claim official marketplace partnerships or direct API integrations.
          </p>
        </div>
      </section>

      {/* Section 9 — Technology */}
      <section id="tour-booking-systems" className="border-y border-line bg-ink">
        <div className="container grid gap-0 lg:grid-cols-[1fr_1fr]">
          <div className="flex flex-col justify-center py-14 pr-10">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Your Systems. Your Brand. Our People.</p>
            <h2 className="text-3xl font-medium leading-tight text-paper">Tour Booking &amp; Reservation Systems</h2>
            <p className="mt-4 text-sm leading-relaxed text-paper/65">
              Guest Squad works within your existing tour reservation platforms, booking channels and communication tools, allowing you to retain your current technology and approved operational workflows.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-paper/65">
              Our teams are onboarded according to your booking processes, system permissions and product-specific requirements.
            </p>
            <p className="mt-6 text-xs text-paper/35">
              Supported systems and workflows depend on authorized access, agent experience, training and onboarding assessment.
            </p>
          </div>
          <div className="border-l border-line/30 py-14 pl-10">
            <div className="flex flex-col gap-6">
              <div>
                <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-paper/50">Tour Reservation &amp; Booking Platforms</h3>
                <div className="grid grid-cols-3 gap-3">
                  {["FareHarbor", "Bókun", "Rezdy", "Checkfront", "Peek Pro", "TrekkSoft"].map((p) => (
                    <div key={p} className="flex h-12 items-center justify-center rounded-lg border border-line/30 bg-paper/5 px-3 text-sm font-medium text-paper/80 text-center leading-tight">
                      {p}
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-xs text-paper/40">Support approved availability checks, booking administration, reservation confirmations, participant records and permitted amendments within your existing reservation systems.</p>
              </div>
              <div>
                <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-paper/50">OTA &amp; Distribution Channels</h3>
                <div className="grid grid-cols-3 gap-3">
                  {["Viator", "GetYourGuide", "Klook", "Airbnb Experiences", "Direct Bookings", "Other Channels"].map((p) => (
                    <div key={p} className="flex h-12 items-center justify-center rounded-lg border border-line/30 bg-paper/5 px-3 text-sm font-medium text-paper/80 text-center leading-tight">
                      {p}
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-xs text-paper/40">Assist with authorized traveler communications, booking administration and reservation exception escalation across approved distribution channels.</p>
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
                <p className="mt-3 text-xs text-paper/40">Handle incoming inquiries, quotation follow-ups, booking assistance and traveler communications while maintaining agreed operational records.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 10 — Delivery models */}
      <section id="tour-outsourcing-plans" className="py-16 md:py-22 bg-surface">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Flexible Tour Outsourcing</p>
            <h2 className="text-3xl font-medium leading-tight text-ink md:text-4xl">Flexible Tour Operator Outsourcing Plans</h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Choose a managed tour operations desk or dedicated remote personnel according to your booking volumes, seasonal requirements, departure schedules and customer support needs.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            <div className="rounded-xl border border-line bg-paper p-7 flex flex-col">
              <h3 className="text-base font-semibold text-gold-dark">Fully Managed Tour Operations</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                An outsourced reservations and customer operations desk managed by Guest Squad, with staffing, supervision, quality assurance and coverage aligned to your business requirements.
              </p>
              <ul className="mt-4 flex flex-col gap-2 flex-1">
                {[
                  "Shared or dedicated operations agents",
                  "Reservation and booking support",
                  "Customer communication",
                  "Approved OTA workflows",
                  "Documented operating procedures",
                  "Operational supervision",
                  "Quality assurance and reporting",
                  "Escalation management",
                ].map((b) => (
                  <li key={b} className="text-sm text-ink-soft before:mr-2 before:text-gold-dark before:content-['✓']">{b}</li>
                ))}
              </ul>
              <div className="mt-6">
                <TravelDiscoveryCta
                  service="tours-activities"
                  label="Request Managed Operations"
                  className="inline-flex h-10 items-center justify-center rounded-md border border-gold-dark px-5 text-sm font-medium text-gold-dark transition-colors hover:bg-gold-dark hover:text-paper"
                  ctaLocation="managed-operations-cta"
                />
              </div>
            </div>
            <div className="rounded-xl border border-line bg-paper p-7 flex flex-col">
              <h3 className="text-base font-semibold text-gold-dark">Dedicated Remote Tour Operations Staffing</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                Remote tour operations professionals recruited and onboarded according to your business&rsquo;s operational requirements.
              </p>
              <ul className="mt-4 flex flex-col gap-2 flex-1">
                {[
                  "Tour reservation agents",
                  "Tour operator assistants",
                  "Remote tour coordinators",
                  "Customer support agents",
                  "Booking sales assistants",
                  "OTA support personnel",
                  "Back-office coordinators",
                ].map((b) => (
                  <li key={b} className="text-sm text-ink-soft before:mr-2 before:text-gold-dark before:content-['✓']">{b}</li>
                ))}
              </ul>
              <div className="mt-6">
                <TravelDiscoveryCta
                  service="tours-activities"
                  label="Request Dedicated Staffing"
                  className="inline-flex h-10 items-center justify-center rounded-md border border-gold-dark px-5 text-sm font-medium text-gold-dark transition-colors hover:bg-gold-dark hover:text-paper"
                  ctaLocation="dedicated-staffing-cta"
                />
              </div>
            </div>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-4">
            {[
              { name: "After-Hours Coverage", body: "Extend reservation and customer support into evenings, overnight hours, weekends and holidays." },
              { name: "Overflow Support", body: "Add operational capacity during periods of increased inquiry and reservation volumes." },
              { name: "Seasonal Staffing", body: "Configure temporary or recurring coverage around peak travel seasons, scheduled departures and anticipated booking demand." },
              { name: "Full 24/7 Operations", body: "Maintain agreed reservation, customer communication and administrative coverage across different time zones." },
            ].map((opt) => (
              <div key={opt.name} className="rounded-xl border border-line bg-paper p-5 text-center">
                <h3 className="text-sm font-semibold text-gold-dark">{opt.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{opt.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm leading-relaxed text-ink-muted max-w-3xl">
            Pricing is tailored to your operating hours, booking volumes, communication channels, seasonal requirements, workflow complexity and preferred staffing model. Shared coverage, dedicated staffing and fully managed operations can be configured according to your business requirements.
          </p>
        </div>
      </section>

      {/* Section 11 — Operational accountability */}
      <section id="operational-accountability" className="py-16 md:py-22">
        <div className="container">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">More Than Remote Staffing</p>
            <h2 className="text-3xl font-medium leading-tight text-ink md:text-4xl">Managed Tour Operations With Accountability</h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Our managed operations model is designed around documented tour information, approved booking procedures and operational visibility, helping tour and activity providers maintain control while outsourcing selected functions.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-line bg-surface p-6">
              <FileText className="h-6 w-6 text-gold-dark mb-3" aria-hidden="true" />
              <h3 className="text-sm font-semibold text-ink">Tour Operations Knowledge Base</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">Document tour descriptions, schedules, meeting points, pickup arrangements, inclusions, participant requirements, booking conditions and frequently asked customer questions during onboarding.</p>
            </div>
            <div className="rounded-xl border border-line bg-surface p-6">
              <Shield className="h-6 w-6 text-gold-dark mb-3" aria-hidden="true" />
              <h3 className="text-sm font-semibold text-ink">Documented Operating Procedures</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">Define approved availability checks, reservation procedures, booking amendments, cancellation policies, refund responsibilities and escalation boundaries.</p>
            </div>
            <div className="rounded-xl border border-line bg-surface p-6">
              <Users className="h-6 w-6 text-gold-dark mb-3" aria-hidden="true" />
              <h3 className="text-sm font-semibold text-ink">Operational Supervision &amp; Shift Handovers</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">Configure agreed coverage arrangements, operational oversight, pending-request handovers and escalation coordination to support consistent service delivery.</p>
            </div>
            <div className="rounded-xl border border-line bg-surface p-6">
              <BarChart2 className="h-6 w-6 text-gold-dark mb-3" aria-hidden="true" />
              <h3 className="text-sm font-semibold text-ink">Quality Assurance &amp; Operational Reporting</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">Use agreed quality checks and reporting to provide visibility into customer communications, booking activity, pending inquiries, reservation accuracy and operational exceptions.</p>
            </div>
          </div>
          <p className="mt-6 text-sm leading-relaxed text-ink-muted max-w-3xl">
            Reporting can be configured around agreed metrics, including incoming inquiries, answered calls, booking requests, completed reservations, pending quotations, unresolved traveler inquiries, booking accuracy and escalated operational exceptions.
          </p>
        </div>
      </section>

      {/* Section 12 — Pilot */}
      <section id="tour-operations-pilot" className="py-16 md:py-22 bg-surface">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Getting Started</p>
            <h2 className="text-3xl font-medium leading-tight text-ink md:text-4xl">Start With a Two-Week Tour Operations Pilot</h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Evaluate outsourced tour reservations, customer communication or booking administration through a structured pilot with agreed coverage, documented operating procedures and performance evaluation criteria.
            </p>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { n: "01", title: "Understand Your Tours & Activities", body: "Review your experiences, departure schedules, booking volumes, peak seasons, customer communication channels and operational requirements." },
              { n: "02", title: "Configure Your Knowledge Base & Workflows", body: "Document tour products, availability rules, meeting points, booking conditions, cancellation policies, system permissions and escalation procedures." },
              { n: "03", title: "Train & Validate Your Operations Team", body: "Prepare agents on your brand, tour products, reservation platforms and customer communication standards. Validate their understanding before live operations begin." },
              { n: "04", title: "Launch & Evaluate Your Two-Week Pilot", body: "Evaluate agreed service coverage, customer communication quality, reservation accuracy and operational workflows before expanding the engagement." },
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
              service="tours-activities"
              label="Discuss Your Two-Week Pilot"
              className="inline-flex h-11 items-center justify-center rounded-md bg-gold-dark px-6 text-sm font-medium text-paper transition-opacity hover:opacity-90"
              ctaLocation="pilot-cta"
            />
            <p className="mt-3 text-xs text-ink-muted">Pilot scope, staffing arrangements, commercial terms and evaluation criteria are agreed before launch.</p>
          </div>
        </div>
      </section>

      {/* Section 13 — FAQs */}
      <section id="tour-operator-faqs" className="py-16 md:py-22">
        <div className="container">
          <div className="grid gap-10 lg:grid-cols-[1fr_320px] lg:items-start">
            <div className="rounded-xl border border-line bg-paper p-7">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Frequently Asked Questions</p>
              <h2 className="text-2xl font-medium text-ink">Tour Operator Outsourcing FAQs</h2>
              <div className="mt-6">
                <FaqAccordion items={FAQS} defaultOpenCount={1} />
              </div>
            </div>
            <div className="rounded-xl border border-line/20 bg-ink p-7 h-fit lg:sticky lg:top-8">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-gold-dark mb-2">Next Step</p>
              <h3 className="text-xl font-medium text-paper mb-3">Let&rsquo;s Build Your Tour Operations Team</h3>
              <p className="text-sm leading-relaxed text-paper/70 mb-5">
                Discuss your booking volumes, departure schedules, seasonal requirements and outsourcing needs with our team.
              </p>
              <TravelDiscoveryCta
                service="tours-activities"
                label="Request an Outsourcing Quote"
                className="flex w-full items-center justify-center rounded-md bg-gold-dark px-5 py-2.5 text-sm font-medium text-paper transition-opacity hover:opacity-90"
                ctaLocation="faq-sidebar-primary"
              />
              <div className="mt-3">
                <TravelDiscoveryCta
                  service="tours-activities"
                  label="Book a Discovery Call"
                  className="flex w-full items-center justify-center rounded-md border border-paper/20 px-5 py-2.5 text-sm font-medium text-paper/80 transition-opacity hover:opacity-90"
                  ctaLocation="faq-sidebar-secondary"
                />
              </div>
              <div className="mt-6 border-t border-line/20 pt-5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-paper/40 mb-3">Related Services</p>
                <div className="flex flex-col gap-2">
                  <a href="/travel/services/marine-cruise" className="flex items-center gap-1.5 text-sm text-gold-dark underline underline-offset-2 hover:opacity-80">Marine &amp; Cruise</a>
                  <a href="/travel/services/ground-transportation" className="flex items-center gap-1.5 text-sm text-gold-dark underline underline-offset-2 hover:opacity-80">Ground Transportation</a>
                  <a href="/travel/services/travel-agencies" className="flex items-center gap-1.5 text-sm text-gold-dark underline underline-offset-2 hover:opacity-80">Travel Agencies &amp; Air Ticketing</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 14 — Final CTA */}
      <section id="contact-tour-team" className="bg-ink py-16 md:py-20">
        <div className="container text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Your Experiences. Our Operational Support.</p>
          <h2 className="text-3xl font-medium leading-tight text-paper md:text-4xl">
            Build Your Outsourced Tour Reservations Desk
          </h2>
          <p className="mt-3 max-w-2xl mx-auto text-base leading-relaxed text-paper/65">
            Whether you need after-hours reservations, seasonal booking support, dedicated tour operations staff or a fully managed customer support desk, Guest Squad can help configure an outsourcing solution around your business requirements.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <TravelDiscoveryCta
              service="tours-activities"
              label="Get Your Customized Quote"
              className="inline-flex h-11 items-center justify-center rounded-md bg-gold-dark px-6 text-sm font-medium text-paper transition-opacity hover:opacity-90"
              ctaLocation="final-cta-primary"
            />
            <TravelDiscoveryCta
              service="tours-activities"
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
