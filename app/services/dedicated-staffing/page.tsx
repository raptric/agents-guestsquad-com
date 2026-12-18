import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle,
  Headset,
  CalendarCheck,
  MessagesSquare,
  House,
  Wrench,
  TrendingUp,
  Calculator,
  Users,
  UserCheck,
  Briefcase,
  Target,
  ChartNoAxesCombined,
} from "lucide-react";
import { Section, SectionHeading } from "@/components/site/section";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { JsonLd } from "@/components/site/json-ld";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { PlatformLogos } from "@/components/site/platform-logos";
import { ServicePageViewTracker } from "@/components/site/service-page-view-tracker";
import { buildMetadata, serviceSchema, webPageSchema, breadcrumbSchema, faqSchema } from "@/lib/seo";
import { StaffingInquiryButton } from "@/components/site/staffing-inquiry-button";
import { SITE } from "@/lib/site-data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildMetadata({
  title: "Remote Hospitality Staffing & Virtual Assistants | Guest Squad",
  description:
    "Hire dedicated remote hospitality staff and virtual assistants for hotels and vacation rentals. Front desk, reservations, guest support and operations personnel.",
  path: "/services/dedicated-staffing",
  ogImage: `${SITE.url}/brand-assets/dedicated-staffing-og.jpg`,
  ogImageAlt: "Guest Squad dedicated remote hospitality staffing and virtual assistant services.",
});

const PATH = "/services/dedicated-staffing";

const ROLES = [
  {
    icon: Headset,
    department: "Remote Front Desk & Reception Staff",
    description:
      "Extend your front desk capacity with dedicated remote front desk agents and hotel virtual assistants handling guest inquiries, remote reception and approved arrival assistance.",
    roles: ["Remote Front Desk Agent", "Virtual Receptionist", "Night Receptionist"],
  },
  {
    icon: CalendarCheck,
    department: "Hotel Reservations & Booking Agents",
    description:
      "Support direct booking opportunities, reservation administration, guest inquiries and group booking coordination.",
    roles: ["Reservations Agent", "Reservations Coordinator", "Group Reservations Coordinator"],
  },
  {
    icon: MessagesSquare,
    department: "Guest Experience & Support Staff",
    description:
      "Maintain responsive and consistent guest communication before arrival, during the stay and after departure.",
    roles: ["Guest Experience Coordinator", "Guest Relations Executive", "Guest Support Agent"],
  },
  {
    icon: House,
    department: "Vacation Rental & Airbnb Virtual Assistants",
    description:
      "Hire dedicated vacation rental virtual assistants to support short-term rental (STR) portfolios with guest communication, booking administration and property coordination.",
    roles: ["Hospitality Virtual Assistant", "Airbnb Virtual Assistant", "STR Operations Coordinator"],
  },
  {
    icon: Wrench,
    department: "Maintenance & Housekeeping Coordinators",
    description:
      "Coordinate maintenance requests, housekeeping schedules, property turnovers and local contractor activities according to your operating procedures.",
    roles: ["Maintenance Coordinator", "Housekeeping Coordinator", "Vendor Coordinator"],
  },
  {
    icon: ChartNoAxesCombined,
    department: "Revenue Management & OTA Distribution",
    description:
      "Support rate administration, inventory updates, OTA listings and approved revenue management workflows.",
    roles: ["Revenue Management Assistant", "OTA Coordinator", "Listing & Distribution Specialist"],
  },
  {
    icon: TrendingUp,
    department: "Remote Hotel Sales Support",
    description:
      "Extend your commercial team's capacity with dedicated professionals supporting sales inquiries, CRM administration, group bookings and follow-ups.",
    roles: ["Hotel Sales Coordinator", "Reservations Sales Agent", "Sales Support Executive"],
  },
  {
    icon: Calculator,
    department: "Hospitality Finance & Back-Office Staff",
    description:
      "Support routine financial administration, reconciliation, night audit activities and hospitality reporting within approved procedures.",
    roles: ["Hospitality Bookkeeping Assistant", "Night Audit Support", "Administrative Assistant"],
  },
  {
    icon: Users,
    department: "Remote Hospitality Operations Staff",
    description:
      "Build additional operational coordination, owner communication and supervisory capacity across your hospitality business.",
    roles: [
      "Remote Team Leader",
      "Property Operations Coordinator",
      "Owner Relations Coordinator",
      "Owner Reporting Specialist",
    ],
  },
];

const OUTCOMES = [
  {
    icon: Briefcase,
    title: "Reduce Hiring Overhead",
    description:
      "Access remote hospitality talent without establishing additional local workforce infrastructure.",
  },
  {
    icon: UserCheck,
    title: "Extend Your Existing Team",
    description:
      "Add dedicated capacity across reservations, guest experience, sales and operational departments.",
  },
  {
    icon: Target,
    title: "Maintain Operational Control",
    description:
      "Manage your team's responsibilities, priorities, processes and service standards directly.",
  },
  {
    icon: TrendingUp,
    title: "Scale With Your Portfolio",
    description:
      "Start with one professional and expand your dedicated remote team as business requirements grow.",
  },
];

const STEPS = [
  {
    step: "01",
    title: "Define Your Role",
    description: "Agree on responsibilities, experience, systems, working hours and budget.",
  },
  {
    step: "02",
    title: "Meet Your Candidates",
    description: "Guest Squad identifies suitable professionals for your review and selection.",
  },
  {
    step: "03",
    title: "Onboard Your Team Member",
    description:
      "Establish employment arrangements, approved system access, role-specific training and operating procedures.",
  },
  {
    step: "04",
    title: "Start Managing Your Remote Team",
    description:
      "Your dedicated professional begins agreed responsibilities, supported by Guest Squad's ongoing workforce administration.",
  },
];

const ARRANGEMENTS = [
  {
    name: "Part-Time",
    headline: "Part-Time Hospitality Staffing",
    description:
      "Dedicated remote capacity for specific schedules, workloads or additional departmental support.",
    features: ["Agreed part-time hours", "Dedicated to your business", "Monthly staffing fee"],
  },
  {
    name: "Full-Time",
    headline: "Full-Time Dedicated Hospitality Staff",
    description:
      "An assigned hospitality professional working exclusively for your business during agreed hours.",
    features: ["Full-time dedicated allocation", "Fixed monthly fee", "Replacement support available"],
    featured: true,
  },
  {
    name: "Dedicated Teams",
    headline: "Dedicated Remote Hospitality Teams",
    description:
      "Build a team of multiple professionals across one or more hospitality departments, with responsibilities aligned to your operating requirements.",
    features: ["Multiple professionals", "Custom team structure", "Tailored arrangements"],
  },
];

const FAQS = [
  {
    q: "What is remote hospitality staffing?",
    a: "Remote hospitality staffing enables hotels, hotel groups and vacation rental operators to engage dedicated professionals who work remotely within their existing business operations. Guest Squad manages recruitment, employment, payroll and workforce infrastructure, while customers direct their team members' daily responsibilities.",
  },
  {
    q: "How is dedicated staffing different from managed hospitality services?",
    a: "With dedicated staffing, you select an assigned professional and manage their daily responsibilities, working schedules and operational priorities. With managed hospitality services, Guest Squad manages the agreed operational function, such as guest communication, reservations or after-hours support.",
  },
  {
    q: "Can I interview and select my dedicated team member?",
    a: "Yes. Guest Squad identifies suitable candidates based on your role requirements, experience needs and working hours. You can meet proposed candidates and confirm your preferred match before the placement begins.",
  },
  {
    q: "What happens if my staff member needs replacing?",
    a: "Guest Squad supports replacement arrangements in accordance with the agreed staffing terms. If a replacement is required, we work to identify a suitable professional and minimize operational disruption.",
  },
  {
    q: "How much does remote hospitality staffing cost?",
    a: "Pricing depends on the role, experience level, working hours and operational requirements. Guest Squad offers part-time, full-time and dedicated team arrangements, with proposals tailored to your staffing needs.",
  },
  {
    q: "Can remote hospitality staff work in my time zone?",
    a: "Yes. Guest Squad places professionals whose working hours align with your operational schedule and time zone requirements. When you define the role, you agree on working hours, shift coverage and any overlap requirements with your on-site team. This is confirmed before placement begins.",
  },
  {
    q: "How is remote hospitality staffing different from hiring a freelancer?",
    a: "A freelancer is typically self-employed, manages their own tax and equipment, and works across multiple clients simultaneously. With dedicated staffing through Guest Squad, your team member is an employed professional assigned exclusively to your business. Guest Squad manages employment administration, payroll, equipment and HR support — you manage their daily responsibilities.",
  },
  {
    q: "How are dedicated hospitality staff trained?",
    a: "Guest Squad recruits professionals with existing hospitality experience relevant to the role. Before starting, your team member receives role-specific onboarding covering your systems, processes, service standards and responsibilities. You define what training is required and Guest Squad supports the onboarding process.",
  },
];

export default function DedicatedStaffingPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Dedicated Staffing", path: PATH },
  ];

  const baseService = serviceSchema({
    name: "Remote Hospitality Staffing & Virtual Assistants",
    serviceType: "Dedicated Remote Hospitality Staffing",
    description:
      "Guest Squad provides dedicated remote hospitality professionals and virtual assistants for hotels, hotel groups, serviced apartments and vacation rental operators. Guest Squad manages recruitment, employment, payroll and workforce infrastructure while customers direct their assigned team members' daily responsibilities.",
    path: PATH,
    audienceTypes: [
      "Independent and boutique hotels",
      "Hotel groups and management companies",
      "Serviced apartment operators",
      "Vacation rental management companies",
      "Professional short-term rental operators",
    ],
  });

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        ...baseService,
        category: "Hospitality staffing services",
        hoursAvailable: undefined,
        areaServed: [
          "United States", "United Kingdom", "Canada", "Australia",
          "New Zealand", "Ireland", "South Africa", "United Arab Emirates",
        ],
        availableChannel: {
          "@type": "ServiceChannel",
          name: "Build Your Remote Team",
          serviceUrl: `${SITE.url}/services/dedicated-staffing`,
        },
        mainEntityOfPage: undefined,
      },
      webPageSchema({
        name: "Remote Hospitality Staffing & Virtual Assistants | Guest Squad",
        description:
          "Hire dedicated remote hospitality staff and virtual assistants for hotels and vacation rentals. Front desk, reservations, guest support and operations personnel.",
        path: PATH,
        dateModified: "2026-12-14",
        mainEntityId: `${SITE.url}${PATH}#service`,
      }),
      breadcrumbSchema(breadcrumbs),
      faqSchema(FAQS),
    ],
  };

  return (
    <>
      <JsonLd data={schema} />
      <ServicePageViewTracker serviceName="dedicated-staffing" />

      {/* Breadcrumbs */}
      <div className="container pt-4">
        <Breadcrumbs items={breadcrumbs} />
      </div>

      {/* Hero */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              Dedicated Hospitality Talent
            </p>
            <h1 className="text-4xl font-medium leading-tight text-ink md:text-5xl">
              Remote Hospitality Staffing & Virtual Assistants
            </h1>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Guest Squad provides dedicated remote hospitality staffing and hospitality virtual
              assistants for hotels, hotel groups, serviced apartments and vacation rental operators.
            </p>
            <p className="mt-3 text-base leading-relaxed text-ink-soft">
              Hire hospitality-trained professionals for front desk support, reservations, guest
              communication, maintenance coordination, revenue administration and back-office
              operations.
            </p>
            <p className="mt-3 text-base leading-relaxed text-ink-soft">
              You direct the work. We manage recruitment, employment, payroll and workforce
              infrastructure.
            </p>
            <p className="mt-5 text-sm font-medium text-gold-dark">
              Your team. Your processes. Our people.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <StaffingInquiryButton ctaLocation="hero" size="lg" />
              <Link
                href="#roles"
                className="inline-flex items-center gap-2 rounded-lg border border-line px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-surface"
              >
                Explore Staffing Roles
              </Link>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image
              src="/team-high-five.webp"
              alt="Dedicated remote hospitality professionals supporting hotel reservations and guest operations."
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </Section>

      {/* Reassurance strip */}
      <section className="bg-ink py-8">
        <div className="container">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {[
              {
                icon: (
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M10 2a4 4 0 100 8 4 4 0 000-8zM6 14a4 4 0 00-4 4h16a4 4 0 00-4-4H6z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                ),
                label: "Dedicated Professionals",
                sub: "Assigned exclusively to your business",
              },
              {
                icon: (
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                ),
                label: "Hospitality-Focused Talent",
                sub: "Industry-trained, not generic VAs",
              },
              {
                icon: (
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M9 5H7a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2v-2M13 3h4v4M17 3l-7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                ),
                label: "Managed Recruitment & HR",
                sub: "Employment and payroll handled",
              },
              {
                icon: (
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                ),
                label: "Flexible Hours & Shifts",
                sub: "Schedules aligned to your operation",
              },
            ].map(({ icon, label, sub }) => (
              <div key={label} className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-gold">
                  {icon}
                </div>
                <div>
                  <p className="text-sm font-semibold text-paper">{label}</p>
                  <p className="text-xs text-paper/60">{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Roles */}
      <Section id="roles">
        <SectionHeading
          eyebrow="Staffing roles"
          title="Remote Hospitality Staffing Roles for Hotels & Vacation Rentals"
          description="Build a dedicated team around your operational requirements, whether you need one reservations agent or a multi-department remote workforce. Guest Squad provides hospitality-focused professionals across guest-facing, commercial and administrative functions suitable for remote delivery."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ROLES.map(({ icon: Icon, department, description, roles }) => (
            <div key={department} className="rounded-xl border border-line bg-paper p-6">
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-surface">
                <Icon className="h-5 w-5 text-gold-dark" />
              </div>
              <h3 className="mb-2 text-base font-semibold text-ink">{department}</h3>
              <p className="mb-4 text-sm leading-relaxed text-ink-soft">{description}</p>
              <ul className="space-y-1.5 border-t border-line pt-4">
                {roles.map((role) => (
                  <li key={role} className="flex items-start gap-2 text-sm text-ink-soft">
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark opacity-60" />
                    {role}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-6 text-xs text-ink-muted">
          These are examples of remote hospitality staffing roles. Specialist placements are subject to role requirements, experience, candidate availability and agreed responsibilities.
        </p>
      </Section>

      {/* Staffing model */}
      <Section surface>
        <SectionHeading
          title="How Dedicated Hospitality Staffing Works"
          description="Unlike shared outsourcing services or independent freelance arrangements, dedicated staffing provides an assigned professional who works within your business, follows your processes and operates according to your agreed schedule. Guest Squad manages the workforce infrastructure while you retain control over daily responsibilities."
        />
        <div className="mt-10 grid gap-8 lg:grid-cols-2 lg:gap-12">
          {/* GS manages */}
          <div className="rounded-xl border border-line bg-paper p-8">
            <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              What Guest Squad Manages
            </h3>
            <ul className="space-y-3">
              {[
                "Recruitment and candidate vetting",
                "Employment administration",
                "Payroll and HR support",
                "Equipment and workforce infrastructure",
                "Training and onboarding support",
                "Attendance administration",
                "Replacement arrangements",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-ink-soft">
                  <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          {/* You control */}
          <div className="rounded-xl border border-line bg-paper p-8">
            <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              What Your Business Controls
            </h3>
            <ul className="space-y-3">
              {[
                "Candidate selection",
                "Daily tasks and responsibilities",
                "Agreed working schedules",
                "Operational processes",
                "System access and permissions",
                "Performance expectations",
                "Brand and service standards",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-ink-soft">
                  <div className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-dark" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Comparison table */}
        <div className="mt-12">
          <h3 className="mb-4 text-lg font-medium text-ink">
            Dedicated Staffing or Managed Hospitality Services?
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="border-b border-line">
                  <th className="py-3 pr-6 text-left font-semibold text-ink">Capability</th>
                  <th className="py-3 pr-6 text-left font-semibold text-ink">Dedicated Staffing</th>
                  <th className="py-3 text-left font-semibold text-ink">Managed Services</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {[
                  ["What you purchase", "Dedicated workforce capacity", "Managed operational coverage"],
                  ["Daily supervision", "Your business", "Guest Squad"],
                  ["Personnel allocation", "Assigned professionals", "Shared or dedicated teams"],
                  ["Operational priorities", "Customer-directed", "Agreed service scope"],
                  ["Employment and HR", "Guest Squad", "Guest Squad"],
                ].map(([cap, staffing, managed]) => (
                  <tr key={cap}>
                    <td className="py-3 pr-6 font-medium text-ink">{cap}</td>
                    <td className="py-3 pr-6 text-ink-soft">{staffing}</td>
                    <td className="py-3 text-ink-soft">{managed}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-ink-soft">
            If you prefer Guest Squad to manage an entire hospitality function rather than supervise individual team members yourself, explore our managed hospitality services:{" "}
            <Link href="/services/hotel-answering-service" className="text-gold-dark underline underline-offset-2 hover:text-gold">Hotel Answering Service</Link>,{" "}
            <Link href="/services/central-reservations" className="text-gold-dark underline underline-offset-2 hover:text-gold">Central Reservations Desk</Link>, or{" "}
            <Link href="/services/vacation-rental-answering-service" className="text-gold-dark underline underline-offset-2 hover:text-gold">Vacation Rental Answering Service</Link>.
          </p>
        </div>
      </Section>

      {/* Business outcomes */}
      <Section>
        <SectionHeading
          eyebrow="Business outcomes"
          title="Benefits of Remote Hospitality Staffing"
          description="Dedicated remote hospitality staffing helps your business extend operational capacity while retaining control over service standards, workflows and daily priorities."
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {OUTCOMES.map(({ icon: Icon, title, description }) => (
            <div key={title} className="flex gap-4">
              <div className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-surface">
                <Icon className="h-4 w-4 text-gold-dark" />
              </div>
              <div>
                <h3 className="mb-1 text-base font-semibold text-ink">{title}</h3>
                <p className="text-sm leading-relaxed text-ink-soft">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Engagement models */}
      <Section surface>
        <SectionHeading
          eyebrow="Engagement models"
          title="Part-Time, Full-Time & Dedicated Hospitality Teams"
          description="Choose a staffing arrangement based on your operational requirements, workload, working hours and experience needs."
          align="center"
        />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {ARRANGEMENTS.map(({ name, headline, description, features, featured }) => (
            <div
              key={name}
              className={`rounded-2xl border p-8 ${featured ? "border-gold bg-surface" : "border-line bg-paper"}`}
            >
              {featured && (
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
                  Most popular
                </p>
              )}
              <p className="mb-1 text-sm font-semibold uppercase tracking-[0.12em] text-ink-muted">{name}</p>
              <h3 className="mb-3 text-xl font-medium text-ink">{headline}</h3>
              <p className="mb-6 text-sm leading-relaxed text-ink-soft">{description}</p>
              <ul className="mb-8 space-y-2">
                {features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-ink-soft">
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href={SITE.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex w-full items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-opacity hover:opacity-90 ${
                  featured ? "bg-gold text-ink" : "border border-line text-ink hover:bg-surface"
                }`}
              >
                Get a Staffing Quote
              </Link>
            </div>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-ink-soft">
          Pricing is based on the role, experience level, working hours and operational requirements.{" "}
          <Link
            href={SITE.calendlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-gold-dark underline underline-offset-2 hover:text-gold"
          >
            Tell us what your business needs
          </Link>{" "}
          and we will prepare a dedicated staffing proposal.
        </p>
      </Section>

      {/* Technology */}
      <PlatformLogos
        heading="Hospitality Software, PMS & OTA Platforms"
        description="Your dedicated team members work within the property management, booking, communication and operational systems your business already uses. You define system access, permissions and workflows. Guest Squad supports role-specific training and onboarding."
        pmsFirst
      />

      {/* Recruitment & onboarding */}
      <Section surface>
        <SectionHeading
          eyebrow="Recruitment & onboarding"
          title="Our Hospitality Recruitment & Onboarding Process"
          description="A straightforward staffing process built around your operational requirements, candidate preferences and existing systems."
        />
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(({ step, title, description }) => (
            <div key={step}>
              <p className="mb-3 text-3xl font-light text-gold-dark opacity-60">{step}</p>
              <h3 className="mb-2 text-base font-semibold text-ink">{title}</h3>
              <p className="text-sm leading-relaxed text-ink-soft">{description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Customer reviews — compact strip */}
      <Section id="reviews">
        <div className="flex flex-col items-center gap-4 py-4 text-center sm:flex-row sm:justify-center sm:text-left">
          <div className="flex -space-x-1.5">
            {["GM", "OP", "MG", "OW"].map((initials) => (
              <div
                key={initials}
                className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-paper bg-gold-dark/20 text-[9px] font-semibold text-gold-dark"
              >
                {initials}
              </div>
            ))}
          </div>
          <p className="text-sm text-ink-soft">
            Trusted by independent hotel and vacation rental operators —{" "}
            <a
              href="https://www.trustpilot.com/review/guestsquad.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-ink underline underline-offset-2 hover:text-gold-dark"
            >
              see what they say on Trustpilot
            </a>
          </p>
        </div>
      </Section>

      {/* FAQ */}
      <Section surface id="guides">
        <div className="grid gap-10 lg:grid-cols-[1fr_320px] lg:items-start">
          <div>
            <SectionHeading
              eyebrow="Frequently asked questions"
              title="Frequently Asked Questions About Remote Hospitality Staffing"
            />
            <div className="mt-8">
              <FaqAccordion items={FAQS} defaultOpenCount={1} />
            </div>
          </div>
          <div className="lg:sticky lg:top-24">
            <div className="rounded-2xl border border-line bg-paper p-8">
              <h3 className="mb-3 text-lg font-medium text-ink">Ready to build your remote team?</h3>
              <p className="mb-6 text-sm leading-relaxed text-ink-soft">
                Tell us the role you need and we&apos;ll prepare a dedicated staffing proposal — no commitment required.
              </p>
              <StaffingInquiryButton ctaLocation="sidebar" className="w-full" />
              <p className="mt-4 text-center text-xs text-ink-muted">30-minute call · No obligation</p>
            </div>
            <div className="mt-6 rounded-xl border border-line bg-paper p-6">
              <p className="mb-3 text-sm font-semibold text-ink">Related services</p>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/services/back-office-operations" className="text-gold-dark underline underline-offset-2 hover:text-gold">
                    Hotel Back Office Operations
                  </Link>
                </li>
                <li>
                  <Link href="/services/after-hours-support" className="text-gold-dark underline underline-offset-2 hover:text-gold">
                    After-Hours Support
                  </Link>
                </li>
                <li>
                  <Link href="/services/airbnb-guest-support" className="text-gold-dark underline underline-offset-2 hover:text-gold">
                    Airbnb Guest Support
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* Final CTA */}
      <section className="bg-ink py-20">
        <div className="container text-center">
          <h2 className="text-3xl font-medium text-paper md:text-4xl">
            Build Your Dedicated Remote Hospitality Team
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-paper/70">
            From a single reservations agent to a complete remote operations team, find
            hospitality-trained professionals aligned with your business requirements.
          </p>
          <div className="mt-8">
            <StaffingInquiryButton ctaLocation="final-cta" size="lg" />
          </div>
          <p className="mt-5 text-sm text-paper/50">Your team. Your processes. Our people.</p>
        </div>
      </section>
    </>
  );
}
