export const dynamic = "force-dynamic";

import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Section, SectionHeading } from "@/components/site/section";
import { CoverageReviewButton } from "@/components/site/coverage-review-button";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { JsonLd } from "@/components/site/json-ld";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { ServicePageViewTracker } from "@/components/site/service-page-view-tracker";
import { serviceSchema, webPageSchema, breadcrumbSchema, buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site-data";

const PATH = "/services/back-office-operations";
const OG_IMAGE = `${SITE.url}/brand-assets/back-office-operations-og.jpg`;

export const metadata: Metadata = buildMetadata({
  title: "Hotel Back Office Services & Remote Night Audit Support",
  description:
    "Outsource hotel back office operations, night audits, PMS reconciliation, OTA payout checks and billing support to a trained remote hospitality team.",
  path: PATH,
  ogImage: OG_IMAGE,
  ogImageAlt: "Guest Squad — Hotel Back Office Services and Remote Night Audit Support.",
});

const FAQS = [
  {
    q: "Can a hotel night audit be performed remotely?",
    a: "Yes, where the property uses a compatible PMS and grants appropriate permissions. Guest Squad performs agreed night audit procedures remotely while the hotel retains responsibility for required on-site operations.",
  },
  {
    q: "Can Guest Squad reconcile Booking.com and Expedia payments without replacing our accountant?",
    a: "Yes. We match agreed OTA payout and commission records against PMS reservations and settlement records, document discrepancies and report findings to your existing finance team.",
  },
  {
    q: "How much does hotel back office outsourcing cost?",
    a: "Pricing depends on property count, systems, coverage requirements, transaction volumes and agreed responsibilities. Guest Squad provides a written proposal before onboarding.",
  },
];

export default function BackOfficeOperationsPage() {
  return (
    <>
      <ServicePageViewTracker serviceName="back-office-operations" />
      <JsonLd
        data={[
          {
            ...serviceSchema({
              name: "Hotel Back Office Services",
              serviceType: "Hotel Back Office Operations",
              description:
                "Guest Squad provides outsourced hotel back office services, remote night audit support and financial reconciliation for independent hotels and hotel groups, working within existing PMS, OTA extranets and approved financial procedures.",
              path: PATH,
              audienceTypes: ["Independent Hotel", "Boutique Hotel", "Hotel Group"],
              subjectOf: [
                { "@id": "https://guestsquad.com/resources/after-hours-hotel-support-checklist#article" },
              ],
            }),
            category: "Hotel Back Office Outsourcing",
            availableChannel: {
              "@type": "ServiceChannel",
              name: "Book a Back Office Review",
              serviceUrl: `${SITE.url}/contact`,
            },
          },
          webPageSchema({
            name: "Hotel Back Office Services & Remote Night Audit Support",
            description:
              "Outsource hotel back office operations, night audits, PMS reconciliation, OTA payout checks and billing support to a trained remote hospitality team.",
            path: PATH,
            primaryImageUrl: OG_IMAGE,
            primaryImageAlt: "Guest Squad — Hotel Back Office Services and Remote Night Audit Support.",
            dateModified: "2026-12-14",
            mainEntityId: `${SITE.url}${PATH}#service`,
            inLanguage: "en",
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: "Night Audit & Back Office", path: PATH },
          ]),
        ]}
      />

      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "Night Audit & Back Office", path: PATH },
        ]}
      />

      {/* HERO */}
      <section className="border-b border-line bg-paper">
        <div className="container grid gap-10 py-16 md:grid-cols-2 md:items-center md:py-20">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              Managed Hotel Back Office Operations
            </p>
            <h1 className="text-4xl font-medium leading-[1.08] tracking-tight text-ink md:text-5xl">
              Hotel Back Office Services and Night Audit Support
            </h1>
            <p className="mt-5 text-base font-medium leading-snug text-ink">
              Guest Squad provides outsourced hotel back office services, remote night audit support and financial reconciliation for independent hotels and hotel groups.
            </p>
            <p className="mt-3 text-base leading-relaxed text-ink-soft">
              Our trained team works within your existing PMS, OTA extranets and approved financial procedures to identify billing discrepancies, reconcile payments and deliver actionable reports to your finance team.
            </p>
            <ul className="mt-5 flex flex-col gap-2">
              {[
                "Remote night audit and PMS day-end close",
                "OTA payout and commission reconciliation",
                "Billing discrepancy identification",
                "Financial exception reporting",
              ].map((b) => (
                <li key={b} className="flex items-start gap-2.5 text-sm text-ink-soft">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-dark" />
                  {b}
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <CoverageReviewButton variant="gold" size="lg" ctaLocation="backoffice_hero">
                Book a Back Office Review
              </CoverageReviewButton>
            </div>
            <p className="mt-5 text-sm text-ink-muted">Your systems. Your financial controls. Our operational support.</p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-line">
            <Image
              src="/hotel-back-office-operations-hero.webp"
              alt="Hotel back office specialist reviewing night audit reports and financial reconciliation records."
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
            { title: "Hospitality-Trained Operations Team", note: "Experienced in hotel PMS and OTA financial workflows" },
            { title: "Property-Specific Financial Procedures", note: "Configured to your audit steps, correction rules and thresholds" },
            { title: "Controlled Systems Access", note: "Named accounts, minimum permissions, revocable at any time" },
            { title: "Actionable Exception Reporting", note: "Reports your finance team can act on, not raw data exports" },
          ].map((p) => (
            <div key={p.title}>
              <p className="text-sm font-semibold text-paper">{p.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-paper/50">{p.note}</p>
            </div>
          ))}
        </div>
      </div>

      {/* SUPPORTED SYSTEMS */}
      <Section id="systems">
        <SectionHeading
          eyebrow="Supported Systems"
          title="Hotel Back Office Support Within Your Existing Systems"
        />
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-soft">
          Guest Squad works within compatible hotel systems without requiring hotels to replace their existing software. Access and procedures are confirmed during onboarding.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {["Cloudbeds", "Mews", "OPERA", "Hotelogix", "Stayntouch", "SiteMinder", "Booking.com", "Expedia", "Airbnb", "Payment processor portals"].map((s) => (
            <span key={s} className="rounded border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink-soft">
              {s}
            </span>
          ))}
        </div>
        <p className="mt-4 text-xs text-ink-muted">System compatibility confirmed during onboarding. Guest Squad is not an official integration partner of any listed platform.</p>
      </Section>

      {/* CAPABILITIES */}
      <Section surface id="back-office">
        <SectionHeading
          eyebrow="Core Capabilities"
          title="Outsourced Hotel Back Office Services"
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              label: "Remote Hotel Night Audit",
              body: "Complete agreed PMS day-end procedures, room and tax posting, folio balancing and business-date rollover within the property's scheduled audit window.",
            },
            {
              label: "PMS and Folio Reconciliation",
              body: "Review guest folios, room charges, taxes, deposits, no-shows, cancellations and approved billing corrections.",
            },
            {
              label: "OTA Payment Reconciliation",
              body: "Match Booking.com, Expedia and Airbnb payout reports against PMS reservations and settlement records, identifying missing, short or duplicate payments.",
            },
            {
              label: "Commission and Settlement Verification",
              body: "Review OTA commission statements and payment processor settlements against expected amounts.",
            },
            {
              label: "Hotel Billing Administration",
              body: "Investigate guest billing inquiries, corporate account discrepancies and incorrect or duplicate charges. Prepare findings and approved corrections.",
            },
            {
              label: "Rate Parity and Exception Reporting",
              body: "Compare agreed public OTA and direct-booking rates, document discrepancies and provide actionable reports to designated finance or revenue contacts.",
            },
          ].map((item) => (
            <div key={item.label} className="rounded-lg border border-line bg-paper p-6">
              <h3 className="text-sm font-semibold text-ink">{item.label}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* NIGHT AUDIT SECTION */}
      <span id="what-is-night-audit" className="sr-only" />
      <Section id="night-audit">
        <SectionHeading
          eyebrow="Night Audit Support"
          title="Remote Hotel Night Audit Support"
        />
        <div className="mt-5 max-w-2xl space-y-3 text-sm leading-relaxed text-ink-soft">
          <p>
            Night audit is the daily operational accounting close performed within the property&apos;s PMS and agreed procedures. It ends the hotel&apos;s business day — posting room charges and taxes, balancing payments, reviewing no-shows and rolling the system to the next date. Night audit support moves the accounting part of this shift to a trained remote team working within your property&apos;s procedures.
          </p>
          <p>Remote night audit support does not replace required physical security, emergency response or on-site staffing.</p>
        </div>
        <div className="mt-7 grid gap-3 sm:grid-cols-5">
          {[
            { step: "01", label: "Review guest folios, outstanding postings and incorrect room rates" },
            { step: "02", label: "Verify room charges, taxes, unapplied deposits and payment records" },
            { step: "03", label: "Balance cash and card totals against day postings; review no-shows and cancellations" },
            { step: "04", label: "Complete authorized corrections and day-end close" },
            { step: "05", label: "Deliver an exception report to the morning team" },
          ].map((s) => (
            <div key={s.step} className="rounded-lg border border-line bg-paper p-5">
              <p className="text-xs font-medium text-ink-muted">{s.step}</p>
              <p className="mt-2 text-sm text-ink-soft leading-snug">{s.label}</p>
            </div>
          ))}
        </div>
        <div className="mt-5 max-w-2xl rounded-lg border border-line bg-surface px-6 py-5">
          <p className="text-sm text-ink-soft">
            <span className="font-medium text-ink">Illustrative scenario.</span>{" "}
            During the overnight run, a departing guest&apos;s folio shows a minibar charge that was never posted. It is added under your posting rules, and the folio is correct before checkout instead of becoming a dispute after the guest has left.
          </p>
        </div>
      </Section>

      {/* RECONCILIATION WALKTHROUGH */}
      <Section surface id="reconciliation-walkthrough">
        <SectionHeading
          eyebrow="How Reconciliation Works"
          title="Hotel and OTA Payment Reconciliation"
        />
        <div className="mt-8 grid gap-4 md:grid-cols-5">
          {[
            {
              step: "01",
              label: "Retrieve Payout and Commission Reports",
              body: "Booking.com, Expedia and Airbnb payout statements and commission summaries downloaded from each extranet on the agreed schedule — daily or weekly.",
            },
            {
              step: "02",
              label: "Match Reservations and Folios",
              body: "Each payout line is matched to a PMS booking by confirmation number, dates and room type. Amount paid is compared to amount expected after commissions.",
            },
            {
              step: "03",
              label: "Verify Payment Settlements",
              body: "Card settlements from your payment processor are matched against the PMS to confirm that what was charged to guests reached your account.",
            },
            {
              step: "04",
              label: "Identify Financial Exceptions",
              body: "Missing payments, short payouts, duplicate commissions and unreconciled bookings are listed in an exceptions log with booking references, amounts and platform.",
            },
            {
              step: "05",
              label: "Report to Your Finance Team",
              body: "The exceptions report goes to your finance contact or controller by email on the agreed schedule — an actionable list, not a raw data export.",
            },
          ].map((item) => (
            <div key={item.step} className="rounded-lg border border-line bg-paper p-5">
              <p className="text-2xl font-light text-ink-muted">{item.step}</p>
              <h3 className="mt-3 text-sm font-semibold text-ink">{item.label}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-5 rounded-lg border border-line bg-surface px-6 py-4 max-w-2xl">
          <p className="text-sm text-ink-soft">
            <span className="font-medium text-ink">Illustrative scenario.</span>{" "}
            An Expedia payout for a group booking arrives short of the expected amount. Daily reconciliation catches it, records the booking reference and payout detail, and flags it to your finance contact the next morning, so it doesn&apos;t sit unnoticed until month-end.
          </p>
        </div>
        <p className="mt-4 max-w-2xl text-xs text-ink-muted">Guest Squad identifies and documents discrepancies. Actual recovery, OTA disputes and financial decisions remain with the authorized hotel team.</p>
      </Section>

      {/* MID-PAGE CTA */}
      <div className="bg-ink">
        <div className="container flex flex-col items-start justify-between gap-5 py-10 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-medium text-paper">Identify Billing Errors and Payout Gaps Before Month-End</h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-paper/60">
              Reduce the daily reconciliation workload on your hotel team and surface financial discrepancies earlier through structured reviews and actionable reporting.
            </p>
          </div>
          <div className="shrink-0">
            <CoverageReviewButton variant="gold" size="sm" ctaLocation="backoffice_mid_cta">
              Book a Back Office Review
            </CoverageReviewButton>
          </div>
        </div>
      </div>

      {/* SAMPLE REPORT */}
      <Section id="exception-report">
        <SectionHeading
          eyebrow="Financial Exception Reporting"
          title="What Your Hotel Finance Team Receives"
        />
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-soft">
          Each report includes booking references, folio numbers, expected amounts, received amounts, differences, actions taken and responsible contacts. Variances are not necessarily realized savings or recoverable revenue.
        </p>
        <div className="mt-6 max-w-2xl rounded-lg border border-line bg-paper overflow-hidden">
          <div className="bg-surface px-5 py-3 border-b border-line flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-ink-muted">Financial Exception Report</p>
            <span className="rounded bg-gold-dark/10 px-2 py-0.5 text-xs font-medium text-gold-dark">Illustrative Sample — Not Actual Client Data</span>
          </div>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-line bg-surface/50">
                <th className="px-5 py-3 text-left text-xs font-semibold text-ink-muted">Exception</th>
                <th className="px-5 py-3 text-right text-xs font-semibold text-ink-muted">Variance</th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-ink-muted">Status</th>
              </tr>
            </thead>
            <tbody>
              {[
                { exception: "Expedia payout shortfall", variance: "$125", status: "Escalated", statusClass: "text-amber-600" },
                { exception: "Unposted folio charge", variance: "$45", status: "Corrected", statusClass: "text-green-700" },
                { exception: "Commission difference", variance: "$52", status: "Review", statusClass: "text-blue-600" },
                { exception: "Duplicate posting", variance: "$25", status: "Corrected", statusClass: "text-green-700" },
              ].map((row, i) => (
                <tr key={i} className="border-b border-line last:border-0">
                  <td className="px-5 py-3 text-ink-soft">{row.exception}</td>
                  <td className="px-5 py-3 text-right font-medium text-ink">{row.variance}</td>
                  <td className={`px-5 py-3 text-xs font-semibold ${row.statusClass}`}>{row.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-8 max-w-2xl space-y-3 text-sm leading-relaxed text-ink-soft">
          <p>
            Our managed back office services help hotel owners and finance teams identify potential revenue leakage earlier, reduce repetitive reconciliation work and maintain consistent financial visibility across individual properties or hotel portfolios. We work alongside your existing accountant or controller, rather than replacing them.
          </p>
        </div>
        <div className="mt-6 rounded-lg border border-line bg-surface px-6 py-5 max-w-2xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">Operational performance indicators</p>
          <div className="grid grid-cols-2 gap-x-6 gap-y-2">
            {["Night audit completion", "Reconciliation completion", "Reporting timeliness", "Outstanding exceptions"].map((item) => (
              <div key={item} className="flex items-center gap-2 text-sm text-ink-soft">
                <span className="text-green-600">⊙</span> {item}
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-ink-muted">Performance indicators are agreed during onboarding based on your service scope.</p>
        </div>
      </Section>

      {/* GOVERNANCE */}
      <span id="who-its-for" className="sr-only" />
      <Section surface id="handle-escalate">
        <SectionHeading
          eyebrow="Financial Controls"
          title="Financial Controls, Permissions and Escalation"
        />
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <div className="rounded-lg border border-line bg-paper p-6">
            <h3 className="text-sm font-semibold text-ink mb-4">Guest Squad handles</h3>
            <ul className="flex flex-col gap-2.5">
              {[
                "Agreed daily audit procedures",
                "PMS and OTA record reconciliation",
                "Approved billing corrections",
                "Settlement and commission checks",
                "Exception documentation and reporting",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-ink-soft">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-dark" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-line bg-paper p-6">
            <h3 className="text-sm font-semibold text-ink mb-4">Your finance team retains</h3>
            <ul className="flex flex-col gap-2.5">
              {[
                "Financial approval authority",
                "Payments and movement of funds",
                "Refunds and write-offs",
                "OTA disputes and recovery decisions",
                "Statutory accounting and tax responsibilities",
                "Property financial policies",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-ink-soft">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink-muted/40" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-5 max-w-2xl rounded-lg border border-line bg-surface px-6 py-5">
          <p className="text-sm font-medium text-ink mb-1">Data access and security</p>
          <p className="text-sm text-ink-soft">
            We use named accounts with the minimum permissions the work requires, never shared passwords. Credentials are authorized, documented and revocable. We do not process payments or move funds. You can review and remove our access in your own systems at any time.
          </p>
        </div>
      </Section>

      {/* OVERNIGHT COVERAGE */}
      <Section id="with-after-hours">
        <SectionHeading
          eyebrow="Complete Overnight Coverage"
          title="Combine Night Audit With Overnight Guest Support"
        />
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-soft">
          Night audit is the accounting side of the overnight shift. The guest side — late arrivals, calls and messages after midnight — is a separate operational requirement.
        </p>
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              label: "After-Hours Hotel Support",
              body: "Live coverage for guest calls, messages and late arrivals while the accounting close runs in the background.",
              href: "/services/after-hours-support",
              linkLabel: "After-hours support →",
            },
            {
              label: "Hotel Answering Service",
              body: "Live call answering in your hotel's name for front desk overflow, overnight calls and direct booking inquiries.",
              href: "/services/hotel-answering-service",
              linkLabel: "Hotel answering service →",
            },
            {
              label: "Central Reservations",
              body: "For hotel groups requiring shared reservations support across multiple properties alongside back office operations.",
              href: "/services/central-reservations",
              linkLabel: "Central reservations →",
            },
          ].map((item) => (
            <div key={item.label} className="rounded-lg border border-line bg-paper p-6">
              <h3 className="text-sm font-semibold text-ink">{item.label}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.body}</p>
              <Link href={item.href} className="mt-2 inline-block text-xs text-gold-dark underline underline-offset-2 hover:text-gold">
                {item.linkLabel}
              </Link>
            </div>
          ))}
        </div>
      </Section>

      {/* TRUSTPILOT STRIP */}
      <div className="border-t border-line bg-paper">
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
      <Section surface id="pricing">
        <div className="mb-10">
          <h2 className="text-2xl font-medium text-ink">Getting Started With Guest Squad</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-soft">Night audit support and back office operations scoped to your property count, PMS and financial procedures. Every engagement starts with a written proposal before anything begins.</p>
        </div>
        <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
          <div className="rounded-lg border border-line bg-paper p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Property-Based Pricing</p>
            <h3 className="mt-3 text-xl font-medium text-ink">Hotel Back Office Support Pricing</h3>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              Pricing depends on property count, systems, coverage requirements, transaction volumes and agreed responsibilities. Guest Squad provides a written proposal before onboarding.
            </p>
            <div className="mt-5 border-t border-line pt-5">
              <ul className="flex flex-col gap-2">
                {[
                  "Night audit close 7 nights a week",
                  "PMS reconciliation and folio review",
                  "OTA payout matching and billing error checks",
                  "Commission and settlement verification",
                  "Exception reporting to your finance team",
                  "Written proposal before onboarding",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-ink-soft">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-dark" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-5 border-t border-line pt-5">
              <CoverageReviewButton variant="gold" ctaLocation="backoffice_pricing_cta" className="w-full justify-center">
                Book a Back Office Review
              </CoverageReviewButton>
              <p className="mt-3 text-xs text-ink-muted">Written proposal before onboarding · Month-to-month · No obligation to continue</p>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <div className="rounded-lg border border-line bg-paper p-7">
              <h3 className="text-sm font-semibold text-ink mb-3">What shapes your pricing:</h3>
              <ul className="flex flex-col gap-2.5">
                {[
                  "Property count and PMS instances",
                  "Night audit coverage requirements",
                  "OTA booking and transaction volumes",
                  "Reconciliation and billing scope",
                  "Reporting frequency",
                  "Shared or dedicated staffing",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-ink-soft">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink-muted/50" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-lg border border-line bg-paper p-6" id="how-it-works">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark mb-4">From Scope Review to Live Operations</h3>
              <div className="flex flex-col divide-y divide-line">
                {[
                  { step: "01", title: "Review Scope and Systems", note: "Properties, PMS, OTA extranets, tasks required and finance contacts." },
                  { step: "02", title: "Configure Access and Financial Procedures", note: "Named accounts, minimum permissions, correction rules and exception thresholds." },
                  { step: "03", title: "Validate Workflows and Go Live", note: "First runs reviewed together, reports agreed and coverage activated." },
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
      <Section id="faq">
        <div className="grid gap-10 lg:grid-cols-[1fr_320px] lg:items-start">
          <div className="rounded-lg border border-line bg-paper p-7">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Questions</p>
            <h2 className="text-2xl font-medium text-ink">Night audit and back office questions, answered.</h2>
            <div className="mt-6">
              <FaqAccordion items={FAQS} defaultOpenCount={3} />
            </div>
          </div>
          <div className="h-fit rounded-lg border border-line bg-paper p-7 lg:sticky lg:top-8">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.15em] text-gold-dark">Related Services</p>
            <div className="flex flex-col gap-2 mt-3">
              <Link href="/services/after-hours-support" className="text-sm text-gold-dark underline underline-offset-2 hover:text-gold">After-hours hotel front desk support</Link>
              <Link href="/services/hotel-answering-service" className="text-sm text-gold-dark underline underline-offset-2 hover:text-gold">Hotel answering service</Link>
              <Link href="/services/central-reservations" className="text-sm text-gold-dark underline underline-offset-2 hover:text-gold">Central Reservations Desk</Link>
              <Link href="/services/reservation-support" className="text-sm text-gold-dark underline underline-offset-2 hover:text-gold">Hotel reservation support</Link>
              <Link href="/services/dedicated-staffing" className="text-sm text-gold-dark underline underline-offset-2 hover:text-gold">Dedicated staffing</Link>
            </div>
            <div className="mt-6 border-t border-line pt-5" id="guides">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">Related Guide</p>
              <Link href="/resources/after-hours-hotel-support-checklist" className="text-sm text-gold-dark underline underline-offset-2 hover:text-gold">
                After-hours hotel support checklist →
              </Link>
            </div>
          </div>
        </div>
      </Section>

      <section className="border-t border-line bg-ink">
        <div className="container py-16 text-center md:py-20">
          <h2 className="text-3xl font-medium text-paper md:text-4xl">Outsource Your Hotel Back Office Operations</h2>
          <p className="mt-4 mx-auto max-w-xl text-base leading-relaxed text-paper/60">
            Give your finance and operations teams additional execution capacity while retaining control of your financial decisions, systems and property procedures.
          </p>
          <div className="mt-8">
            <CoverageReviewButton variant="gold" size="lg" ctaLocation="backoffice_final_cta">
              Book a Back Office Review
            </CoverageReviewButton>
          </div>
        </div>
      </section>
    </>
  );
}
