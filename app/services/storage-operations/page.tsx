import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  PhoneCall, CalendarCheck, ConciergeBell, Lock, FileText,
  Wrench, Bot, ArrowRight, CheckCircle2, LayoutGrid, Users,
  Warehouse, Luggage, Network, Globe, Clock, Building2,
} from "lucide-react";
import { Section, SectionHeading } from "@/components/site/section";
import { StorageDiscoveryButton } from "@/components/site/storage-discovery-button";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { JsonLd } from "@/components/site/json-ld";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { ServicePageViewTracker } from "@/components/site/service-page-view-tracker";
import { buildMetadata, webPageSchema, breadcrumbSchema, faqSchema } from "@/lib/seo";
import { SITE } from "@/lib/site-data";

export const dynamic = "force-dynamic";

const PATH = "/services/storage-operations";

export const metadata: Metadata = buildMetadata({
  title: "Self-Storage Call Center & Locker Support | Guest Squad",
  description:
    "Outsource 24/7 self-storage call center services, rental sales, luggage storage customer support and smart locker operations. Try a free 14-day pilot.",
  path: PATH,
  ogImage: `${SITE.url}/brand-assets/storage-operations-og.webp`,
  ogImageAlt: "Guest Squad — 24/7 self-storage call center, luggage storage customer support and smart locker operations.",
});

const breadcrumbs = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "Storage & Locker Operations", path: PATH },
];

const FAQS = [
  {
    q: "What is a self-storage call center?",
    a: "A self-storage call center provides outsourced telephone answering, rental inquiry handling, customer assistance and tenant support for storage operators. Guest Squad also provides remote reception and operational coordination using approved customer systems and procedures.",
  },
  {
    q: "Can you support luggage storage businesses and smart locker networks?",
    a: "Yes. Guest Squad provides customer support for luggage booking networks, automated lockers and unattended storage facilities, including booking assistance, drop-off and collection coordination, authorized access support and first-line troubleshooting.",
  },
  {
    q: "Can you provide 24/7 support for unmanned storage facilities?",
    a: "Yes. Shared or managed coverage can be arranged around the clock to assist customers when on-site staff are unavailable. Physical maintenance, security and on-site responsibilities remain with the operator and designated contractors.",
  },
  {
    q: "Can your agents work with our existing storage management software?",
    a: "Agents can be trained on your existing storage management, booking and communication platforms during onboarding. System access, compatibility, permissions and escalation procedures are confirmed before live coverage begins.",
  },
  {
    q: "How much does outsourced storage customer support cost?",
    a: "Pricing depends on your facility requirements, customer volumes, coverage hours and operational scope. Guest Squad offers usage-based shared support, customized monthly managed operations and dedicated staffing arrangements.",
  },
  {
    q: "How does the free 14-day pilot work?",
    a: "Eligible businesses can evaluate an agreed support service for 14 days without pilot service fees. The pilot begins after onboarding and successful routing tests, with no obligation to continue afterward.",
  },
];

const CAPABILITIES = [
  {
    icon: PhoneCall,
    title: "24/7 Self-Storage Answering Service",
    body: "Handle inbound calls, email, live chat and messaging so customers can receive assistance when your reception team is unavailable.",
    image: "/images/storage/support-team.jpg",
    imageAlt: "Customer support agent answering calls for a storage facility",
  },
  {
    icon: CalendarCheck,
    title: "Rental Sales & Reservations",
    body: "Capture rental inquiries, recover missed-call opportunities, check unit availability, provide approved quotations, assist with bookings and follow up on rental leads to help improve conversion and occupancy.",
    image: "/images/storage/self-storage-teal.jpg",
    imageAlt: "Self-storage facility units available for rental",
  },
  {
    icon: ConciergeBell,
    title: "Remote Reception & Tenant Onboarding",
    body: "Assist customers with move-ins, move-outs, facility information, rental agreements and onboarding through your existing storage management systems.",
    image: "/images/storage/self-storage-orange.jpg",
    imageAlt: "Storage facility reception and tenant onboarding",
  },
  {
    icon: Lock,
    title: "Smart Locker & Digital Access Support",
    body: "Assist verified customers with QR codes, PINs, gate access and locker access issues. Troubleshoot approved first-line problems and escalate technical faults to designated teams.",
    image: "/images/storage/digital-access.jpg",
    imageAlt: "Customer using digital access system at a smart locker",
  },
  {
    icon: Luggage,
    title: "Luggage Storage Operations",
    body: "Handle luggage booking inquiries, amendments, extensions, drop-off and collection assistance. Coordinate unavailable storage hosts, access problems and customer exceptions.",
    image: "/images/storage/luggage-storage-shop.jpg",
    imageAlt: "Luggage storage shop assisting a customer with their bags",
  },
  {
    icon: FileText,
    title: "Tenant & Billing Administration",
    body: "Support account updates, rental extensions, payment inquiries, invoices, payment reminders and approved refund coordination.",
    image: "/images/storage/self-storage-corridor.jpg",
    imageAlt: "Self-storage corridor representing tenant administration",
  },
  {
    icon: Wrench,
    title: "Operational Exception Handling",
    body: "Coordinate maintenance requests, contractor communication, customer complaints, incident reporting and lost or damaged luggage claims routing under agreed procedures.",
    image: "/images/storage/self-service-kiosk.jpg",
    imageAlt: "Self-service storage kiosk representing operational coordination",
  },
  {
    icon: Bot,
    title: "AI Human Fallback",
    body: "Provide human assistance when AI receptionists, automated lockers or self-service systems cannot complete a customer request.",
    link: { href: "/services/ai-human-escalation", label: "AI human escalation service" },
    image: "/images/storage/storage-kiosk-couple.jpg",
    imageAlt: "Customers at a storage kiosk receiving human support assistance",
  },
];

const baseService = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SITE.url}${PATH}#service`,
  name: "Self-Storage Call Center & Locker Operations Support",
  serviceType: "Outsourced Storage Customer Support and Remote Operations",
  category: "Storage operations outsourcing",
  description:
    "Guest Squad provides managed customer support, rental sales assistance and remote operations for self-storage facilities, luggage storage businesses, automated storage facilities and smart locker networks. Services include customer communication, reservations, tenant administration, authorized digital access assistance and white-label human support.",
  url: `${SITE.url}${PATH}`,
  provider: { "@id": `${SITE.url}/#organization` },
  brand: { "@id": `${SITE.url}/#organization` },
  hoursAvailable: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "00:00",
    closes: "23:59",
  },
  areaServed: [
    "United States",
    "United Kingdom",
    "Canada",
    "Australia",
    "New Zealand",
    "Ireland",
    "United Arab Emirates",
  ],
  audience: [
    { "@type": "BusinessAudience", audienceType: "Self-storage facility operators" },
    { "@type": "BusinessAudience", audienceType: "Luggage storage businesses" },
    { "@type": "BusinessAudience", audienceType: "Smart locker network operators" },
    { "@type": "BusinessAudience", audienceType: "Automated and unmanned storage operators" },
    { "@type": "BusinessAudience", audienceType: "Storage technology companies" },
    { "@type": "BusinessAudience", audienceType: "Multi-location storage businesses" },
  ],
  availableChannel: {
    "@type": "ServiceChannel",
    name: "Start Your Free Pilot",
    serviceUrl: `${SITE.url}/contact`,
  },
  mainEntityOfPage: { "@id": `${SITE.url}${PATH}#webpage` },
};

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    baseService,
    webPageSchema({
      name: "Self-Storage Call Center & Locker Support | Guest Squad",
      description:
        "Outsource 24/7 self-storage call center services, rental sales, luggage storage customer support and smart locker operations. Try a free 14-day pilot.",
      path: PATH,
      dateModified: "2026-12-14",
      mainEntityId: `${SITE.url}${PATH}#service`,
      primaryImageUrl: `${SITE.url}/brand-assets/storage-operations-og.jpg`,
      primaryImageAlt:
        "Guest Squad — 24/7 self-storage call center, luggage storage customer support and smart locker operations.",
    }),
    breadcrumbSchema(breadcrumbs),
    faqSchema(FAQS),
  ],
};

export default function StorageOperationsPage() {
  return (
    <>
      <JsonLd data={schema} />
      <ServicePageViewTracker serviceName="storage-operations" />

      {/* Breadcrumbs */}
      <Breadcrumbs items={breadcrumbs} />

      {/* ── HERO ──────────────────────────────────────────────── */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              Storage &amp; Locker Operations Outsourcing
            </p>
            <h1 className="text-4xl font-medium leading-[1.08] tracking-tight text-ink md:text-5xl">
              24/7 Self-Storage Call Center &amp; Locker Support
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">
              Outsourced customer support, rental sales and remote operations for self-storage facilities, luggage storage businesses and smart locker networks.
            </p>
            <p className="mt-3 text-base leading-relaxed text-ink-soft">
              Capture more rental opportunities, support customers around the clock and scale your operations without expanding your internal reception team.
            </p>
            <p className="mt-4 text-sm font-medium uppercase tracking-wide text-ink-muted">
              Your facilities. Your technology. Our operations team.
            </p>
            <div className="mt-8">
              <StorageDiscoveryButton variant="gold" size="lg" ctaLocation="storage_hero">
                Start Your Free Pilot
              </StorageDiscoveryButton>
            </div>
            <p className="mt-4 text-xs text-ink-muted">
              14-day free pilot · Agreed service scope · No obligation to continue
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line">
            <Image
              src="/images/storage/self-storage-corridor-2.webp"
              alt="Remote customer support agent assisting self-storage and automated locker customers"
              fill
              unoptimized
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </Section>

      {/* ── TRUST STRIP ───────────────────────────────────────── */}
      <section className="border-y border-white/10 bg-ink">
        <div className="container py-5">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { title: "24/7 Human Support", body: "Round-the-clock customer coverage." },
              { title: "Multi-Location Operations", body: "Centralized support across facilities." },
              { title: "Flexible Service Models", body: "Shared, managed or dedicated teams." },
              { title: "Free 14-Day Pilot", body: "Evaluate coverage before committing." },
            ].map((item) => (
              <div key={item.title} className="text-center sm:text-left">
                <p className="text-sm font-semibold text-paper">{item.title}</p>
                <p className="mt-1 text-xs text-paper/60">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CAPABILITIES ──────────────────────────────────────── */}
      <Section id="our-services" surface>
        <SectionHeading
          eyebrow="Operational Capabilities"
          title="Self-Storage Call Center & Remote Operations Services"
          description="Guest Squad provides outsourced self-storage call center services, luggage storage customer support and smart locker operations for storage businesses. Our agents work within your approved systems and procedures to help capture rental opportunities, support existing customers and maintain service continuity across your facilities."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CAPABILITIES.map((cap) => {
            const { icon: Icon, title, body, image, imageAlt } = cap;
            return (
            <article key={title} className="group overflow-hidden rounded-xl border border-line bg-paper transition-shadow hover:shadow-sm">
              <div className="relative h-36 w-full overflow-hidden">
                <Image
                  src={image}
                  alt={imageAlt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute bottom-3 left-3 flex h-8 w-8 items-center justify-center rounded-lg bg-paper/90 shadow-sm" aria-hidden="true">
                  <Icon className="h-4 w-4 text-gold-dark" />
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-sm font-semibold text-ink">{title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">{body}</p>
                {"link" in cap && cap.link && (
                  <Link href={(cap as { link: { href: string; label: string } }).link.href} className="mt-2 inline-block text-xs text-gold-dark underline underline-offset-2 hover:text-gold">
                    {(cap as { link: { href: string; label: string } }).link.label} &rarr;
                  </Link>
                )}
              </div>
            </article>
            );
          })}
        </div>
        <p className="mt-8 text-xs leading-relaxed text-ink-muted max-w-3xl">
          Our teams document customer interactions, actions taken and outstanding issues. Physical maintenance, security, emergency response and on-site responsibilities remain with the operator and designated service providers. All access assistance follows identity verification, authorization and operator-specific security procedures.
        </p>
      </Section>

      {/* ── INDUSTRIES ────────────────────────────────────────── */}
      <Section>
        <SectionHeading
          eyebrow="Industries Served"
          title="Customer Support for Storage &amp; Locker Operators"
          description="From hourly luggage storage bookings to long-term self-storage rentals, Guest Squad adapts customer support and remote operations to your business model."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {/* Self-Storage */}
          <article className="rounded-xl border border-line bg-paper overflow-hidden">
            <div className="relative h-44 w-full overflow-hidden bg-surface">
              <Image
                src="/images/storage/self-storage-teal.jpg"
                alt="Self-storage facility with rolling shutter units"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
            <div className="p-7">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gold-dark/10 mb-4" aria-hidden="true">
                <Warehouse className="h-4 w-4 text-gold-dark" />
              </div>
              <h3 className="text-base font-semibold text-ink">Self-Storage Facilities</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                Capture rental inquiries, assist prospective tenants and support existing customers across independent facilities, storage chains and multi-location portfolios. Reduce dependence on permanent on-site reception while maintaining agreed customer coverage.
              </p>
              <ul className="mt-4 flex flex-col gap-1.5 text-xs text-ink-muted">
                {[
                  "Independent self-storage facilities",
                  "Multi-site storage portfolios",
                  "Container and commercial storage",
                  "Vehicle, RV and boat storage",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-1 w-1 shrink-0 rounded-full bg-gold-dark/60" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </article>

          {/* Luggage Storage */}
          <article className="rounded-xl border border-line bg-paper overflow-hidden">
            <div className="relative h-44 w-full overflow-hidden bg-surface">
              <Image
                src="/images/storage/luggage-storage-shop.jpg"
                alt="Luggage storage shop with bags being handed to customer"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
            <div className="p-7">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gold-dark/10 mb-4" aria-hidden="true">
                <Luggage className="h-4 w-4 text-gold-dark" />
              </div>
              <h3 className="text-base font-semibold text-ink">Luggage Storage Networks</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                Provide centralized luggage storage customer support for booking networks, tourist luggage storage businesses and local storage partners. Assist with booking changes, drop-off, collection, access issues and service recovery.
              </p>
              <ul className="mt-4 flex flex-col gap-1.5 text-xs text-ink-muted">
                {[
                  "Luggage storage marketplaces",
                  "Tourist luggage storage providers",
                  "Local storage partner networks",
                  "Airport and railway luggage storage",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-1 w-1 shrink-0 rounded-full bg-gold-dark/60" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </article>

          {/* Smart Lockers */}
          <article className="rounded-xl border border-line bg-paper overflow-hidden">
            <div className="relative h-44 w-full overflow-hidden bg-surface">
              <Image
                src="/images/storage/smart-locker-kiosk.jpg"
                alt="Smart locker kiosk at a transit hub"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
            <div className="p-7">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gold-dark/10 mb-4" aria-hidden="true">
                <Network className="h-4 w-4 text-gold-dark" />
              </div>
              <h3 className="text-base font-semibold text-ink">Smart Locker &amp; Automated Storage Operators</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                Add a reliable smart locker customer support layer to unattended facilities, smart locker networks and self-service storage technology. Help customers with digital access, booking verification and first-line troubleshooting while coordinating unresolved technical issues.
              </p>
              <ul className="mt-4 flex flex-col gap-1.5 text-xs text-ink-muted">
                {[
                  "Automated luggage lockers",
                  "Unmanned self-storage facilities",
                  "Smart locker networks",
                  "Storage technology providers",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-1 w-1 shrink-0 rounded-full bg-gold-dark/60" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </Section>

      {/* ── DELIVERY MODELS ───────────────────────────────────── */}
      <Section surface>
        <SectionHeading
          eyebrow="Flexible Service Models"
          title="Flexible Storage Support Models"
          description="Choose the right operating model for your facility size, customer volumes and service requirements, from occasional customer assistance to centralized remote operations."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {/* Shared */}
          <div className="rounded-xl border border-line bg-paper p-7">
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-gold-dark/10" aria-hidden="true">
              <Clock className="h-5 w-5 text-gold-dark" />
            </div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark mb-2">Shared Customer Support</h3>
            <p className="text-base font-medium text-ink">
              Flexible shared-agent coverage for smaller facilities, luggage lockers and businesses with variable customer demand.
            </p>
            <p className="mt-3 text-xs text-ink-muted">Usage-based or agreed monthly coverage arrangements.</p>
            <ul className="mt-5 flex flex-col gap-2.5">
              {[
                "After-hours and overflow support",
                "Small automated locker facilities",
                "Lower-volume storage operators",
                "Seasonal demand",
              ].map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm text-ink-soft">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <StorageDiscoveryButton variant="outline" size="sm" ctaLocation="storage_shared_cta">
                Get a Coverage Quote
              </StorageDiscoveryButton>
            </div>
          </div>

          {/* Managed */}
          <div className="rounded-xl border border-gold bg-surface p-7">
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-gold-dark/10" aria-hidden="true">
              <LayoutGrid className="h-5 w-5 text-gold-dark" />
            </div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark mb-2">Managed Remote Operations</h3>
            <p className="text-base font-medium text-ink">
              An outsourced operations team handling an agreed combination of customer support, rental sales, reception and remote administration.
            </p>
            <p className="mt-3 text-xs text-ink-muted">Customized monthly service fees based on operational scope and expected volumes.</p>
            <ul className="mt-5 flex flex-col gap-2.5">
              {[
                "Established self-storage facilities",
                "Luggage storage networks",
                "Unattended facilities",
                "Multi-location businesses",
              ].map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm text-ink-soft">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <StorageDiscoveryButton variant="gold" size="sm" ctaLocation="storage_managed_cta">
                Start Your Free Pilot
              </StorageDiscoveryButton>
            </div>
          </div>

          {/* Dedicated */}
          <div className="rounded-xl border border-line bg-paper p-7">
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-gold-dark/10" aria-hidden="true">
              <Users className="h-5 w-5 text-gold-dark" />
            </div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark mb-2">Dedicated Remote Staffing</h3>
            <p className="text-base font-medium text-ink">
              Dedicated customer support professionals, storage administrators and rental sales representatives working exclusively for your operation.
            </p>
            <p className="mt-3 text-xs text-ink-muted">Customized staffing fees based on roles, schedules and responsibilities. Managed operations are supervised by Guest Squad, while dedicated staffing personnel work within your agreed operational direction.</p>
            <ul className="mt-5 flex flex-col gap-2.5">
              {[
                "Dedicated customer support agents",
                "Storage facility administrators",
                "Reservations and sales specialists",
                "Customized working hours",
              ].map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm text-ink-soft">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <Link
                href="/services/dedicated-staffing"
                className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-line px-4 text-sm font-medium text-ink transition-colors hover:border-ink/40 hover:bg-surface"
              >
                Explore Dedicated Staffing
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </Section>

      {/* ── TECHNOLOGY & PARTNERSHIPS ─────────────────────────── */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          {/* Platforms */}
          <div>
            <SectionHeading
              eyebrow="Technology Compatibility"
              title="Works With Your Existing Storage Technology"
            />
            <h3 className="mt-6 text-sm font-semibold text-ink">Storage Management Software</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              Guest Squad agents can be trained on your storage management, booking, communication and digital access systems during onboarding. Approved permissions and procedures are established before live coverage begins.
            </p>
            <div className="mt-6 grid grid-cols-3 gap-3">
              {[
                "Stora", "SiteLink", "Storeganise", "storEDGE", "6Storage",
                "Hummingbird", "Kinnovis", "Storage Commander", "OpenTech",
              ].map((p) => (
                <div
                  key={p}
                  className="flex items-center justify-center rounded-lg border border-line bg-surface px-3 py-3"
                >
                  <p className="text-xs font-medium text-ink text-center">{p}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-ink-muted">
              Examples only. Our agents can be trained on your existing booking platforms, CRM systems, access control systems, smart locker software, shared inboxes and ticketing systems. Compatibility and training requirements are confirmed during onboarding.
            </p>
          </div>

          {/* White-label partnerships */}
          <div className="rounded-xl border border-line bg-surface p-8">
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-gold-dark/10" aria-hidden="true">
              <Globe className="h-5 w-5 text-gold-dark" />
            </div>
            <h3 className="text-base font-semibold text-ink">White-Label Technology Partnerships</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              Add human customer support to your storage software, automated locker platform or self-service technology without building an internal round-the-clock support department.
            </p>
            <ul className="mt-5 flex flex-col gap-2.5">
              {[
                "Branded customer communications",
                "Shared or dedicated agents",
                "Multi-location support",
                "Pooled interaction volumes",
                "Agreed service levels",
                "Operational reporting",
                "Negotiated wholesale arrangements",
              ].map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm text-ink-soft">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-ink px-5 py-2.5 text-sm font-semibold text-paper transition-colors hover:bg-ink/80"
              >
                Explore a Technology Partnership
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </Section>

      {/* ── FREE PILOT & PRICING ──────────────────────────────── */}
      <Section surface id="free-pilot">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          {/* Pilot */}
          <div>
            <SectionHeading
              eyebrow="Free 14-Day Pilot"
              title="Try Our Storage Operations Support Free for 14 Days"
              description="Experience real human customer support for your storage facilities, luggage storage business or automated locker network using your existing systems and approved workflows."
            />
            <ul className="mt-8 flex flex-col gap-3">
              {[
                "No pilot service fees",
                "Real customer interactions",
                "Coverage tailored to your operation",
                "Agreed pilot scope",
                "No obligation to continue",
              ].map((f) => (
                <li key={f} className="flex items-center gap-3 text-sm text-ink-soft">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <StorageDiscoveryButton variant="gold" size="lg" ctaLocation="storage_pilot_cta">
                Start Your Free Pilot
              </StorageDiscoveryButton>
            </div>
            <p className="mt-4 text-xs text-ink-muted">
              Subject to eligibility, agreed service scope and successful onboarding.
            </p>
          </div>

          {/* Pricing */}
          <div className="rounded-xl border border-line bg-paper p-8">
            <h3 className="text-base font-semibold text-ink">Pricing Tailored to Your Operations</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              From a single automated locker location to a multi-site self-storage portfolio, Guest Squad offers usage-based shared support, fixed monthly managed operations and dedicated staffing.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              Pricing depends on customer volumes, coverage hours, facility requirements and operational scope.
            </p>
            <ul className="mt-5 flex flex-col gap-2 text-xs text-ink-muted">
              {[
                "Customer interaction volumes",
                "Required coverage hours",
                "Facility and location count",
                "Shared or dedicated staffing",
                "System access requirements",
              ].map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <span className="h-1 w-1 shrink-0 rounded-full bg-gold-dark/60" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-ink px-5 py-2.5 text-sm font-semibold text-paper transition-colors hover:bg-ink/80"
              >
                Get a Coverage Quote
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </Section>

      {/* ── HOW TO GET STARTED ────────────────────────────────── */}
      <Section>
        <SectionHeading
          eyebrow="Getting Started"
          title="How to Get Started"
          align="center"
        />
        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              n: "01",
              title: "Tell Us About Your Operation",
              body: "Share your facility type, locations, customer volumes and coverage requirements.",
            },
            {
              n: "02",
              title: "Define Your Support Scope",
              body: "Agree on customer workflows, authorized responsibilities, system access and pilot service boundaries.",
            },
            {
              n: "03",
              title: "Complete Onboarding",
              body: "Train agents on your systems, customer procedures and escalation contacts. Test communication channels before activation.",
            },
            {
              n: "04",
              title: "Start Your Free Pilot",
              body: "Begin agreed live coverage for 14 days. Review operational performance and decide whether to continue.",
            },
          ].map((s) => (
            <li key={s.n} className="rounded-xl border border-line bg-paper p-6">
              <p className="text-3xl font-light text-gold-dark/40" aria-hidden="true">{s.n}</p>
              <h3 className="mt-3 text-sm font-semibold text-ink">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.body}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-center text-xs text-ink-muted">
          The free pilot begins after onboarding and successful routing tests. No mandatory sales call required.
        </p>
      </Section>

      {/* ── REVIEW STRIP ──────────────────────────────────────── */}
      <section className="border-y border-white/10 bg-ink">
        <div className="container py-5">
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-4">
            <div className="flex -space-x-2">
              {[
                { initials: "GM", bg: "bg-paper/20" },
                { initials: "OP", bg: "bg-gold/30" },
                { initials: "MG", bg: "bg-paper/15" },
                { initials: "OW", bg: "bg-gold/20" },
              ].map((av) => (
                <div
                  key={av.initials}
                  className={`flex h-8 w-8 items-center justify-center rounded-full border-2 border-ink ${av.bg} text-[10px] font-semibold text-paper`}
                  aria-hidden="true"
                >
                  {av.initials}
                </div>
              ))}
            </div>
            <p className="text-sm text-paper/70">
              Trusted by our customers —{" "}
              <a
                href="https://www.trustpilot.com/review/guestsquad.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-gold-dark underline underline-offset-2 hover:text-gold"
              >
                see what they say on Trustpilot
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* ── FAQ ───────────────────────────────────────────────── */}
      <Section surface>
        <div className="grid gap-10 lg:grid-cols-[1fr_320px] lg:items-start">
          <div>
            <SectionHeading
              eyebrow="Frequently Asked Questions"
              title="FAQs About Storage &amp; Locker Customer Support"
            />
            <div className="mt-8">
              <FaqAccordion items={FAQS} defaultOpenCount={1} />
            </div>
          </div>
          <div className="lg:sticky lg:top-24">
            <div className="rounded-2xl border border-line bg-paper p-8">
              <h3 className="mb-3 text-lg font-medium text-ink">Ready to get started?</h3>
              <p className="mb-5 text-sm leading-relaxed text-ink-soft">
                Start your free 14-day pilot. No fixed subscription required during the pilot period.
              </p>
              <StorageDiscoveryButton variant="gold" ctaLocation="storage_faq_cta" className="w-full justify-center">
                Start Your Free Pilot
              </StorageDiscoveryButton>
              <p className="mt-4 text-center text-xs text-ink-muted">
                Free pilot · Agreed scope · No obligation
              </p>
            </div>
            <div className="mt-6 rounded-xl border border-line bg-paper p-6">
              <p className="mb-3 text-sm font-semibold text-ink">Related services</p>
              <ul className="flex flex-col gap-2 text-sm">
                <li>
                  <Link href="/services/dedicated-staffing" className="text-gold-dark underline underline-offset-2 hover:text-gold">
                    Dedicated Remote Staffing
                  </Link>
                </li>
                <li>
                  <Link href="/services/ai-human-escalation" className="text-gold-dark underline underline-offset-2 hover:text-gold">
                    Human Fallback for Automated Systems
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-gold-dark underline underline-offset-2 hover:text-gold">
                    Get a Coverage Quote
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* ── FINAL CTA ─────────────────────────────────────────── */}
      <section className="bg-ink py-20">
        <div className="container text-center">
          <h2 className="text-3xl font-medium text-paper md:text-4xl">
            Your Facilities. Your Technology. Our Operations Team.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-paper/70">
            Capture more rental opportunities, maintain customer support availability and scale your storage operations with a flexible outsourced team. Start with a free 14-day pilot.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <StorageDiscoveryButton variant="gold" size="lg" ctaLocation="storage_final_cta">
              Start Your Free Pilot
            </StorageDiscoveryButton>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg border border-paper/30 px-8 py-4 text-sm font-semibold text-paper transition-colors hover:border-paper/60"
            >
              Get a Coverage Quote
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
