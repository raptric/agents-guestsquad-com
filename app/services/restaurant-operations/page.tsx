import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  PhoneCall, CalendarCheck, MessageSquare, Users, ShoppingBag,
  Clock, FileText, Bot, Network, Utensils, Wine, Truck,
  ArrowRight, CheckCircle2, Layers, Globe,
} from "lucide-react";
import { Section, SectionHeading } from "@/components/site/section";
import { CtaSection } from "@/components/site/cta-section";
import { RestaurantDiscoveryButton } from "@/components/site/restaurant-discovery-button";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { JsonLd } from "@/components/site/json-ld";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { ServicePageViewTracker } from "@/components/site/service-page-view-tracker";
import { breadcrumbSchema, faqSchema, buildMetadata, webPageSchema } from "@/lib/seo";
import { SITE } from "@/lib/site-data";

const PATH = "/services/restaurant-operations";

export const metadata: Metadata = {
  ...buildMetadata({
    title: "Restaurant Answering Service & Reservations | Guest Squad",
    description:
      "Capture more table bookings with 24/7 restaurant answering services, live reservation support, private dining inquiry management and guest communications.",
    path: PATH,
    ogImage: `${SITE.url}/brand-assets/restaurant-answering-service-og.webp`,
    ogImageAlt: "Guest Squad restaurant answering service, table reservations and remote dining operations.",
  }),
  twitter: {
    card: "summary_large_image",
    title: "Restaurant Answering Service & Reservations | Guest Squad",
    description: "Capture more table bookings with 24/7 restaurant answering services, live reservation support, private dining inquiry management and guest communications.",
    images: {
      url: `${SITE.url}/brand-assets/restaurant-answering-service-og.webp`,
      alt: "Guest Squad restaurant answering service, table reservations and remote dining operations.",
    },
  },
  openGraph: {
    url: `${SITE.url}${PATH}`,
    title: "Restaurant Answering Service & Reservations | Guest Squad",
    description: "Capture more table bookings with 24/7 restaurant answering services, live reservation support, private dining inquiry management and guest communications.",
    images: [{
      url: `${SITE.url}/brand-assets/restaurant-answering-service-og.webp`,
      width: 1200,
      height: 630,
      type: "image/webp",
      alt: "Guest Squad restaurant answering service, table reservations and remote dining operations.",
    }],
  },
  robots: { index: true, follow: true },
};

const SERVICES = [
  {
    icon: PhoneCall,
    image: "/images/restaurant/restaurant-agent.jpg",
    imageAlt: "Restaurant agent answering calls",
    title: "Restaurant Phone Answering Service",
    description:
      "Our live human answering service for restaurants handles calls, menu inquiries, opening hours, guest requests and missed-call recovery using your approved information and brand voice.",
  },
  {
    icon: CalendarCheck,
    image: "/images/restaurant/restaurant-reservation-tablet.jpg",
    imageAlt: "Restaurant reservation management on tablet",
    title: "Outsourced Restaurant Reservations",
    description:
      "Our restaurant reservation management service handles table availability, bookings, party-size changes, cancellations, confirmations and waitlists. We support reservation reminders and approved deposit procedures to help improve table occupancy and reduce avoidable no-shows.",
  },
  {
    icon: MessageSquare,
    image: "/images/restaurant/hotel-restaurant.jpg",
    imageAlt: "Hotel restaurant guest messaging",
    title: "Guest Messaging & Virtual Reception",
    description:
      "Restaurant virtual receptionist support across phone, email, WhatsApp and live chat, including special occasions, guest preferences and pre-arrival inquiries.",
  },
  {
    icon: Wine,
    image: "/images/restaurant/private-dining.jpg",
    imageAlt: "Private dining room setup",
    title: "Private Dining & Event Sales Support",
    description:
      "Capture and qualify private dining, corporate event and catering inquiries. Collect dates, headcounts and budgets, check approved availability and coordinate proposal follow-ups.",
  },
  {
    icon: ShoppingBag,
    image: "/images/restaurant/quick-service.jpg",
    imageAlt: "Quick service restaurant order support",
    title: "Takeaway & Order Support",
    description:
      "Our restaurant order-taking service handles approved phone orders, menu modifiers, order confirmations and status updates using authorized menus, POS systems and procedures.",
  },
  {
    icon: Clock,
    image: "/images/restaurant/bar-lounge.jpg",
    imageAlt: "Bar and lounge evening service",
    title: "After-Hours & Peak-Hour Overflow",
    description:
      "Extend your team's availability during lunch and dinner service, weekends, holidays and outside normal opening hours.",
  },
  {
    icon: FileText,
    image: "/images/restaurant/fine-dining.jpg",
    imageAlt: "Fine dining guest relations",
    title: "Guest Relations & Back-Office Support",
    description:
      "Assist with guest feedback, complaints, lost property inquiries, reservation administration, customer follow-ups and operational reporting.",
  },
  {
    icon: Bot,
    image: "/images/restaurant/beach-club.jpg",
    imageAlt: "Beach club restaurant operations",
    title: "AI Human Fallback",
    description:
      "Provide trained human assistance for restaurant AI receptionists, complex bookings, sensitive inquiries and automated workflow exceptions.",
    link: { href: "/services/ai-human-escalation", label: "AI human escalation service" },
  },
];

const INDUSTRIES = [
  {
    icon: Utensils,
    title: "Independent & Fine Dining Restaurants",
    description:
      "Personalized reservations and guest communications for independent restaurants, fine dining venues, hotel restaurants and resort dining outlets.",
    image: "/images/restaurant/fine-dining.jpg",
    imageAlt: "Elegant fine dining restaurant table setting",
  },
  {
    icon: Network,
    title: "Multi-Location Restaurant Groups",
    description:
      "Centralized reservations and guest operations across restaurant groups, hospitality portfolios, brands and locations.",
    image: "/images/restaurant/hero-dining.jpg",
    imageAlt: "Modern restaurant group dining environment",
  },
  {
    icon: Wine,
    title: "Private Dining & Event Venues",
    description:
      "Inquiry handling, qualification and booking follow-ups for private dining venues, catering and banqueting businesses, bars, lounges, rooftops and beach clubs.",
    image: "/images/restaurant/private-dining.jpg",
    imageAlt: "Private dining room setup for event and corporate bookings",
  },
  {
    icon: Truck,
    title: "Quick-Service & Takeaway Restaurants",
    description:
      "Approved phone order-taking, customer communications and peak-hour overflow support.",
    image: "/images/restaurant/quick-service.jpg",
    imageAlt: "Quick service restaurant representing takeaway order support",
  },
];

const PLATFORMS_RESERVATION = [
  "OpenTable", "Resy", "SevenRooms", "Tock", "TheFork",
  "Eat App", "Quandoo", "ResDiary", "TableCheck", "Zenchef",
];

const PLATFORMS_POS = [
  "Toast", "Square for Restaurants", "Lightspeed Restaurant", "Oracle MICROS", "Tripleseat",
];

const FAQS = [
  {
    q: "What is a restaurant answering service?",
    a: "A restaurant answering service handles guest calls on behalf of restaurants. Guest Squad provides live human answering, table reservation assistance, guest communications and private dining inquiry support.",
  },
  {
    q: "Can Guest Squad manage table reservations directly?",
    a: "Yes. With authorized access and suitable workflows, agents can manage availability, bookings, amendments, cancellations and confirmations within your existing reservation system.",
  },
  {
    q: "Do you provide 24/7 restaurant answering?",
    a: "Yes. Flexible coverage includes peak-hour overflow, after-hours, weekends and round-the-clock support according to your agreed service plan.",
  },
  {
    q: "Can you support multiple restaurant locations?",
    a: "Yes. We provide centralized restaurant reservations and guest communications following each location's approved menus, booking policies and operational procedures.",
  },
  {
    q: "How do you handle food allergies and dietary inquiries?",
    a: "Agents follow restaurant-approved information and escalate allergy-sensitive or uncertain inquiries to authorized restaurant staff. Agents do not independently guarantee allergen safety.",
  },
  {
    q: "How much does restaurant answering cost?",
    a: "Plans start from $29.99 per month for eligible entry-level workflows with a limited monthly call allowance. Final pricing depends on volumes, coverage, locations and operational requirements. Complete pricing and service terms are agreed before signup.",
  },
];

export default function RestaurantOperationsPage() {
  const serviceEntity = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE.url}${PATH}#service`,
    name: "Restaurant Answering Service & Reservations",
    serviceType: "Outsourced Restaurant Answering, Reservations and Guest Operations",
    category: "Hospitality call center",
    description:
      "Guest Squad provides outsourced restaurant answering services, table reservations, private dining inquiry support and remote guest operations for independent restaurants and multi-location dining groups.",
    url: `${SITE.url}${PATH}`,
    provider: { "@id": `${SITE.url}/#organization` },
    brand: { "@id": `${SITE.url}/#organization` },
    mainEntityOfPage: { "@id": `${SITE.url}${PATH}#webpage` },
    hoursAvailable: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
      opens: "00:00",
      closes: "23:59",
    },
    areaServed: [
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "United Kingdom" },
      { "@type": "Country", name: "Canada" },
      { "@type": "Country", name: "Australia" },
      { "@type": "Country", name: "Ireland" },
    ],
    audience: [
      { "@type": "BusinessAudience", audienceType: "Independent Restaurants" },
      { "@type": "BusinessAudience", audienceType: "Fine Dining Venues" },
      { "@type": "BusinessAudience", audienceType: "Multi-Location Restaurant Groups" },
      { "@type": "BusinessAudience", audienceType: "Hotel and Resort Restaurants" },
      { "@type": "BusinessAudience", audienceType: "Private Dining and Event Venues" },
      { "@type": "BusinessAudience", audienceType: "Quick-Service and Takeaway Restaurants" },
    ],
    availableChannel: {
      "@type": "ServiceChannel",
      name: "Discuss your restaurant answering requirements with our team",
      serviceUrl: `${SITE.url}/contact`,
    },
  };

  const webPage = webPageSchema({
    path: PATH,
    name: "Restaurant Answering Service & Reservations | Guest Squad",
    description:
      "Capture more table bookings with 24/7 restaurant answering services, live reservation support, private dining inquiry management and guest communications.",
    dateModified: "2026-12-14",
    mainEntityId: `${SITE.url}${PATH}#service`,
    primaryImageUrl: `${SITE.url}/images/restaurant/hero-dining.jpg`,
    primaryImageAlt: "Upscale restaurant dining room with elegant lighting and table settings",
  });

  const jsonLd = [
    serviceEntity,
    webPage,
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
      { name: "Restaurant Operations", path: PATH },
    ]),
    faqSchema(FAQS),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <ServicePageViewTracker serviceName="restaurant-operations" />

      <Breadcrumbs items={[
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
        { name: "Restaurant Operations", path: PATH },
      ]} />

      {/* ── HERO ── */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              Restaurant &amp; Dining Operations Outsourcing
            </p>
            <h1 className="text-4xl font-medium leading-[1.08] tracking-tight text-ink md:text-5xl">
              24/7 Restaurant Answering Service &amp; Reservations
            </h1>
            <p className="mt-5 text-base leading-relaxed text-ink-soft">
              Capture more table bookings, private dining inquiries and guest opportunities while your front-of-house team focuses on delivering exceptional dining experiences.
            </p>
            <p className="mt-3 text-base leading-relaxed text-ink-soft">
              Hospitality-trained human agents handle restaurant calls, table reservations and guest communications using your existing systems and approved procedures.
            </p>
            <p className="mt-4 text-sm font-medium uppercase tracking-wide text-ink-muted">
              Your team serves the guests. We handle the inquiries.
            </p>
            <div className="mt-8">
              <RestaurantDiscoveryButton variant="gold" size="lg" ctaLocation="restaurant_hero">
                Get Started From $29.99/mo
              </RestaurantDiscoveryButton>
            </div>
            <p className="mt-3 text-xs text-ink-muted">
              Flexible monthly coverage. No long-term commitment, subject to agreed terms.
            </p>
            <p className="mt-1 text-xs text-ink-muted/70">
              Limited monthly call allowance. Eligibility, agreed workflows and service terms apply.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line">
            <Image
              src="/images/restaurant/hero-dining.jpg"
              alt="Upscale restaurant dining room with elegant lighting and table settings"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </Section>

      {/* ── TRUST STRIP ── */}
      <section className="border-y border-white/10 bg-ink">
        <div className="container py-5">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { title: "24/7 Human Support", body: "Round-the-clock restaurant coverage." },
              { title: "Hospitality-Trained Teams", body: "Agents trained to your brand standards." },
              { title: "Multi-Location Coverage", body: "Centralized support across venues." },
              { title: "Flexible Monthly Plans", body: "Shared, managed or dedicated teams." },
            ].map((item) => (
              <div key={item.title} className="text-center sm:text-left">
                <p className="text-sm font-semibold text-paper">{item.title}</p>
                <p className="mt-1 text-xs text-paper/60">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <Section id="our-services" surface>
        <SectionHeading
          eyebrow="Operational Capabilities"
          title="Restaurant Call Center & Guest Operations Services"
          description="Guest Squad provides outsourced restaurant answering services, table reservations, private dining inquiry support and remote guest operations for independent restaurants and multi-location dining groups."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((svc) => {
            const Icon = svc.icon;
            return (
              <article key={svc.title} className="rounded-xl border border-line bg-paper overflow-hidden transition-shadow hover:shadow-sm">
                <div className="relative h-36 w-full overflow-hidden">
                  <Image
                    src={svc.image}
                    alt={svc.imageAlt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-ink/30" />
                  <div className="absolute bottom-3 left-3 flex h-8 w-8 items-center justify-center rounded-lg bg-gold-dark/90" aria-hidden="true">
                    <Icon className="h-4 w-4 text-paper" />
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-sm font-semibold text-ink">{svc.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">{svc.description}</p>
                  {svc.link && (
                    <Link href={svc.link.href} className="mt-2 inline-block text-xs text-gold-dark underline underline-offset-2 hover:text-gold">
                      {svc.link.label} &rarr;
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>
        <p className="mt-6 text-xs leading-relaxed text-ink-muted max-w-3xl">
          All reservation, ordering and payment activities follow approved restaurant procedures. Allergy-sensitive inquiries are escalated to designated staff. Agents do not independently guarantee allergen safety or process card information through unapproved systems.
        </p>
      </Section>

      {/* ── COMMERCIAL OFFER ── */}
      <section id="restaurant-offer" className="bg-[#0F172A] py-14 md:py-16">
        <div className="container">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
                Affordable Restaurant Answering
              </p>
              <h2 className="text-3xl font-medium leading-snug text-paper">
                More Bookings. Fewer Missed Calls.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-paper/70">
                Let our people handle your calls and reservations while your team focuses on delivering exceptional dining experiences.
              </p>
              <ul className="mt-5 flex flex-col gap-3">
                {[
                  "Real human agents",
                  "Existing telephone number, subject to compatible routing",
                  "Restaurant-specific workflows",
                  "Flexible monthly coverage",
                ].map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm text-paper/80">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-paper/10 bg-paper/5 p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Plans starting from</p>
              <p className="mt-2 text-5xl font-semibold text-paper">
                $29.99<span className="text-2xl font-normal text-paper/50">/month*</span>
              </p>
              <p className="mt-3 text-sm text-paper/60">
                Discuss your requirements and confirm your service plan with our team.
              </p>
              <div className="mt-6">
                <RestaurantDiscoveryButton variant="gold" size="lg" ctaLocation="restaurant_offer_cta">
                  Get Started
                </RestaurantDiscoveryButton>
              </div>
              <p className="mt-4 text-xs text-paper/65">
                *Entry-level plan includes a limited monthly call allowance. Eligibility, agreed workflows, coverage and service terms apply. Full pricing is agreed before signup.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── INDUSTRIES ── */}
      <Section>
        <SectionHeading
          eyebrow="Industries Served"
          title="Customer Support for Restaurants & Dining Venues"
          description="From independent fine dining venues to multi-location hospitality groups, our remote teams adapt to the operational requirements of each type of restaurant business."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {INDUSTRIES.map((ind) => {
            const Icon = ind.icon;
            return (
              <article key={ind.title} className="group overflow-hidden rounded-xl border border-line bg-paper">
                <div className="relative h-44 w-full overflow-hidden">
                  <Image
                    src={ind.image}
                    alt={ind.imageAlt}
                    fill
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute bottom-3 left-3 flex h-8 w-8 items-center justify-center rounded-lg bg-paper/90 shadow-sm" aria-hidden="true">
                    <Icon className="h-4 w-4 text-gold-dark" />
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-sm font-semibold text-ink">{ind.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">{ind.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </Section>

      {/* ── CENTRALIZED RESERVATIONS ── */}
      <section className="bg-ink py-14 md:py-16">
        <div className="container">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
                For Restaurant Groups
              </p>
              <h2 className="text-3xl font-medium leading-snug text-paper">
                Centralized Restaurant Reservations for Every Location
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-paper/70">
                Guest Squad provides centralized table reservations and guest communications across multi-location restaurant groups, reducing the need for separate reception teams at every venue.
              </p>
              <ul className="mt-5 flex flex-col gap-3">
                {[
                  "Centralized call handling and location-specific workflows",
                  "Cross-location availability and alternative venue assistance",
                  "Private dining and group inquiry management",
                  "Consolidated quality oversight and reporting",
                  "Flexible support as new restaurants are added",
                ].map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-paper/75">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-7">
                <RestaurantDiscoveryButton variant="gold" ctaLocation="restaurant_multilocation_cta">
                  Get a Custom Quote
                </RestaurantDiscoveryButton>
              </div>
            </div>
            <div className="rounded-2xl border border-paper/10 bg-paper/5 p-8">
              <div className="mb-5 flex justify-center">
                <div className="rounded-xl border border-gold/30 bg-gold/10 px-6 py-4 text-center">
                  <Network className="mx-auto mb-2 h-8 w-8 text-gold" aria-hidden="true" />
                  <p className="text-sm font-semibold text-paper">Guest Squad Operations Desk</p>
                  <p className="mt-1 text-xs text-paper/60">Centralized guest communications</p>
                </div>
              </div>
              <div className="flex justify-center">
                <div className="h-5 w-px bg-paper/20" />
              </div>
              <div className="mt-2 grid grid-cols-3 gap-3">
                {["Location 1", "Location 2", "Location 3", "Location 4", "Location 5", "Location 6"].map((loc) => (
                  <div key={loc} className="rounded-lg border border-paper/10 bg-paper/5 px-2 py-3 text-center">
                    <Utensils className="mx-auto mb-1 h-3.5 w-3.5 text-paper/40" aria-hidden="true" />
                    <p className="text-xs text-paper/60">{loc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICE MODELS ── */}
      <Section surface>
        <SectionHeading
          eyebrow="Flexible Service Delivery"
          title="Flexible Support for Your Restaurant Operations"
          description="Choose shared coverage, fully managed restaurant operations or dedicated remote staffing according to your guest volumes and operational requirements."
        />
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-line bg-paper p-7">
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-gold-dark/10" aria-hidden="true">
              <Layers className="h-5 w-5 text-gold-dark" />
            </div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark mb-2">Fully Managed Restaurant Operations</h3>
            <p className="text-sm leading-relaxed text-ink-soft">
              Guest Squad-supervised teams providing shared or managed restaurant answering, reservations and guest communications based on your agreed coverage and operating requirements.
            </p>
            <div className="mt-5">
              <RestaurantDiscoveryButton variant="outline" size="sm" ctaLocation="restaurant_managed_cta">
                Discuss Your Requirements
              </RestaurantDiscoveryButton>
            </div>
          </div>
          <div className="rounded-xl border border-line bg-paper p-7">
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-gold-dark/10" aria-hidden="true">
              <Users className="h-5 w-5 text-gold-dark" />
            </div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark mb-2">Dedicated Remote Staffing</h3>
            <p className="text-sm leading-relaxed text-ink-soft">
              Dedicated restaurant receptionists, reservation agents, restaurant virtual assistants and remote administrative personnel working exclusively for your business under your agreed operational direction.
            </p>
            <div className="mt-5">
              <Link
                href="/services/dedicated-staffing"
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-line px-4 text-sm font-medium text-ink transition-colors hover:border-ink/40 hover:bg-surface"
              >
                Explore Dedicated Staffing
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </Section>

      {/* ── TECHNOLOGY, AI & PARTNERSHIPS ── */}
      <Section surface>
        <div className="grid gap-12 lg:grid-cols-[1fr_300px] lg:items-start">
          <div>
            <SectionHeading
              eyebrow="Technology & AI"
              title="Work With Your Existing Restaurant Technology"
              description="Our agents can be trained on your existing reservation systems, POS and communication platforms, subject to confirmed compatibility and authorized access. In most cases, you can retain your existing telephone number through compatible call forwarding or telephone routing."
            />
            <div className="mt-10">
              <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">Reservation &amp; Guest Management Systems</h3>
              <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-5">
                {PLATFORMS_RESERVATION.map((p) => (
                  <div key={p} className="flex items-center justify-center rounded-lg border border-line bg-paper px-2 py-3 text-center shadow-sm">
                    <p className="text-xs font-medium text-ink leading-tight">{p}</p>
                  </div>
                ))}
              </div>
              <h3 className="mt-7 mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">POS &amp; Event Management Systems</h3>
              <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-5">
                {PLATFORMS_POS.map((p) => (
                  <div key={p} className="flex items-center justify-center rounded-lg border border-line bg-paper px-2 py-3 text-center shadow-sm">
                    <p className="text-xs font-medium text-ink leading-tight">{p}</p>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs text-ink-muted">
                Named platforms are industry examples. Compatibility, permissions and training requirements are confirmed during onboarding. No official partnerships or native integrations are implied.
              </p>
            </div>
          </div>

          {/* Partnership card — sticky beside heading */}
          <div className="rounded-2xl border border-gold-dark/20 bg-ink p-7 lg:sticky lg:top-8">
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-gold-dark/20" aria-hidden="true">
              <Globe className="h-5 w-5 text-gold-dark" />
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-dark mb-2">Technology Partners</p>
            <h3 className="text-lg font-semibold text-paper leading-snug">White-Label Technology Partnerships</h3>
            <p className="mt-3 text-sm leading-relaxed text-paper/65">
              Restaurant technology providers can add branded human support, shared or dedicated agents, multi-location coverage, agreed service levels and operational reporting.
            </p>
            <ul className="mt-5 flex flex-col gap-2.5">
              {[
                "Branded guest communications",
                "Human escalation & exception handling",
                "Shared or dedicated agents",
                "Multi-location support",
                "Agreed service levels & reporting",
              ].map((f) => (
                <li key={f} className="flex items-center gap-2.5 text-xs text-paper/70">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-gold-dark" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gold-dark px-4 py-2.5 text-sm font-semibold text-paper transition-colors hover:bg-gold"
            >
              Become a Partner <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </Section>

      {/* ── GETTING STARTED ── */}
      <Section surface>
        <SectionHeading eyebrow="Getting Started" title="Getting Started Is Simple" align="center" />
        <ol className="mt-8 grid gap-5 sm:grid-cols-3 list-none">
          <li className="rounded-xl border border-gold-dark/20 bg-paper p-6 flex flex-col">
            <p className="text-3xl font-light text-gold-dark/40" aria-hidden="true">01</p>
            <h3 className="mt-3 text-sm font-semibold text-ink">Agree Your Coverage</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft flex-1">
              Discuss your requirements, eligible workflows, monthly allowances and complete commercial terms.
            </p>
          </li>
          {[
            {
              n: "02", title: "Complete Onboarding",
              body: "Configure approved telephone routing and systems. Train agents on your menus, reservation procedures, service standards and escalation policies.",
            },
            {
              n: "03", title: "Go Live",
              body: "Start your agreed service with operational oversight, quality management and reporting.",
            },
          ].map((s) => (
            <li key={s.n} className="rounded-xl border border-line bg-paper p-6">
              <p className="text-3xl font-light text-gold-dark/40" aria-hidden="true">{s.n}</p>
              <h3 className="mt-3 text-sm font-semibold text-ink">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* ── OFFER REPEAT ── */}
      <section className="bg-ink py-16">
        <div className="container">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-gold-dark">Affordable Restaurant Answering</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-paper sm:text-4xl">More Bookings. Fewer Missed Calls.</h2>
              <p className="mt-4 text-base leading-relaxed text-paper/70">Let our people handle your calls and reservations while your team focuses on delivering exceptional dining experiences.</p>
              <ul className="mt-6 space-y-2.5">
                {["Real human agents", "Existing telephone number, subject to compatible routing", "Restaurant-specific workflows", "Flexible monthly coverage"].map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-sm text-paper/80">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-8">
              <p className="text-xs font-semibold uppercase tracking-widest text-gold-dark">Plans Starting From</p>
              <p className="mt-2 text-5xl font-bold text-paper">$29.99<span className="text-2xl font-normal text-paper/60">/month*</span></p>
              <p className="mt-3 text-sm text-paper/60">Discuss your requirements and confirm your service plan with our team.</p>
              <div className="mt-6">
                <RestaurantDiscoveryButton variant="gold" size="lg" ctaLocation="restaurant_offer_repeat_cta">
                  Get Started
                </RestaurantDiscoveryButton>
              </div>
              <p className="mt-4 text-xs text-paper/40">*Entry-level plan includes a limited monthly call allowance. Eligibility, agreed workflows, coverage and service terms apply. Full pricing is agreed before signup.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── REVIEW STRIP ── */}
      <section className="border-y border-line bg-surface">
        <div className="container py-5">
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-4">
            <div className="flex -space-x-2">
              {[
                { initials: "GM", bg: "bg-ink/10" },
                { initials: "OP", bg: "bg-gold-dark/20" },
                { initials: "MG", bg: "bg-ink/8" },
                { initials: "OW", bg: "bg-gold-dark/15" },
              ].map((av) => (
                <div key={av.initials} className={`flex h-8 w-8 items-center justify-center rounded-full border-2 border-surface ${av.bg}`}>
                  <span className="text-[10px] font-semibold text-ink">{av.initials}</span>
                </div>
              ))}
            </div>
            <p className="text-sm text-ink-soft">
              Trusted by our customers —{" "}
              <a
                href="https://www.trustpilot.com/review/guestsquad.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold-dark underline underline-offset-2 hover:text-gold"
              >
                read our reviews on Trustpilot
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_280px] lg:items-start">
          <div>
            <SectionHeading
              eyebrow="FAQ"
              title="FAQs About Restaurant Answering & Reservations"
            />
            <div className="mt-6">
              <FaqAccordion items={FAQS} defaultOpenCount={1} />
            </div>
          </div>
          <div className="rounded-xl border border-line bg-surface p-6 h-fit lg:sticky lg:top-8">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted mb-3">Related Services</p>
            <div className="flex flex-col gap-2.5">
              <Link href="/services/dedicated-staffing" className="flex items-center gap-1.5 text-sm text-gold-dark underline underline-offset-2 hover:text-gold">
                <ArrowRight className="h-3 w-3" />Dedicated Remote Staffing
              </Link>
              <Link href="/services/ai-human-escalation" className="flex items-center gap-1.5 text-sm text-gold-dark underline underline-offset-2 hover:text-gold">
                <ArrowRight className="h-3 w-3" />AI Human Escalation
              </Link>
              <Link href="/contact" className="flex items-center gap-1.5 text-sm text-gold-dark underline underline-offset-2 hover:text-gold">
                <ArrowRight className="h-3 w-3" />Discuss your requirements
              </Link>
            </div>
          </div>
        </div>
      </Section>

      {/* ── FINAL CTA ── */}
      <CtaSection
        title="Let Us Handle the Calls. You Focus on Your Guests."
        description={"Live human restaurant answering and reservations support, tailored to your business.\nPlans from $29.99/month*\n*Limited monthly call allowance, eligibility and agreed service terms apply."}
        ctaElement={
          <RestaurantDiscoveryButton variant="gold" size="lg" ctaLocation="restaurant_cta_section">
            Get Started
          </RestaurantDiscoveryButton>
        }
      />
    </>
  );
}
