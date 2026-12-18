export const dynamic = "force-dynamic";

import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Section, SectionHeading } from "@/components/site/section";
import { CtaSection } from "@/components/site/cta-section";
import { CoverageReviewButton } from "@/components/site/coverage-review-button";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { JsonLd } from "@/components/site/json-ld";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { ServicePageViewTracker } from "@/components/site/service-page-view-tracker";
import { serviceSchema, webPageSchema, breadcrumbSchema, buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site-data";

const PATH = "/services/airbnb-guest-support";
const OG_IMAGE = `${SITE.url}/brand-assets/airbnb-guest-support-og.jpg`;

export const metadata: Metadata = buildMetadata({
  title: "Airbnb Guest Services & 24/7 Guest Support for Hosts",
  description:
    "Managed Airbnb guest support for hosts and property managers. Outsource guest messaging, booking inquiries, check-in assistance and overnight coverage.",
  path: PATH,
  ogImage: OG_IMAGE,
  ogImageAlt: "Guest Squad — Airbnb Guest Services, 24/7 managed guest communication for hosts.",
});

const FAQS = [
  {
    q: "Can I outsource Airbnb guest messaging without hiring a full-service co-host?",
    a: "Yes. Guest Squad provides managed Airbnb guest communication within an agreed scope while you retain ownership of your listings and control of your property management decisions.",
  },
  {
    q: "Can Guest Squad work through my existing Airbnb inbox or PMS?",
    a: "Yes, subject to system compatibility and authorized access. We confirm supported workflows and permissions during onboarding.",
  },
  {
    q: "How much does Airbnb guest messaging support cost?",
    a: "Pricing depends on listing count, coverage hours, message volume and operational responsibilities. Guest Squad provides a written proposal tailored to your requirements.",
  },
];

export default function AirbnbGuestSupportPage() {
  return (
    <>
      <ServicePageViewTracker serviceName="airbnb-guest-support" />
      <JsonLd
        data={[
          serviceSchema({
            name: "Airbnb Guest Services",
            serviceType: "Managed Airbnb Guest Communication",
            description:
              "Guest Squad provides a managed Airbnb guest communication service for hosts and property managers including guest messaging, booking inquiry handling, check-in assistance, in-stay support and post-stay communication within agreed procedures.",
            path: PATH,
            audienceTypes: ["Airbnb Host", "Short-Term Rental Operator", "Vacation Rental Property Manager"],
          }),
          webPageSchema({
            name: "Airbnb Guest Services & 24/7 Guest Support for Hosts",
            description:
              "Managed Airbnb guest support for hosts and property managers. Outsource guest messaging, booking inquiries, check-in assistance and overnight coverage.",
            path: PATH,
            primaryImageUrl: OG_IMAGE,
            primaryImageAlt: "Guest Squad — Airbnb Guest Services, 24/7 managed guest communication for hosts.",
            dateModified: "2026-12-14",
            mainEntityId: `${SITE.url}${PATH}#service`,
            inLanguage: "en",
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: "Airbnb Guest Services", path: PATH },
          ]),
        ]}
      />

      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "Airbnb Guest Services", path: PATH },
        ]}
      />

      {/* HERO */}
      <section className="border-b border-line bg-paper">
        <div className="container grid gap-10 py-16 md:grid-cols-2 md:items-center md:py-20">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              Managed Airbnb Guest Communication
            </p>
            <h1 className="text-4xl font-medium leading-[1.08] tracking-tight text-ink md:text-5xl">
              Airbnb Guest Services for Hosts and Property Managers
            </h1>
            <p className="mt-5 text-base leading-relaxed text-ink-soft">
              Guest Squad provides a managed Airbnb guest communication service for hosts, co-hosts and short-term rental property managers — covering guest messages, booking inquiries, check-in assistance and in-stay requests using your existing systems, listing-specific instructions and approved procedures.
            </p>
            <ul className="mt-5 flex flex-col gap-2">
              {[
                "Live human Airbnb guest messaging",
                "Overnight, overflow and 24/7 coverage",
                "Listing-specific guest communication",
                "Managed support without full property management",
              ].map((b) => (
                <li key={b} className="flex items-start gap-2.5 text-sm text-ink-soft">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-dark" />
                  {b}
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <CoverageReviewButton variant="gold" size="lg" ctaLocation="airbnb_hero">
                Get a Coverage Quote
              </CoverageReviewButton>
            </div>
            <p className="mt-5 text-sm text-ink-muted">Your listings. Your brand. Your guest support team.</p>
            <p className="mt-3 text-xs text-ink-soft">
              Need phone answering alongside messaging?{" "}
              <Link href="/services/vacation-rental-answering-service" className="text-gold-dark underline underline-offset-2 hover:text-gold">
                Vacation Rental Answering Service →
              </Link>
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-line">
            <Image
              src="/airbnb-guest-messaging-hero.webp"
              alt="Host managing Airbnb guest messages on laptop — inquiry about late check-in handled promptly."
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* REASSURANCE STRIP */}
      <div className="border-b border-line bg-ink">
        <div className="container grid grid-cols-2 gap-5 py-7 md:grid-cols-4">
          {[
            { title: "Hospitality-Trained Agents", note: "Trained in guest communication and STR operations" },
            { title: "Listing-Specific Knowledge", note: "Individual property briefs for every listing" },
            { title: "Flexible Managed Coverage", note: "After-hours, overflow or continuous 24/7" },
            { title: "Host Ownership and Control", note: "You retain your listings and all property decisions" },
          ].map((p) => (
            <div key={p.title}>
              <p className="text-sm font-semibold text-paper">{p.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-paper/50">{p.note}</p>
            </div>
          ))}
        </div>
      </div>

      {/* WHAT IT IS */}
      <Section id="what-it-is">
        <SectionHeading
          eyebrow="Supported Systems"
          title="Airbnb Guest Support Within Your Existing Systems"
        />
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-soft">
          Guest Squad works through compatible property management systems or appropriately authorized Airbnb co-host access, confirmed during onboarding. Access is configured around your existing tools and workflows. Vrbo and direct-booking messaging can be included within your agreed scope, subject to access and channel confirmation.{" "}
          <Link href="/services/ota-inbox-management" className="text-gold-dark underline underline-offset-2 hover:text-gold">
            OTA inbox management →
          </Link>
        </p>
        <div className="mt-8 flex flex-wrap gap-2">
          {[
            { name: "Airbnb", ico: "/images/platforms/airbnb.png" },
            { name: "Guesty", ico: "/images/platforms/guesty.ico" },
            { name: "Hostaway", ico: "/images/platforms/hostaway.ico" },
            { name: "OwnerRez", ico: "/images/platforms/ownerrez.ico" },
            { name: "iGMS", ico: "/images/platforms/igms.ico" },
            { name: "Hospitable", ico: null },
            { name: "Lodgify", ico: null },
            { name: "Hostfully", ico: null },
          ].map((p) => (
            <span key={p.name} className="flex items-center gap-1.5 rounded border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink-soft">
              {p.ico && <img src={p.ico} alt="" aria-hidden="true" className="h-3.5 w-3.5 object-contain" />}
              {p.name}
            </span>
          ))}
        </div>
        <p className="mt-4 text-xs text-ink-muted">Subject to compatibility confirmation. Guest Squad is not an official Airbnb integration partner or member of the Airbnb Co-Host Network.</p>
      </Section>

      {/* INCLUDED / CAPABILITIES */}
      <Section surface id="included">
        <SectionHeading
          eyebrow="What We Handle"
          title="Managed Airbnb Guest Messaging and Support"
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              label: "Airbnb Guest Messaging",
              body: "Monitor and respond to guest messages using your listing instructions, approved information and brand voice.",
              href: "/services/guest-messaging",
              linkLabel: "Guest messaging service →",
            },
            {
              label: "Booking Inquiry Support",
              body: "Handle property questions, availability inquiries and authorized reservation workflows.",
              href: "/services/reservation-support",
              linkLabel: "Reservation support →",
            },
            {
              label: "Pre-Arrival Communication",
              body: "Provide arrival guidance, property information, house rules and approved check-in instructions including lockbox codes and access details.",
              href: null,
              linkLabel: null,
            },
            {
              label: "Check-In and Access Assistance",
              body: "Assist with lockboxes, failed access codes, late arrivals and approved remote troubleshooting when guests cannot reach their accommodation.",
              href: null,
              linkLabel: null,
            },
            {
              label: "In-Stay Guest Support",
              body: "Respond to Wi-Fi questions, appliance queries, guest requests and in-stay issues. Document reported problems and coordinate agreed local escalations.",
              href: null,
              linkLabel: null,
            },
            {
              label: "Post-Stay Communication",
              body: "Handle departure messages, approved follow-ups and authorized review responses.",
              href: null,
              linkLabel: null,
            },
          ].map((item) => (
            <div key={item.label} className="rounded-lg border border-line bg-paper p-6">
              <h3 className="text-sm font-semibold text-ink">{item.label}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.body}</p>
              {item.href && (
                <Link href={item.href} className="mt-2 inline-block text-xs text-gold-dark underline underline-offset-2 hover:text-gold">
                  {item.linkLabel}
                </Link>
              )}
            </div>
          ))}
        </div>
      </Section>

      {/* LIFECYCLE */}
      <Section id="guest-lifecycle">
        <SectionHeading
          eyebrow="Guest Communication Lifecycle"
          title="Guest Communication Before, During and After Every Stay"
        />
        <div className="mt-8 grid gap-3 sm:grid-cols-5">
          {[
            { stage: "01", label: "Pre-booking", note: "Inquiry responses, property questions, availability" },
            { stage: "02", label: "Pre-arrival", note: "Arrival instructions, check-in details, house rules" },
            { stage: "03", label: "Check-in", note: "Lockbox codes, access assistance, late arrivals" },
            { stage: "04", label: "During the stay", note: "Wi-Fi, appliances, in-stay requests, escalation" },
            { stage: "05", label: "Post-stay", note: "Departure follow-up, authorized review responses" },
          ].map((s) => (
            <div key={s.stage} className="rounded-lg border border-line bg-paper p-5 text-center">
              <p className="text-xs font-medium text-ink-muted">{s.stage}</p>
              <h3 className="mt-2 text-sm font-semibold text-ink">{s.label}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">{s.note}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* MID-PAGE CTA */}
      <div className="bg-ink">
        <div className="container flex flex-col items-start justify-between gap-5 py-10 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-medium text-paper">Keep Your Airbnb Inbox Covered Without Being on Call</h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-paper/60">
              Reduce your daily messaging workload, keep guest inquiries moving and give guests consistent human support — without handing over your listings or hiring another employee.
            </p>
          </div>
          <div className="shrink-0">
            <CoverageReviewButton variant="gold" size="sm" ctaLocation="airbnb_mid_cta">
              Get a Coverage Quote
            </CoverageReviewButton>
          </div>
        </div>
      </div>

      {/* COVERAGE OPTIONS */}
      <Section surface id="coverage">
        <SectionHeading
          eyebrow="Coverage Options"
          title="Airbnb Guest Messaging Coverage That Fits Your Operation"
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {[
            {
              label: "After-Hours and Weekend Coverage",
              body: "Handle guest messages outside your normal operating hours, including evenings, overnight periods and public holidays.",
            },
            {
              label: "Inbox Overflow Support",
              body: "Extend your capacity during peak periods, back-to-back turnovers and busy booking windows when messages stack up.",
            },
            {
              label: "Continuous 24/7 Guest Communication",
              body: "Maintain agreed Airbnb inbox coverage around the clock across your participating listings and channels.",
            },
          ].map((opt) => (
            <div key={opt.label} className="rounded-lg border border-line bg-paper p-6">
              <h3 className="text-sm font-semibold text-ink">{opt.label}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{opt.body}</p>
            </div>
          ))}
        </div>
        <p className="mt-5 text-sm text-ink-soft">
          Coverage hours, listing count, message volume and operational responsibilities are agreed during scoping.{" "}
          <Link href="/services/after-hours-support" className="text-gold-dark underline underline-offset-2 hover:text-gold">
            After-hours support →
          </Link>
        </p>
      </Section>

      {/* RESPONSE RATE */}
      <Section id="response-rate">
        <SectionHeading
          eyebrow="Response Rate and Superhost"
          title="Support Your Airbnb Response Rate"
        />
        <div className="mt-5 max-w-2xl space-y-4 text-sm leading-relaxed text-ink-soft">
          <p>
            Airbnb measures response rate on first replies to new messages and booking requests within 24 hours, calculated over a rolling 30-day period. Reservation requests require acceptance or decline within 24 hours. Ordinary follow-up messages in an existing conversation do not affect the standard response-rate metric.
          </p>
          <p>
            Superhost status requires at least a 90% response rate alongside other requirements — including stays, cancellation rate and overall rating — assessed quarterly over the preceding 12 months. Guest Squad helps maintain agreed communication coverage across your participating listings but does not guarantee Superhost status, search rankings, review outcomes or booking performance.
          </p>
          <p className="text-xs text-ink-muted">
            Sources:{" "}
            <a href="https://www.airbnb.com/help/article/430" target="_blank" rel="noopener noreferrer" className="text-gold-dark underline underline-offset-2 hover:text-gold">Airbnb response rate requirements</a>
            {" · "}
            <a href="https://www.airbnb.com/help/article/829" target="_blank" rel="noopener noreferrer" className="text-gold-dark underline underline-offset-2 hover:text-gold">Superhost criteria</a>
          </p>
        </div>
      </Section>

      {/* GOVERNANCE */}
      <Section surface id="handle-escalate">
        <SectionHeading
          eyebrow="Operational Governance"
          title="Delegate Guest Communication. Retain Property Control."
        />
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <div className="rounded-lg border border-line bg-paper p-6">
            <h3 className="text-sm font-semibold text-ink mb-4">Guest Squad handles</h3>
            <ul className="flex flex-col gap-2.5">
              {[
                "Guest messages and approved booking inquiries",
                "Arrival, check-in and access communication",
                "Guest issue triage, reporting and approved escalation",
                "Authorized post-stay communication",
                "Interaction records, activity reporting and unresolved issue handovers",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-ink-soft">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-dark" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-line bg-paper p-6">
            <h3 className="text-sm font-semibold text-ink mb-4">You retain control of</h3>
            <ul className="flex flex-col gap-2.5">
              {[
                "Airbnb account and listing ownership",
                "Pricing, payouts and calendar management",
                "Reservation decisions and guest reviews",
                "Refund approvals and Airbnb dispute escalation",
                "Property policies, exceptions and on-site services",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-ink-soft">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink-muted/40" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-5 max-w-2xl space-y-3 text-sm leading-relaxed text-ink-soft">
          <p>
            Access is configured through compatible property management systems or appropriately authorized Airbnb co-host permissions. Calendar and messaging co-host permissions differ from permissions for reservation decisions and guest reviews — access levels are confirmed and documented during onboarding. For more information on co-host access levels, see{" "}
            <a href="https://www.airbnb.com/help/article/1534" target="_blank" rel="noopener noreferrer" className="text-gold-dark underline underline-offset-2 hover:text-gold">Airbnb co-host permissions</a>.
          </p>
          <p>
            Guest Squad can work alongside your existing automated guest messaging tools, handling agreed conversations and operational exceptions requiring human judgment.{" "}
            <Link href="/services/ai-human-escalation" className="text-gold-dark underline underline-offset-2 hover:text-gold">AI-human escalation →</Link>
          </p>
          <p>
            For operators who need a dedicated team trained exclusively on their portfolio, see{" "}
            <Link href="/services/dedicated-staffing" className="text-gold-dark underline underline-offset-2 hover:text-gold">dedicated staffing</Link>
            {" "}as an alternative to hiring and supervising an individual Airbnb virtual assistant.
          </p>
        </div>
      </Section>

      {/* TRUSTPILOT STRIP */}
      <div className="border-t border-line bg-paper" id="who-its-for">
        <div className="container flex items-center justify-center gap-3 py-6">
          <p className="text-sm text-ink-soft">
            Trusted by hospitality and property management operators —{" "}
            <a
              href="https://www.trustpilot.com/review/guestsquad.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-ink underline underline-offset-2 hover:text-gold-dark"
            >
              read our customer reviews on Trustpilot
            </a>
          </p>
        </div>
      </div>

      {/* GETTING STARTED / PRICING */}
      <Section id="pricing">
        <div className="mb-10">
          <h2 className="text-2xl font-medium text-ink">Getting Started With Guest Squad</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-soft">Flexible coverage, straightforward onboarding and pricing tailored to your Airbnb listings and guest communication requirements.</p>
        </div>
        <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
          <div className="rounded-lg border border-line bg-paper p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Listing-Based Pricing</p>
            <h3 className="mt-3 text-xl font-medium text-ink">Airbnb Guest Support Pricing</h3>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              Pricing depends on your listing count, coverage hours, message volume and operational scope. Guest Squad provides a written proposal confirming your agreed coverage and pricing before onboarding begins.
            </p>
            <div className="mt-5 border-t border-line pt-5">
              <ul className="flex flex-col gap-2">
                {[
                  "Coverage aligned to your listing count and message volume",
                  "After-hours, overflow or 24/7 options",
                  "Written proposal before onboarding",
                  "No obligation to continue",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-ink-soft">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-dark" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-5 border-t border-line pt-5">
              <CoverageReviewButton variant="gold" ctaLocation="airbnb_pricing_cta" className="w-full justify-center">
                Get a Coverage Quote
              </CoverageReviewButton>
              <p className="mt-3 text-xs text-ink-muted">Written proposal before onboarding · No obligation to continue</p>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <div className="rounded-lg border border-line bg-paper p-7">
              <h3 className="text-sm font-semibold text-ink mb-3">What shapes your pricing:</h3>
              <ul className="flex flex-col gap-2.5">
                {[
                  "Number of participating listings",
                  "Coverage hours and time zones",
                  "Message volume and channel scope",
                  "Reservation and operational responsibilities",
                  "Shared or dedicated staffing requirements",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-ink-soft">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink-muted/50" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-lg border border-line bg-paper p-6" id="how-it-works">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark mb-4">From Listing Review to Live Coverage</h3>
              <div className="flex flex-col divide-y divide-line">
                {[
                  { step: "01", title: "Listing Review", note: "Properties, house rules, access procedures and escalation contacts." },
                  { step: "02", title: "Systems and Permissions", note: "Inbox access, PMS workflows and authorized co-host permissions." },
                  { step: "03", title: "Training and Go-Live", note: "Agent training, workflow validation and coverage activation." },
                ].map((s) => (
                  <div key={s.step} className="flex items-start gap-4 py-3 first:pt-0 last:pb-0">
                    <p className="text-xs font-medium text-ink-muted w-5 shrink-0 mt-0.5">{s.step}</p>
                    <div>
                      <h4 className="text-sm font-semibold text-ink">{s.title}</h4>
                      <p className="text-xs text-ink-soft mt-0.5">{s.note}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section surface id="faq">
        <div className="grid gap-10 lg:grid-cols-[1fr_320px] lg:items-start">
          <div className="rounded-lg border border-line bg-paper p-7">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Questions</p>
            <h2 className="text-2xl font-medium text-ink">Airbnb guest services questions, answered.</h2>
            <div className="mt-6">
              <FaqAccordion items={FAQS} defaultOpenCount={3} />
            </div>
          </div>
          <div className="h-fit rounded-lg border border-line bg-paper p-7 lg:sticky lg:top-8">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.15em] text-gold-dark">Related Services</p>
            <div className="flex flex-col gap-2 mt-3">
              <Link href="/services/vacation-rental-answering-service" className="text-sm text-gold-dark underline underline-offset-2 hover:text-gold">Vacation rental answering service</Link>
              <Link href="/services/ota-inbox-management" className="text-sm text-gold-dark underline underline-offset-2 hover:text-gold">OTA inbox management</Link>
              <Link href="/services/guest-messaging" className="text-sm text-gold-dark underline underline-offset-2 hover:text-gold">Guest messaging service</Link>
              <Link href="/services/after-hours-support" className="text-sm text-gold-dark underline underline-offset-2 hover:text-gold">After-hours support</Link>
              <Link href="/services/dedicated-staffing" className="text-sm text-gold-dark underline underline-offset-2 hover:text-gold">Dedicated staffing</Link>
            </div>
          </div>
        </div>
      </Section>

      {/* FINAL CTA */}
      <CtaSection
        title="Outsource Your Airbnb Guest Communications"
        description="Keep your listings, systems and property decisions under your control while Guest Squad manages your agreed guest communication workload."
      />
    </>
  );
}
