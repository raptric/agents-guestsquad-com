import type { Metadata } from "next";
import Image from "next/image";
import { buildMetadata, breadcrumbSchema, compactOrganizationSchema, faqSchema } from "@/lib/seo";
import { TravelDiscoveryCta } from "@/components/site/travel-discovery-cta";
import { JsonLd } from "@/components/site/json-ld";
import { Section, SectionHeading } from "@/components/site/section";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { ServicePageViewTracker } from "@/components/site/service-page-view-tracker";
import { SITE } from "@/lib/site-data";
import { FileText, Users, Shield, Lock } from "lucide-react";

const PATH = "/travel/services/ground-transportation";

export const metadata: Metadata = buildMetadata({
  title: "24/7 Limo Dispatch & Reservations Outsourcing | Guest Squad",
  description:
    "Outsource limo dispatch, reservations and passenger support. Flexible 24/7 managed operations and remote staffing for chauffeur and transportation companies.",
  path: PATH,
  ogImage: `${SITE.url}/images/travel/gt-hero.jpg`,
  ogImageAlt: "Guest Squad outsourced limo dispatch, reservations and passenger support for ground transportation businesses.",
});

const FAQS = [
  {
    q: "What is outsourced limo dispatch?",
    a: "Outsourced limo dispatch allows limousine and chauffeur companies to delegate agreed reservation, driver coordination and passenger communication tasks to a remote operations team working within their existing systems and procedures.",
  },
  {
    q: "What types of transportation companies do you support?",
    a: "Guest Squad supports limousine companies, chauffeur services, black car operators, airport transfer businesses, shuttle providers, taxi and private hire businesses, corporate transportation companies and group transportation operators.",
  },
  {
    q: "Is Guest Squad a limousine company or an outsourcing provider?",
    a: "Guest Squad is a B2B operations outsourcing provider. We support transportation businesses with dispatch, reservations and passenger communications rather than providing rides directly to passengers.",
  },
  {
    q: "Can you handle limousine reservations and quote requests?",
    a: "Yes. Our agents can check availability, prepare approved quotations, process reservations and follow up with prospective customers according to your pricing and booking procedures.",
  },
  {
    q: "Can you answer calls using our company name?",
    a: "Yes. Branded call handling can be configured using your approved scripts, reservation procedures and communication standards.",
  },
  {
    q: "Can you work directly within our dispatch software?",
    a: "Yes. Subject to system access, platform assessment and onboarding, our teams can work within your existing reservation and dispatch systems without requiring you to replace your technology.",
  },
  {
    q: "Do you offer overnight and weekend dispatch support?",
    a: "Yes. After-hours, overnight, weekend, holiday, overflow and full 24/7 coverage can be arranged according to your requirements.",
  },
  {
    q: "Can you monitor flights and coordinate airport pickups?",
    a: "Yes. Our teams can monitor flight status, communicate schedule changes and coordinate approved pickup arrangements according to your operating procedures.",
  },
  {
    q: "How do you handle driver delays and passenger complaints?",
    a: "Our teams follow documented escalation procedures, communicate with passengers and drivers, and refer decisions outside their authority to your designated contacts.",
  },
  {
    q: "Can you support corporate and affiliate bookings?",
    a: "Yes. We can assist with corporate reservations, recurring transportation requests and affiliate coordination according to approved rates, workflows and service standards.",
  },
  {
    q: "Can we hire a dedicated remote limo dispatcher?",
    a: "Yes. Dedicated remote dispatch coordinators, reservation agents and passenger support professionals can be arranged based on your operating hours and workflow requirements.",
  },
  {
    q: "How much does limo dispatch outsourcing cost?",
    a: "Pricing depends on coverage hours, reservation volumes, operational responsibilities, workflow complexity and whether you require shared or dedicated staffing. Guest Squad prepares a customized proposal based on your requirements.",
  },
  {
    q: "How is outsourced dispatch performance monitored?",
    a: "Reporting and quality assurance arrangements are agreed during onboarding and can include communication activity, booking accuracy, reservation volumes, dispatch exceptions and escalated incidents.",
  },
  {
    q: "Can we start with a pilot?",
    a: "Yes. A two-week pilot can be arranged with agreed workflows, coverage hours, pricing and evaluation criteria before proceeding with a longer-term engagement.",
  },
];

export default function GroundTransportationPage() {
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE.url}${PATH}#service`,
    name: "Limo Dispatch and Ground Transportation Outsourcing",
    serviceType: "Outsourced Dispatch, Reservations and Passenger Support",
    category: "Ground Transportation Operations Outsourcing",
    description:
      "Outsourced limo dispatch, reservation management and passenger support for limousine, chauffeur and ground transportation businesses.",
    url: `${SITE.url}${PATH}`,
    provider: { "@id": `${SITE.url}/#organization` },
    brand: { "@id": `${SITE.url}/#organization` },
    audience: [
      { "@type": "BusinessAudience", audienceType: "Limousine companies" },
      { "@type": "BusinessAudience", audienceType: "Chauffeur services" },
      { "@type": "BusinessAudience", audienceType: "Airport transfer operators" },
      { "@type": "BusinessAudience", audienceType: "Ground transportation companies" },
    ],
    availableChannel: {
      "@type": "ServiceChannel",
      name: "Get a Coverage Quote",
      serviceUrl: `${SITE.url}/travel/contact`,
    },
    mainEntityOfPage: { "@id": `${SITE.url}${PATH}#webpage` },
  };

  const webPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE.url}${PATH}#webpage`,
    url: `${SITE.url}${PATH}`,
    name: "24/7 Limo Dispatch & Reservations Outsourcing | Guest Squad",
    description:
      "Outsource limo dispatch, reservations and passenger support. Flexible 24/7 managed operations and remote staffing for chauffeur and transportation companies.",
    isPartOf: { "@id": `${SITE.url}/#website` },
    about: { "@id": `${SITE.url}${PATH}#service` },
    dateModified: "2026-12-15",
  };

  return (
    <>
      <ServicePageViewTracker serviceName="travel-ground-transportation" />
      <JsonLd
        data={[
          compactOrganizationSchema(),
          serviceJsonLd,
          webPageJsonLd,
          breadcrumbSchema([
            { name: "Home", path: "/", noLink: true },
            { name: "Travel", path: "/travel" },
            { name: "Ground Transportation", path: PATH },
          ]),
          faqSchema(FAQS),
        ]}
      />

      <Breadcrumbs items={[{ name: "Home", path: "/", noLink: true }, { name: "Travel", path: "/travel" }, { name: "Ground Transportation", path: PATH }]} />

      {/* ── HERO ── */}
      <section id="hero" className="border-b border-line bg-ink">
        <div className="grid lg:grid-cols-2 lg:min-h-[520px]">
          <div className="flex flex-col justify-center px-6 py-20 md:px-12 md:py-24 lg:px-16">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              Ground Transportation Operations
            </p>
            <h1 className="text-4xl font-bold leading-tight text-paper md:text-5xl lg:text-6xl">
              24/7 Limo Dispatch &amp; Reservations Outsourcing
            </h1>
            <p className="mt-4 text-xl font-medium text-gold-dark/80 md:text-2xl">
              More bookings. Reliable dispatch. Less operational workload.
            </p>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-paper/70">
              Guest Squad provides outsourced reservations, chauffeur dispatch and passenger support for limousine, black car, airport transfer and ground transportation companies. Our human-led teams work within your existing systems and approved operating procedures.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <TravelDiscoveryCta
                service="ground-transportation"
                label="Get a Coverage Quote"
                className="inline-flex h-11 items-center justify-center rounded-md bg-gold-dark px-6 text-sm font-medium text-paper transition-opacity hover:opacity-90"
                ctaLocation="hero-primary"
              />
              <TravelDiscoveryCta
                service="ground-transportation"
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
              src="/images/travel/gt-hero.jpg"
              alt="Premium chauffeur service with executive vehicle"
              fill
              className="object-cover"
              sizes="50vw"
              priority
            />
          </div>
        </div>
      </section>

      {/* ── TRUST STRIP ── */}
      <section className="border-b border-line bg-surface">
        <div className="container">
          <div className="grid grid-cols-3 divide-x divide-line py-6">
            <div className="flex flex-col items-center gap-1 px-6 text-center">
              <p className="text-lg font-semibold text-ink">24/7</p>
              <p className="text-xs text-ink-soft">Live operations support</p>
            </div>
            <div className="flex flex-col items-center gap-1 px-6 text-center">
              <p className="text-lg font-semibold text-ink">Human-led</p>
              <p className="text-xs text-ink-soft">Dispatch and reservation teams</p>
            </div>
            <div className="flex flex-col items-center gap-1 px-6 text-center">
              <p className="text-lg font-semibold text-ink">Flexible</p>
              <p className="text-xs text-ink-soft">After-hours to fully managed operations</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── INTRODUCTION ── */}
      <Section id="transportation-outsourcing">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="overflow-hidden rounded-xl">
            <Image
              src="/images/travel/gt-dispatch-agent.jpg"
              alt="Ground transportation dispatch coordinator managing operations"
              width={700}
              height={420}
              className="h-[420px] w-full object-cover rounded-xl"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Your Operations. Always Moving.</p>
            <h2 className="text-3xl font-medium leading-tight text-ink md:text-4xl">
              Outsourced Dispatch &amp; Reservations for Ground Transportation Companies
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Running a transportation business requires more than managing vehicles. Incoming reservation requests, chauffeur assignments, flight delays, passenger inquiries and last-minute schedule changes demand continuous operational attention.
            </p>
            <p className="mt-3 text-base leading-relaxed text-ink-soft">
              Guest Squad provides remote dispatch and reservation teams that work as an extension of your business. From answering incoming booking calls to coordinating drivers and updating passengers, our teams follow your approved pricing, service standards and operating procedures.
            </p>
            <p className="mt-3 text-base leading-relaxed text-ink-soft">
              Whether you need overnight dispatch coverage, additional capacity during peak hours or a fully managed operations desk, we help you maintain reliable customer and operational support without expanding your internal team.
            </p>
            <ul className="mt-6 flex flex-col gap-3">
              {[
                "Capture reservation inquiries outside regular office hours.",
                "Reduce pressure on owners and in-house dispatchers.",
                "Keep drivers and passengers informed throughout each trip.",
                "Maintain consistent service during weekends, holidays and peak periods.",
                "Scale operational coverage according to business demand.",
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
      </Section>

      {/* ── CORE SERVICES ── */}
      <Section surface id="dispatch-services">
        <SectionHeading
          eyebrow="What We Handle"
          title="Limo Dispatch, Reservations & Passenger Support Services"
          description="Our outsourced transportation operations teams support the passenger journey from initial inquiry to trip completion, helping businesses manage reservations, coordinate chauffeurs and maintain responsive customer support."
          align="center"
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              img: "/images/travel/gt-reservations.jpg",
              alt: "Transportation reservation agent handling bookings",
              title: "Limo Reservations & Booking Management",
              body: "Handle incoming calls, emails and booking inquiries, check availability, prepare approved quotations, process reservations and follow up on outstanding requests. Help convert qualified inquiries into confirmed bookings.",
            },
            {
              img: "/images/travel/gt-dispatch-center.jpg",
              alt: "Transportation dispatch control center",
              title: "Live Limo Dispatch & Chauffeur Coordination",
              body: "Coordinate chauffeur assignments, trip confirmations, pickup schedules and driver communications within your existing dispatch system. Monitor trip updates and escalate operational exceptions under approved procedures.",
            },
            {
              img: "/images/travel/gt-passenger.jpg",
              alt: "Passenger in vehicle receiving trip assistance",
              title: "24/7 Limo Call Center & Answering Service",
              body: "Provide branded telephone answering and passenger assistance across approved communication channels. Handle reservation inquiries, journey updates, amendments and customer concerns during business hours or overnight.",
            },
            {
              img: "/images/travel/gt-airport-pickup.jpg",
              alt: "Chauffeur meeting passenger at airport",
              title: "Airport Transfer & Flight Monitoring Support",
              body: "Monitor flight status, coordinate pickup changes and communicate arrival updates to chauffeurs and passengers. Support airport and cruise port transportation workflows.",
            },
            {
              img: "/images/travel/gt-corporate-exec.jpg",
              alt: "Executive corporate transportation service",
              title: "Corporate & Affiliate Booking Management",
              body: "Support corporate accounts, recurring reservations, affiliate requests, partner communications and approved rate procedures. Maintain accurate booking records and communicate exceptions to your team.",
            },
            {
              img: "/images/travel/gt-group-fleet.jpg",
              alt: "Group transportation fleet of executive vans",
              title: "Group, Event & Charter Transportation Support",
              body: "Assist with group transportation inquiries, multi-vehicle reservations, itinerary changes and coordination for corporate events, conferences, weddings and private charters.",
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
      </Section>

      {/* ── MID-PAGE CTA ── */}
      <section id="coverage-quote" className="bg-ink py-14">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Flexible Coverage for Your Fleet</p>
            <h2 className="mt-3 text-3xl font-bold leading-tight text-paper md:text-4xl">
              Need More Dispatch Coverage Without Hiring Another Dispatcher?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-paper/70">
              Tell us about your fleet, reservation volume and operating hours. We&rsquo;ll recommend a coverage model tailored to your transportation business.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <TravelDiscoveryCta
                service="ground-transportation"
                label="Get My Coverage Quote"
                className="inline-flex h-11 items-center justify-center rounded-md bg-gold-dark px-6 text-sm font-medium text-paper transition-opacity hover:opacity-90"
                ctaLocation="mid-page-primary"
              />
              <TravelDiscoveryCta
                service="ground-transportation"
                label="Discuss Your Requirements"
                className="inline-flex h-11 items-center justify-center rounded-md border border-paper/20 px-6 text-sm font-medium text-paper/80 transition-opacity hover:opacity-90"
                ctaLocation="mid-page-secondary"
              />
            </div>
            <p className="mt-5 text-xs text-paper/40">After-hours · Overflow · Dedicated staffing · Fully managed operations</p>
          </div>
        </div>
      </section>

      {/* ── INDUSTRIES ── */}
      <Section id="industries-served">
        <SectionHeading
          eyebrow="Built for Your Transportation Business"
          title="Ground Transportation Businesses We Support"
          description="Our outsourced dispatch and reservation services are designed for the operational requirements of independent chauffeur businesses, growing transportation companies and multi-location fleet operators."
          align="center"
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              img: "/images/travel/gt-limo.jpg",
              alt: "Luxury limousine at airport",
              title: "Limousine, Black Car & Chauffeur Companies",
              body: "Premium reservation handling, executive passenger assistance, chauffeur assignments and trip coordination.",
            },
            {
              img: "/images/travel/gt-airport-transfer.jpg",
              alt: "Airport transfer vehicle with passengers",
              title: "Airport Transfer Operators",
              body: "Around-the-clock bookings, flight monitoring, passenger communication and airport pickup coordination.",
            },
            {
              img: "/images/travel/gt-shuttle.jpg",
              alt: "Hotel shuttle bus for passenger transport",
              title: "Shuttle & Minibus Operators",
              body: "Passenger inquiries, group reservations, scheduling updates and operational support.",
            },
            {
              img: "/images/travel/gt-corporate-fleet.jpg",
              alt: "Corporate transportation fleet of black sedans",
              title: "Corporate Transportation Providers",
              body: "Business account reservations, recurring travel requests, affiliate bookings and executive transportation coordination.",
            },
            {
              img: "/images/travel/gt-taxi-fleet.jpg",
              alt: "Taxi and private hire fleet at airport",
              title: "Taxi & Private Hire Operators",
              body: "Booking assistance, overflow call answering and approved dispatch coordination.",
            },
            {
              img: "/images/travel/gt-coach-event.jpg",
              alt: "Coach fleet for event transportation",
              title: "Coach & Event Transportation Companies",
              body: "Charter inquiries, group reservations, itinerary coordination and event transportation support.",
            },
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
      </Section>

      {/* ── AFTER-HOURS & SCENARIOS ── */}
      <Section surface id="after-hours-dispatch">
        <SectionHeading
          eyebrow="When Every Minute Matters"
          title="After-Hours & 24/7 Transportation Dispatch Support"
          description="Transportation operations extend beyond regular business hours. Guest Squad helps maintain reservation coverage, dispatch communication and passenger assistance when your internal teams need additional capacity."
          align="center"
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { title: "Missed Late-Night Booking Calls", body: "Handle reservation requests when your office is closed, helping capture last-minute trips and early-morning pickups." },
            { title: "Flight Delays & Arrival Changes", body: "Monitor flight updates and coordinate revised pickup information with drivers and passengers." },
            { title: "Peak-Hour Call Overflow", body: "Extend your reservation team's capacity when simultaneous inquiries exceed available staff." },
            { title: "Chauffeur Delays & No-Shows", body: "Communicate trip status and follow agreed escalation or reassignment procedures." },
            { title: "Weekend & Holiday Dispatch", body: "Maintain approved reservation and operational coverage outside regular working hours." },
            { title: "Last-Minute Booking Amendments", body: "Process permitted changes and keep customers, chauffeurs and internal teams informed." },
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
      </Section>

      {/* ── TECHNOLOGY ── */}
      <section id="dispatch-software" className="border-y border-line bg-ink">
        <div className="container grid gap-0 lg:grid-cols-[1fr_1fr]">
          <div className="flex flex-col justify-center py-14 pr-10">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Your Technology. Our People.</p>
            <h2 className="text-3xl font-medium leading-tight text-paper">Reservation &amp; Dispatch Software We Support</h2>
            <p className="mt-4 text-sm leading-relaxed text-paper/65">
              Guest Squad works within your existing reservation, dispatch and communication systems, eliminating the need to replace your current technology.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-paper/65">
              Depending on platform access and the agreed service scope, our teams can be onboarded to manage reservation records, chauffeur assignments, trip status updates, approved quotations, passenger communications and operational reporting.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-paper/65">
              Platform-specific workflows are assessed during onboarding, and system access is limited to the permissions necessary for the agreed service.
            </p>
            <p className="mt-6 text-xs text-paper/35">Platform availability and supported workflows are subject to system access, operational requirements and onboarding assessment.</p>
          </div>
          <div className="border-l border-line/30 py-14 pl-10">
            <div className="grid grid-cols-2 gap-3">
              {["Limo Anywhere", "Moovs", "Livery Coach", "GroundWidgets", "FASTTRAK", "Ground Alliance", "GNet", "FlightAware"].map((p) => (
                <div key={p} className="flex h-12 items-center justify-center rounded-lg border border-line/30 bg-paper/5 px-4 text-sm font-medium text-paper/80">
                  {p}
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-paper/35">Custom Reservation &amp; Dispatch Systems also supported.</p>
          </div>
        </div>
      </section>

      {/* ── DELIVERY MODELS ── */}
      <Section surface id="outsourcing-plans">
        <SectionHeading
          eyebrow="Designed Around Your Operations"
          title="Flexible Limo Dispatch Outsourcing Plans"
          description="Choose an outsourced operations model based on your fleet requirements, operating hours, reservation volume and internal staffing arrangements."
          align="center"
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {[
            {
              title: "Fully Managed Operations",
              body: "An outsourced transportation operations desk managed by Guest Squad, with staffing, supervision, quality assurance and service coverage aligned to your business requirements.",
              bullets: [
                "Shared or dedicated operations agents",
                "Operational supervision",
                "Documented booking and dispatch procedures",
                "Quality assurance and reporting",
                "Coverage and staffing management",
                "Agreed escalation procedures",
              ],
              cta: "Request Managed Coverage",
              ctaLocation: "managed-operations-cta",
            },
            {
              title: "Dedicated Remote Dispatcher & Reservation Staff",
              body: "Dedicated dispatch coordinators, reservation agents and passenger support professionals working as an extension of your internal team.",
              bullets: [
                "Dedicated remote personnel",
                "Customized recruitment and training",
                "Your existing systems and procedures",
                "Flexible shift arrangements",
                "Defined operational responsibilities",
                "Scalable staffing capacity",
              ],
              cta: "Request Dedicated Staffing",
              ctaLocation: "dedicated-staffing-cta",
            },
          ].map((model) => (
            <div key={model.title} className="rounded-xl border border-line bg-paper p-7 flex flex-col">
              <h3 className="text-base font-semibold text-gold-dark">{model.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{model.body}</p>
              <ul className="mt-4 flex flex-col gap-2 flex-1">
                {model.bullets.map((b) => (
                  <li key={b} className="text-sm text-ink-soft before:mr-2 before:text-gold-dark before:content-['✓']">{b}</li>
                ))}
              </ul>
              <div className="mt-6">
                <TravelDiscoveryCta
                  service="ground-transportation"
                  label={model.cta}
                  className="inline-flex h-10 items-center justify-center rounded-md border border-gold-dark px-5 text-sm font-medium text-gold-dark transition-colors hover:bg-gold-dark hover:text-paper"
                  ctaLocation={model.ctaLocation}
                />
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            { name: "After-Hours Coverage", body: "Evenings, overnight, weekends and holidays." },
            { name: "Overflow Support", body: "Additional operational capacity during peak demand and seasonal periods." },
            { name: "Full 24/7 Operations", body: "Continuous agreed reservation, dispatch and passenger support coverage." },
          ].map((opt) => (
            <div key={opt.name} className="rounded-xl border border-line bg-paper p-5 text-center">
              <p className="text-sm font-semibold text-gold-dark">{opt.name}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{opt.body}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm leading-relaxed text-ink-muted max-w-3xl">
          Pricing is tailored to your operating hours, fleet requirements, reservation volume, dispatch responsibilities and preferred staffing model. Shared coverage and dedicated staffing options are available, allowing businesses to select a service scope appropriate to their operations.
        </p>
      </Section>

      {/* ── OPERATIONAL ACCOUNTABILITY ── */}
      <Section id="operational-accountability">
        <SectionHeading
          eyebrow="More Than Remote Staffing"
          title="Managed Dispatch Operations With Accountability"
          description="Our managed operations model is designed around documented responsibilities, agreed procedures and operational visibility, helping transportation businesses maintain control while outsourcing selected functions."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              Icon: FileText,
              title: "Documented Operating Procedures",
              body: "Booking rules, approved pricing, dispatch workflows and escalation responsibilities are documented during onboarding.",
            },
            {
              Icon: Users,
              title: "Operational Supervision",
              body: "Defined service oversight, staffing arrangements and issue escalation support consistent delivery.",
            },
            {
              Icon: Shield,
              title: "Quality Assurance & Performance Reporting",
              body: "Agreed reporting provides visibility into communication volumes, reservation activity, operational exceptions and service quality.",
            },
            {
              Icon: Lock,
              title: "Controlled System Access",
              body: "System access and passenger information handling are aligned with approved permissions and operational responsibilities.",
            },
          ].map(({ Icon, title, body }) => (
            <div key={title} className="rounded-xl border border-line bg-surface p-6">
              <Icon className="h-6 w-6 text-gold-dark mb-3" aria-hidden="true" />
              <h3 className="text-sm font-semibold text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{body}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm leading-relaxed text-ink-muted max-w-3xl">
          Reporting can be configured around agreed service metrics, including answered calls, reservation activity, outstanding quotations, booking accuracy, dispatch exceptions and escalated incidents.
        </p>
      </Section>

      {/* ── PILOT & ONBOARDING ── */}
      <Section surface id="dispatch-pilot">
        <SectionHeading
          eyebrow="Getting Started"
          title="Start With a Two-Week Dispatch Outsourcing Pilot"
          description="Evaluate outsourced dispatch and reservation support through a structured pilot with agreed operating procedures, coverage requirements and performance evaluation criteria."
          align="center"
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { n: "01", title: "Understand Your Operations", body: "Review your fleet, service areas, reservation volumes, operating hours and operational challenges." },
            { n: "02", title: "Configure Your Workflows", body: "Document booking rules, pricing procedures, dispatch authority, system access and escalation protocols." },
            { n: "03", title: "Train Your Operations Team", body: "Prepare agents on your brand, software, service standards and representative transportation scenarios." },
            { n: "04", title: "Launch & Evaluate Your Two-Week Pilot", body: "Evaluate communication quality, workflow accuracy and agreed operational performance before expanding coverage." },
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
            service="ground-transportation"
            label="Discuss Your Two-Week Pilot"
            className="inline-flex h-11 items-center justify-center rounded-md bg-gold-dark px-6 text-sm font-medium text-paper transition-opacity hover:opacity-90"
            ctaLocation="pilot-cta"
          />
          <p className="mt-3 text-xs text-ink-muted">Pilot scope, coverage hours, pricing and evaluation criteria are agreed before launch.</p>
        </div>
      </Section>

      {/* ── FAQ ── */}
      <Section id="ground-transportation-faqs">
        <div className="grid gap-10 lg:grid-cols-[1fr_320px] lg:items-start">
          <div className="rounded-xl border border-line bg-paper p-7">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Frequently Asked Questions</p>
            <h2 className="text-2xl font-medium text-ink">Ground Transportation &amp; Limo Dispatch Outsourcing FAQs</h2>
            <div className="mt-6">
              <FaqAccordion items={FAQS} defaultOpenCount={1} />
            </div>
          </div>
          <div id="contact-dispatch-team" className="rounded-xl border border-line/20 bg-ink p-7 h-fit lg:sticky lg:top-8">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-gold-dark mb-2">Next Step</p>
            <h3 className="text-xl font-medium text-paper mb-3">Let&rsquo;s Build Your Dispatch Coverage Plan</h3>
            <p className="text-sm leading-relaxed text-paper/70 mb-5">
              Discuss your fleet, operating hours and reservation requirements with our team.
            </p>
            <TravelDiscoveryCta
              service="ground-transportation"
              label="Request a Coverage Quote"
              className="flex w-full items-center justify-center rounded-md bg-gold-dark px-5 py-2.5 text-sm font-medium text-paper transition-opacity hover:opacity-90"
              ctaLocation="faq-sidebar-primary"
            />
            <div className="mt-3">
              <TravelDiscoveryCta
                service="ground-transportation"
                label="Book a Discovery Call"
                className="flex w-full items-center justify-center rounded-md border border-paper/20 px-5 py-2.5 text-sm font-medium text-paper/80 transition-opacity hover:opacity-90"
                ctaLocation="faq-sidebar-secondary"
              />
            </div>
            <div className="mt-6 border-t border-line/20 pt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-paper/40 mb-3">Related Services</p>
              <div className="flex flex-col gap-2">
                <a href="/travel/services/tours-activities" className="flex items-center gap-1.5 text-sm text-gold-dark underline underline-offset-2 hover:opacity-80">Tours &amp; Activities</a>
                <a href="/travel/services/travel-agencies" className="flex items-center gap-1.5 text-sm text-gold-dark underline underline-offset-2 hover:opacity-80">Travel Agencies &amp; Air Ticketing</a>
                <a href="/travel/services/airline-operations" className="flex items-center gap-1.5 text-sm text-gold-dark underline underline-offset-2 hover:opacity-80">Airline Operations</a>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* ── FINAL CTA ── */}
      <section className="bg-ink py-16 md:py-20">
        <div className="container text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Let&rsquo;s Keep Your Business Moving</p>
          <h2 className="text-3xl font-medium leading-tight text-paper md:text-4xl">
            Build Your Outsourced Dispatch Desk
          </h2>
          <p className="mt-3 max-w-2xl mx-auto text-base leading-relaxed text-paper/65">
            Whether you need overnight reservation coverage, a dedicated remote dispatcher or a fully managed operations team, Guest Squad can help you build an outsourcing solution around your transportation business.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <TravelDiscoveryCta
              service="ground-transportation"
              label="Get Your Customized Quote"
              className="inline-flex h-11 items-center justify-center rounded-md bg-gold-dark px-6 text-sm font-medium text-paper transition-opacity hover:opacity-90"
              ctaLocation="final-cta-primary"
            />
            <TravelDiscoveryCta
              service="ground-transportation"
              label="Book a Discovery Call"
              className="inline-flex h-11 items-center justify-center rounded-md border border-paper/20 px-6 text-sm font-medium text-paper/80 transition-opacity hover:opacity-90"
              ctaLocation="final-cta-secondary"
            />
          </div>
          <p className="mt-4 text-xs text-paper/40">Flexible coverage. Your systems. Human-led operations.</p>
        </div>
      </section>
    </>
  );
}
