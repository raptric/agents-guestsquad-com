import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { JsonLd } from "@/components/site/json-ld";
import { buildMetadata, breadcrumbSchema, compactOrganizationSchema } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Terms of Service | Guest Squad Travel",
  description:
    "Review Guest Squad Travel's B2B outsourcing terms, including service scope, client responsibilities, billing, pilot arrangements, confidentiality and liability.",
  path: "/travel/terms-of-service",
  ogImage: "/images/travel/og-travel-home.jpg",
  ogImageAlt: "Guest Squad travel and tourism operations outsourcing.",
});

const webPageJsonLd = {
  "@type": "WebPage",
  "@id": "https://guestsquad.com/travel/terms-of-service#webpage",
  name: "Terms of Service | Guest Squad Travel",
  url: "https://guestsquad.com/travel/terms-of-service",
  description:
    "Terms governing Guest Squad's travel outsourcing services, commercial engagements, service responsibilities, billing, confidentiality and liability.",
  inLanguage: "en",
  isPartOf: { "@id": "https://guestsquad.com/#website" },
  about: { "@id": "https://guestsquad.com/#organization" },
  breadcrumb: { "@id": "https://guestsquad.com/travel/terms-of-service#breadcrumb" },
  dateModified: "2026-12-15",
};

const toc = [
  { id: "description-of-services", label: "1. Description of Services" },
  { id: "service-scope", label: "2. Service Scope & Operational Authorization" },
  { id: "industry-responsibilities", label: "3. Industry-Specific Responsibilities" },
  { id: "delivery-models", label: "4. Managed Operations & Dedicated Staffing" },
  { id: "client-responsibilities", label: "5. Client Responsibilities" },
  { id: "third-party-systems", label: "6. Third-Party Systems & Technology Access" },
  { id: "pilots-and-onboarding", label: "7. Onboarding, Pilots & Controlled Deployment" },
  { id: "service-levels", label: "8. Service Levels & Operational Performance" },
  { id: "billing-and-payments", label: "9. Fees, Billing & Payment Authorization" },
  { id: "billing-disputes", label: "10. Billing Disputes & Chargebacks" },
  { id: "refunds-and-cancellation", label: "11. Refunds & Cancellation" },
  { id: "suspension-and-termination", label: "12. Term, Suspension & Termination" },
  { id: "transition-and-offboarding", label: "13. Transition & Offboarding" },
  { id: "confidentiality", label: "14. Confidentiality" },
  { id: "data-protection", label: "15. Data Protection & Information Security" },
  { id: "intellectual-property", label: "16. Intellectual Property & Operational Documentation" },
  { id: "warranties", label: "17. Disclaimer of Warranties" },
  { id: "limitation-of-liability", label: "18. Limitation of Liability" },
  { id: "indemnification", label: "19. Indemnification" },
  { id: "governing-law", label: "20. Governing Law & Dispute Resolution" },
  { id: "force-majeure", label: "21. Force Majeure" },
  { id: "contractual-precedence", label: "22. Contractual Documents & Order of Precedence" },
  { id: "general-provisions", label: "23. Website Use & General Provisions" },
  { id: "changes-to-terms", label: "24. Changes to These Terms" },
  { id: "contact-information", label: "25. Contact Information" },
];

export default function TravelTermsOfServicePage() {
  return (
    <>
      <JsonLd
        data={[
          compactOrganizationSchema(),
          webPageJsonLd,
          breadcrumbSchema([
            { name: "Travel", path: "/travel" },
            { name: "Terms of Service", path: "/travel/terms-of-service" },
          ]),
        ]}
      />

      <Breadcrumbs
        items={[
          { name: "Travel", path: "/travel" },
          { name: "Terms of Service", path: "/travel/terms-of-service" },
        ]}
      />

      <section className="py-16 md:py-24">
        <div className="container max-w-3xl">
          {/* Label */}
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-gold-dark">
            Legal
          </p>

          {/* H1 */}
          <h1 className="mb-2 text-4xl font-bold tracking-tight text-ink md:text-5xl">
            Terms of Service
          </h1>

          <p className="mb-8 text-sm text-ink-soft">Effective date: December 15, 2026</p>

          {/* Intro */}
          <p className="mb-4 leading-relaxed text-ink-soft">
            These Terms of Service (&ldquo;Terms&rdquo;) govern access to and use of the travel section of the Guest Squad website (the &ldquo;Site&rdquo;) and the travel and tourism outsourcing services (the &ldquo;Services&rdquo;) provided by Raptric LLC, operating as Guest Squad (&ldquo;Guest Squad,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;).
          </p>
          <p className="mb-4 leading-relaxed text-ink-soft">
            Guest Squad provides business-to-business outsourcing services designed to support the customer-facing, commercial and administrative operations of travel and tourism businesses.
          </p>
          <p className="mb-4 leading-relaxed text-ink-soft">
            These Terms apply to use of the Site and, where expressly incorporated into an applicable service agreement, order form, statement of work or pilot agreement, to the contracted Services.
          </p>
          <p className="mb-4 leading-relaxed text-ink-soft">
            Each applicable service agreement, order form, statement of work or pilot agreement accepted by both parties is referred to in these Terms as an &ldquo;Order.&rdquo;
          </p>
          <p className="mb-4 leading-relaxed text-ink-soft">
            Visiting the Site, submitting a general inquiry or requesting a quotation does not by itself establish a paid service engagement or authorize recurring payments.
          </p>
          <p className="mb-10 leading-relaxed text-ink-soft">
            If you enter into an Order on behalf of a company or other legal entity (&ldquo;Client,&rdquo; &ldquo;you,&rdquo; or &ldquo;your&rdquo;), you represent that you have the authority to bind that entity.
          </p>

          {/* Table of Contents */}
          <nav aria-label="Table of contents" className="mb-12 rounded-lg border border-line bg-surface p-6">
            <p className="mb-3 text-sm font-semibold text-ink">Contents</p>
            <ol className="space-y-1">
              {toc.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-sm text-gold-dark underline-offset-2 hover:underline"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          {/* Section 1 */}
          <section id="description-of-services" className="mb-10">
            <h2 className="mb-4 text-2xl font-semibold text-ink">1. Description of Services</h2>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Guest Squad provides outsourced travel operations support, which may include:
            </p>
            <ul className="mb-4 list-disc space-y-1 pl-6 text-ink-soft">
              <li>Travel reservation and booking administration.</li>
              <li>Customer contact center services.</li>
              <li>Traveler and passenger communications.</li>
              <li>Travel sales and quotation assistance.</li>
              <li>Charter and group sales administration.</li>
              <li>After-hours and overnight customer support.</li>
              <li>Seasonal and overflow operational coverage.</li>
              <li>Approved ground transportation dispatch coordination.</li>
              <li>Travel back-office and administrative operations.</li>
              <li>Managed travel operations.</li>
              <li>Dedicated remote staffing.</li>
            </ul>
            <p className="mb-4 leading-relaxed text-ink-soft">Services may be provided to:</p>
            <ul className="mb-4 list-disc space-y-1 pl-6 text-ink-soft">
              <li>Ground transportation companies.</li>
              <li>Travel agencies and travel management companies.</li>
              <li>Tour operators and activity providers.</li>
              <li>Yacht charter companies, marine businesses and cruise operators.</li>
              <li>Airlines and private aviation businesses.</li>
            </ul>
            <p className="mb-4 leading-relaxed text-ink-soft">
              The specific Services, operational responsibilities, coverage arrangements, deliverables and commercial terms applicable to each engagement are defined in the relevant Order.
            </p>
            <p className="leading-relaxed text-ink-soft">
              Information published on the Site describes potential service capabilities and does not independently establish a contractual commitment to provide every listed service.
            </p>
          </section>

          {/* Section 2 */}
          <section id="service-scope" className="mb-10">
            <h2 className="mb-4 text-2xl font-semibold text-ink">2. Service Scope &amp; Operational Authorization</h2>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Guest Squad performs agreed Services within the operational scope, documented procedures, authorization limits and system permissions established with the Client.
            </p>
            <p className="mb-4 leading-relaxed text-ink-soft">
              The Client retains responsibility for its business policies, commercial decisions, customer contracts, regulatory obligations and the delivery of its underlying travel products and services.
            </p>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Guest Squad is not an airline, aircraft operator, maritime operator, tour operator, transportation carrier, independent travel agency or independent charter brokerage.
            </p>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Unless separately agreed in writing and supported by appropriate legal authority, qualifications and operational permissions, the Services do not include:
            </p>
            <ul className="mb-4 list-disc space-y-1 pl-6 text-ink-soft">
              <li>Regulated aviation or maritime operational control.</li>
              <li>Aircraft flight dispatch or flight planning.</li>
              <li>Aircraft or vessel safety determinations.</li>
              <li>Emergency response management.</li>
              <li>Passenger transportation or tour delivery.</li>
              <li>Independent ticket issuance or specialist financial transactions.</li>
              <li>Independent acceptance of contractual commitments on behalf of the Client.</li>
              <li>Unauthorized pricing changes, refunds or compensation approvals.</li>
              <li>Activities requiring professional or regulatory authorization that Guest Squad does not hold.</li>
            </ul>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Guest Squad personnel may support approved reservation, customer communication and administrative workflows according to delegated responsibilities established in the applicable Order.
            </p>
            <p className="leading-relaxed text-ink-soft">
              Nothing in this Section excludes responsibility for Guest Squad&rsquo;s own contractual obligations or liabilities that cannot lawfully be excluded.
            </p>
          </section>

          {/* Section 3 */}
          <section id="industry-responsibilities" className="mb-10">
            <h2 className="mb-4 text-2xl font-semibold text-ink">3. Industry-Specific Responsibilities</h2>

            <h3 className="mb-3 mt-6 text-lg font-semibold text-ink">Ground Transportation</h3>
            <p className="mb-4 leading-relaxed text-ink-soft">
              The Client remains responsible for vehicles, drivers, transportation licensing, insurance, passenger safety and the actual delivery of transportation services.
            </p>
            <p className="leading-relaxed text-ink-soft">
              Guest Squad may provide approved reservations administration, chauffeur coordination, dispatch assistance and customer communications.
            </p>

            <h3 className="mb-3 mt-6 text-lg font-semibold text-ink">Travel Agencies</h3>
            <p className="mb-4 leading-relaxed text-ink-soft">
              The Client remains responsible for travel products, fare conditions, customer contracts, regulatory obligations and required travel or ticketing authorizations.
            </p>
            <p className="leading-relaxed text-ink-soft">
              Specialist booking changes, ticket issuance, exchanges, reissues, refunds and financial transactions may only be undertaken within explicitly authorized workflows by appropriately qualified personnel.
            </p>

            <h3 className="mb-3 mt-6 text-lg font-semibold text-ink">Tours &amp; Activities</h3>
            <p className="mb-4 leading-relaxed text-ink-soft">
              The Client remains responsible for tour delivery, activity operations, participant safety, applicable licensing, equipment suitability, weather-related decisions and emergency procedures.
            </p>
            <p className="leading-relaxed text-ink-soft">
              Guest Squad may support booking administration, customer communications and approved operational coordination.
            </p>

            <h3 className="mb-3 mt-6 text-lg font-semibold text-ink">Marine &amp; Cruise</h3>
            <p className="mb-4 leading-relaxed text-ink-soft">
              The Client remains responsible for vessel operations, maritime safety, navigation, vessel suitability, regulatory requirements and emergency response.
            </p>
            <p className="leading-relaxed text-ink-soft">
              Guest Squad may provide approved charter sales administration, reservations support and passenger communications.
            </p>

            <h3 className="mb-3 mt-6 text-lg font-semibold text-ink">Airline &amp; Aviation</h3>
            <p className="mb-4 leading-relaxed text-ink-soft">
              The Client and appropriately authorized aviation personnel retain responsibility for aircraft operations, flight safety, operational control, flight planning, regulatory compliance and other regulated aviation decisions.
            </p>
            <p className="leading-relaxed text-ink-soft">
              Guest Squad may support approved reservations, passenger communications, disruption-related customer assistance, private aviation charter sales administration and back-office workflows.
            </p>
          </section>

          {/* Section 4 */}
          <section id="delivery-models" className="mb-10">
            <h2 className="mb-4 text-2xl font-semibold text-ink">4. Managed Operations &amp; Dedicated Staffing</h2>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Guest Squad offers flexible service delivery arrangements, including managed operations and dedicated remote personnel.
            </p>

            <h3 className="mb-3 mt-6 text-lg font-semibold text-ink">Managed Operations</h3>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Under a managed service arrangement, Guest Squad manages agreed operational workflows, personnel allocation, training, supervision and applicable quality assurance or reporting responsibilities.
            </p>
            <p className="leading-relaxed text-ink-soft">
              The specific delivery configuration, including shared or dedicated coverage, is defined in the relevant Order.
            </p>

            <h3 className="mb-3 mt-6 text-lg font-semibold text-ink">Dedicated Staffing</h3>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Under a dedicated staffing arrangement, personnel are assigned to support agreed Client responsibilities during contracted working hours.
            </p>
            <p className="mb-4 leading-relaxed text-ink-soft">
              The respective responsibilities of Guest Squad and the Client concerning operational instructions, training, supervision, performance management and reporting are defined in the Order.
            </p>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Unless separately agreed in writing, dedicated personnel remain employed or engaged by Guest Squad or its authorized service delivery arrangements.
            </p>
            <p className="mb-4 leading-relaxed text-ink-soft">
              No provision of these Terms automatically establishes an employment relationship between the Client and Guest Squad personnel.
            </p>
            <p className="leading-relaxed text-ink-soft">
              Neither delivery model transfers the Client&rsquo;s responsibility for its underlying travel business, regulated activities or authorized commercial decisions.
            </p>
          </section>

          {/* Section 5 */}
          <section id="client-responsibilities" className="mb-10">
            <h2 className="mb-4 text-2xl font-semibold text-ink">5. Client Responsibilities</h2>
            <p className="mb-4 leading-relaxed text-ink-soft">
              The Client agrees to provide accurate, complete and reasonably current information necessary for the delivery of the Services. This may include:
            </p>
            <ul className="mb-4 list-disc space-y-1 pl-6 text-ink-soft">
              <li>Products and service information.</li>
              <li>Routes, schedules and itineraries.</li>
              <li>Reservation and availability information.</li>
              <li>Pricing and commercial policies.</li>
              <li>Customer service procedures.</li>
              <li>Booking, amendment and cancellation rules.</li>
              <li>Brand and communication standards.</li>
              <li>Operational instructions.</li>
              <li>Escalation contacts and responsibilities.</li>
              <li>Authorized technology access.</li>
            </ul>
            <p className="mb-4 leading-relaxed text-ink-soft">
              The Client is responsible for providing the approvals, instructions, system permissions and operational information reasonably required for Guest Squad to perform the contracted Services.
            </p>
            <p className="mb-4 leading-relaxed text-ink-soft">
              The Client represents that it has the necessary rights, permissions and lawful authority to provide Guest Squad with access to relevant systems and personal data.
            </p>
            <p className="mb-4 leading-relaxed text-ink-soft">
              The Client must promptly communicate material changes affecting service procedures, customer policies, operational responsibilities or access permissions.
            </p>
            <p className="leading-relaxed text-ink-soft">
              Guest Squad is not responsible for service deficiencies to the extent they result from inaccurate Client-provided information, delayed approvals, unavailable access or other circumstances attributable to the Client.
            </p>
          </section>

          {/* Section 6 */}
          <section id="third-party-systems" className="mb-10">
            <h2 className="mb-4 text-2xl font-semibold text-ink">6. Third-Party Systems &amp; Technology Access</h2>
            <p className="mb-4 leading-relaxed text-ink-soft">
              The Services may involve authorized access to the Client&rsquo;s existing reservation systems, dispatch platforms, Global Distribution Systems (GDS), customer relationship management (CRM) systems, communication channels or other third-party technology.
            </p>
            <p className="mb-4 leading-relaxed text-ink-soft">
              The Client is responsible for ensuring that access granted to Guest Squad is permitted under applicable software agreements, platform policies and legal requirements.
            </p>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Guest Squad will use such systems within the agreed access permissions and operational responsibilities.
            </p>
            <p className="mb-4 leading-relaxed text-ink-soft">Unless expressly stated in an Order:</p>
            <ul className="mb-4 list-disc space-y-1 pl-6 text-ink-soft">
              <li>Guest Squad does not guarantee compatibility with every third-party system.</li>
              <li>Guest Squad does not warrant the availability or uninterrupted operation of third-party platforms.</li>
              <li>Third-party platform fees, licenses and subscriptions remain the responsibility of the party designated in the Order.</li>
              <li>References to third-party platforms do not establish affiliation, endorsement or certification.</li>
              <li>Direct software integrations are not included unless separately agreed.</li>
            </ul>
            <p className="leading-relaxed text-ink-soft">
              Each party remains responsible for its own acts and omissions concerning technology access and use.
            </p>
          </section>

          {/* Section 7 */}
          <section id="pilots-and-onboarding" className="mb-10">
            <h2 className="mb-4 text-2xl font-semibold text-ink">7. Onboarding, Pilots &amp; Controlled Deployment</h2>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Before service commencement, Guest Squad and the Client may establish an onboarding process covering service requirements, operating procedures, personnel preparation, system access, escalation responsibilities and deployment arrangements.
            </p>
            <p className="mb-4 leading-relaxed text-ink-soft">
              The commencement date is subject to completion of agreed onboarding requirements.
            </p>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Where a pilot or controlled deployment is agreed, the applicable Order will define:
            </p>
            <ul className="mb-4 list-disc space-y-1 pl-6 text-ink-soft">
              <li>Pilot scope.</li>
              <li>Pilot duration.</li>
              <li>Applicable setup and service fees.</li>
              <li>Personnel and coverage arrangements.</li>
              <li>System access requirements.</li>
              <li>Operational responsibilities.</li>
              <li>Evaluation criteria.</li>
              <li>Termination or completion arrangements.</li>
              <li>Conditions for continuation into an ongoing service engagement.</li>
            </ul>
            <p className="mb-4 leading-relaxed text-ink-soft">A pilot is not automatically free of charge.</p>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Completion of a pilot does not automatically establish a recurring service commitment or authorize recurring charges unless the Client has expressly accepted those arrangements in the applicable Order.
            </p>
            <p className="leading-relaxed text-ink-soft">
              Any pilot extension or transition into ongoing Services must be agreed according to the relevant commercial arrangements.
            </p>
          </section>

          {/* Section 8 */}
          <section id="service-levels" className="mb-10">
            <h2 className="mb-4 text-2xl font-semibold text-ink">8. Service Levels &amp; Operational Performance</h2>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Service coverage, performance expectations, reporting requirements and service-level commitments are established in the applicable Order or Service Level Agreement (&ldquo;SLA&rdquo;).
            </p>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Guest Squad will perform the Services using reasonable care and skill and in accordance with its express contractual obligations.
            </p>
            <p className="mb-4 leading-relaxed text-ink-soft">Operational performance may depend on:</p>
            <ul className="mb-4 list-disc space-y-1 pl-6 text-ink-soft">
              <li>Agreed staffing and coverage arrangements.</li>
              <li>Contact and reservation volumes.</li>
              <li>Client-provided information and procedures.</li>
              <li>Technology availability.</li>
              <li>System access and permissions.</li>
              <li>Timely Client decisions and escalations.</li>
              <li>Changes to agreed operational requirements.</li>
            </ul>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Guest Squad does not guarantee specific booking volumes, revenue increases, conversion rates, response times, cost savings or customer satisfaction outcomes unless expressly agreed in writing.
            </p>
            <p className="leading-relaxed text-ink-soft">
              Any contractual service credits, performance remedies or other service-level arrangements must be defined in the applicable Order or SLA.
            </p>
          </section>

          {/* Section 9 */}
          <section id="billing-and-payments" className="mb-10">
            <h2 className="mb-4 text-2xl font-semibold text-ink">9. Fees, Billing &amp; Payment Authorization</h2>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Fees for the Services are established in the applicable Order. Charges may include, where agreed:
            </p>
            <ul className="mb-4 list-disc space-y-1 pl-6 text-ink-soft">
              <li>Setup and onboarding fees.</li>
              <li>Pilot fees.</li>
              <li>Recurring managed service fees.</li>
              <li>Dedicated staffing fees.</li>
              <li>Usage-based charges.</li>
              <li>Additional coverage charges.</li>
              <li>Approved additional operational services.</li>
            </ul>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Unless otherwise specified in the Order, invoices are due upon receipt.
            </p>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Where the Client expressly authorizes recurring payments, Guest Squad may charge the approved payment method according to the agreed billing schedule and applicable payment authorization.
            </p>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Payment arrangements may include credit card, ACH, wire transfer or another mutually agreed method.
            </p>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Payment authorization is limited to fees and charges established under the applicable Order or separately approved by the Client.
            </p>
            <p className="mb-4 leading-relaxed text-ink-soft">
              The Client agrees to maintain current payment information and promptly communicate relevant changes.
            </p>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Late payments may accrue interest at the lesser of 1.5% per month or the maximum rate permitted by applicable law.
            </p>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Guest Squad may suspend Services for accounts more than 15 days overdue following prior written notice, subject to applicable law and any alternative arrangements established in the Order.
            </p>
            <p className="mb-4 leading-relaxed text-ink-soft">
              The parties may agree on revised commercial terms where service volumes, coverage requirements, staffing arrangements or operational responsibilities materially change.
            </p>
            <p className="leading-relaxed text-ink-soft">
              Guest Squad will not impose unapproved material changes to contracted fees solely through revisions to the Site.
            </p>
          </section>

          {/* Section 10 */}
          <section id="billing-disputes" className="mb-10">
            <h2 className="mb-4 text-2xl font-semibold text-ink">10. Billing Disputes &amp; Chargebacks</h2>
            <p className="mb-4 leading-relaxed text-ink-soft">
              If the Client believes a charge is incorrect, the Client should notify Guest Squad at{" "}
              <a href="mailto:info@guestsquad.com" className="text-gold-dark underline-offset-2 hover:underline">
                info@guestsquad.com
              </a>{" "}
              within 30 days of the charge date, providing reasonable information concerning the disputed amount.
            </p>
            <p className="mb-4 leading-relaxed text-ink-soft">
              The parties agree to make reasonable good-faith efforts to resolve billing disputes promptly and directly.
            </p>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Unless otherwise agreed or required by applicable law, undisputed amounts remain payable according to the applicable billing schedule.
            </p>
            <p className="mb-4 leading-relaxed text-ink-soft">
              The Client agrees not to knowingly initiate an improper, fraudulent or bad-faith chargeback for correctly authorized fees.
            </p>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Where an improper chargeback or payment reversal occurs, Guest Squad reserves the right, to the extent permitted by applicable law and relevant payment arrangements, to:
            </p>
            <ul className="mb-4 list-disc space-y-1 pl-6 text-ink-soft">
              <li>Seek payment of amounts properly due.</li>
              <li>Recover reasonable chargeback and collection costs where legally recoverable.</li>
              <li>Exercise applicable contractual suspension or termination rights.</li>
              <li>Pursue other lawful contractual remedies.</li>
            </ul>
            <p className="leading-relaxed text-ink-soft">
              Nothing in these Terms prohibits legitimate payment disputes, restricts non-waivable legal rights or overrides applicable payment network and financial institution rules.
            </p>
          </section>

          {/* Section 11 */}
          <section id="refunds-and-cancellation" className="mb-10">
            <h2 className="mb-4 text-2xl font-semibold text-ink">11. Refunds &amp; Cancellation</h2>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Except as expressly stated in an Order or required by applicable law, fees for Services already delivered are non-refundable.
            </p>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Setup fees, onboarding fees, pilot fees, prepaid charges and other committed service fees are governed by the applicable Order.
            </p>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Unless otherwise agreed, either party may terminate a month-to-month service arrangement for convenience by providing at least 30 days&rsquo; prior written notice.
            </p>
            <p className="mb-4 leading-relaxed text-ink-soft">
              The Client remains responsible for agreed fees accruing during the applicable notice period and any other amounts properly due under the Order.
            </p>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Fixed-term engagements, pilot arrangements and minimum service commitments are subject to their respective agreed cancellation and termination provisions.
            </p>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Cancellation of a payment method or recurring payment authorization does not independently extinguish contractual payment obligations properly incurred under an Order.
            </p>
            <p className="leading-relaxed text-ink-soft">
              These provisions remain subject to applicable law and expressly agreed refund arrangements.
            </p>
          </section>

          {/* Section 12 */}
          <section id="suspension-and-termination" className="mb-10">
            <h2 className="mb-4 text-2xl font-semibold text-ink">12. Term, Suspension &amp; Termination</h2>
            <p className="mb-4 leading-relaxed text-ink-soft">
              An Order remains effective for the agreed service term unless terminated according to its provisions or these Terms.
            </p>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Either party may terminate an Order for a material breach by the other party where the breach remains uncured after 30 days&rsquo; written notice describing the breach, unless a different cure period is agreed.
            </p>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Guest Squad may suspend affected Services in accordance with Section 9 for overdue payments.
            </p>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Guest Squad may also suspend affected Services where reasonably necessary to address:
            </p>
            <ul className="mb-4 list-disc space-y-1 pl-6 text-ink-soft">
              <li>Unauthorized or unlawful system use.</li>
              <li>A material information security risk.</li>
              <li>Instructions requiring prohibited or unauthorized activities.</li>
              <li>Circumstances presenting an immediate legal or operational safety risk.</li>
            </ul>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Where reasonably practicable, Guest Squad will provide notice and an opportunity to address the relevant issue.
            </p>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Suspension must be limited to what is reasonably necessary under the circumstances and must remain consistent with applicable contractual and legal obligations.
            </p>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Either party may exercise additional termination rights expressly established in the applicable Order.
            </p>
            <p className="leading-relaxed text-ink-soft">
              Upon termination, the Client remains responsible for fees and obligations properly accrued before the effective termination date.
            </p>
          </section>

          {/* Section 13 */}
          <section id="transition-and-offboarding" className="mb-10">
            <h2 className="mb-4 text-2xl font-semibold text-ink">13. Transition &amp; Offboarding</h2>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Following termination or expiration of an engagement, the parties will cooperate reasonably to complete applicable offboarding responsibilities. Depending on the agreed scope, these may include:
            </p>
            <ul className="mb-4 list-disc space-y-1 pl-6 text-ink-soft">
              <li>Handover of outstanding customer cases.</li>
              <li>Handover of pending reservation or administrative requests.</li>
              <li>Delivery of agreed Client-specific documentation.</li>
              <li>Revocation of system access.</li>
              <li>Return or deletion of Client data.</li>
              <li>Completion of final billing arrangements.</li>
            </ul>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Additional transition assistance beyond contracted obligations may be separately agreed and charged.
            </p>
            <p className="mb-4 leading-relaxed text-ink-soft">
              The return, deletion and retention of personal data remain subject to applicable Data Processing Agreements, documented Client instructions and legal requirements.
            </p>
            <p className="leading-relaxed text-ink-soft">
              Termination does not remove obligations intended to survive, including confidentiality, accrued payment obligations, applicable intellectual property protections and relevant liability provisions.
            </p>
          </section>

          {/* Section 14 */}
          <section id="confidentiality" className="mb-10">
            <h2 className="mb-4 text-2xl font-semibold text-ink">14. Confidentiality</h2>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Each party agrees to protect the other party&rsquo;s non-public business, technical, commercial, operational and customer information disclosed in connection with the Services (&ldquo;Confidential Information&rdquo;). Confidential Information may include:
            </p>
            <ul className="mb-4 list-disc space-y-1 pl-6 text-ink-soft">
              <li>Customer and passenger records.</li>
              <li>Reservation information.</li>
              <li>Commercial pricing.</li>
              <li>Business procedures.</li>
              <li>Operational documentation.</li>
              <li>Account information.</li>
              <li>Training materials.</li>
              <li>Sales information.</li>
              <li>Business and technology arrangements.</li>
            </ul>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Each party will use Confidential Information only for authorized purposes connected with the engagement and will apply reasonable measures to protect it against unauthorized use or disclosure.
            </p>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Disclosure may be made to authorized personnel, approved service providers, professional advisers or other permitted recipients who require the information for legitimate purposes and are subject to appropriate confidentiality obligations.
            </p>
            <p className="mb-4 leading-relaxed text-ink-soft">Confidentiality obligations do not apply to information that:</p>
            <ul className="mb-4 list-disc space-y-1 pl-6 text-ink-soft">
              <li>Is lawfully available to the public without a breach of confidentiality.</li>
              <li>Was already lawfully known to the receiving party.</li>
              <li>Is independently developed without use of the other party&rsquo;s Confidential Information.</li>
              <li>Is lawfully received from a third party without a confidentiality restriction.</li>
              <li>Must be disclosed under applicable law or valid legal process.</li>
            </ul>
            <p className="leading-relaxed text-ink-soft">
              These obligations survive termination according to their nature and applicable contractual requirements.
            </p>
          </section>

          {/* Section 15 */}
          <section id="data-protection" className="mb-10">
            <h2 className="mb-4 text-2xl font-semibold text-ink">15. Data Protection &amp; Information Security</h2>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Guest Squad&rsquo;s handling of personal data is described in its{" "}
              <a href="/travel/privacy-policy" className="text-gold-dark underline-offset-2 hover:underline">
                Travel Privacy Policy
              </a>
              .
            </p>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Where Guest Squad processes personal data on behalf of the Client, the parties will establish appropriate contractual data processing arrangements before relevant processing begins, where required by applicable law. Such arrangements may include:
            </p>
            <ul className="mb-4 list-disc space-y-1 pl-6 text-ink-soft">
              <li>Documented processing instructions.</li>
              <li>Permitted processing purposes.</li>
              <li>Relevant personal data categories.</li>
              <li>Access permissions.</li>
              <li>Confidentiality obligations.</li>
              <li>Applicable security measures.</li>
              <li>Subprocessor arrangements.</li>
              <li>International data transfer safeguards.</li>
              <li>Data retention, return and deletion requirements.</li>
              <li>Privacy rights assistance.</li>
              <li>Security incident notification obligations.</li>
            </ul>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Where a Data Processing Agreement is required, it must be established as part of the contractual engagement rather than treated as an optional document.
            </p>
            <p className="mb-4 leading-relaxed text-ink-soft">
              The Client remains responsible for its applicable data controller obligations, including establishing lawful authority to process and disclose personal data.
            </p>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Guest Squad remains responsible for its own applicable data protection obligations.
            </p>
            <p className="leading-relaxed text-ink-soft">
              Neither party may rely on these Terms to authorize unlawful processing or disclosure.
            </p>
          </section>

          {/* Section 16 */}
          <section id="intellectual-property" className="mb-10">
            <h2 className="mb-4 text-2xl font-semibold text-ink">16. Intellectual Property &amp; Operational Documentation</h2>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Guest Squad retains ownership of its pre-existing intellectual property, methodologies, software, templates, operational frameworks, training materials and general business know-how.
            </p>
            <p className="mb-4 leading-relaxed text-ink-soft">
              The Client retains ownership of its pre-existing intellectual property, trademarks, business information, customer data, product information and proprietary content.
            </p>
            <p className="mb-4 leading-relaxed text-ink-soft">
              The Client grants Guest Squad the limited permissions reasonably necessary to use authorized Client materials for the performance of the contracted Services.
            </p>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Guest Squad grants the Client any rights expressly established in the applicable Order concerning agreed deliverables.
            </p>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Client-specific operational knowledge bases, standard operating procedures, training documentation, reports and other materials developed during an engagement will be owned, licensed and delivered according to the applicable Order.
            </p>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Unless otherwise agreed, Guest Squad retains its general methodologies, reusable templates and independently developed know-how, while remaining subject to its confidentiality and data protection obligations concerning Client-specific information.
            </p>
            <p className="leading-relaxed text-ink-soft">
              Nothing in these Terms grants either party unrestricted ownership or use of the other party&rsquo;s confidential information or intellectual property.
            </p>
          </section>

          {/* Section 17 */}
          <section id="warranties" className="mb-10">
            <h2 className="mb-4 text-2xl font-semibold text-ink">17. Disclaimer of Warranties</h2>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Except for express commitments established in these Terms or an applicable Order, the Site is provided on an &ldquo;as available&rdquo; basis.
            </p>
            <p className="mb-4 leading-relaxed text-ink-soft">
              To the maximum extent permitted by applicable law, Guest Squad disclaims implied warranties that may lawfully be excluded.
            </p>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Guest Squad does not warrant that the Site or third-party systems will be continuously available or free from interruption or technical errors.
            </p>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Guest Squad does not guarantee any particular commercial outcome, reservation volume, revenue increase, cost reduction or customer satisfaction result unless expressly agreed in writing.
            </p>
            <p className="leading-relaxed text-ink-soft">
              Nothing in this Section limits Guest Squad&rsquo;s express contractual obligations, its commitment to perform the Services with reasonable care and skill, or rights and liabilities that cannot lawfully be excluded.
            </p>
          </section>

          {/* Section 18 */}
          <section id="limitation-of-liability" className="mb-10">
            <h2 className="mb-4 text-2xl font-semibold text-ink">18. Limitation of Liability</h2>
            <p className="mb-4 leading-relaxed text-ink-soft">
              To the maximum extent permitted by applicable law, neither party will be liable for indirect, incidental, special, consequential or punitive damages, including loss of anticipated profits or revenue, arising from the Services or these Terms, except where expressly agreed otherwise.
            </p>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Subject to applicable law and any alternative liability arrangements expressly established in an Order, Guest Squad&rsquo;s total aggregate liability arising from or relating to the applicable Services will not exceed the total fees paid by the Client to Guest Squad under the relevant Order during the three months preceding the event giving rise to the claim.
            </p>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Nothing in these Terms excludes or limits liability:
            </p>
            <ul className="mb-4 list-disc space-y-1 pl-6 text-ink-soft">
              <li>For fraud or fraudulent misrepresentation.</li>
              <li>For willful misconduct.</li>
              <li>For death or personal injury to the extent liability cannot lawfully be excluded.</li>
              <li>Where exclusion or limitation is prohibited by applicable law.</li>
              <li>Where a separate signed agreement expressly establishes different liability arrangements.</li>
            </ul>
            <p className="leading-relaxed text-ink-soft">
              Applicable confidentiality, data protection, intellectual property and other liability arrangements may be addressed separately in the relevant Order or Data Processing Agreement.
            </p>
          </section>

          {/* Section 19 */}
          <section id="indemnification" className="mb-10">
            <h2 className="mb-4 text-2xl font-semibold text-ink">19. Indemnification</h2>
            <p className="mb-4 leading-relaxed text-ink-soft">
              To the extent permitted by applicable law, the Client agrees to indemnify and hold harmless Guest Squad, its officers, employees and authorized representatives against third-party claims and reasonable associated expenses to the extent arising from:
            </p>
            <ul className="mb-4 list-disc space-y-1 pl-6 text-ink-soft">
              <li>The Client&rsquo;s material breach of applicable contractual obligations.</li>
              <li>Unlawful instructions provided by the Client.</li>
              <li>Materially inaccurate operational information provided by the Client.</li>
              <li>The Client&rsquo;s failure to obtain required rights, permissions or lawful authority.</li>
              <li>The Client&rsquo;s underlying travel, transportation or regulated operational activities.</li>
              <li>Unauthorized infringement of third-party rights by Client-provided materials.</li>
            </ul>
            <p className="mb-4 leading-relaxed text-ink-soft">
              This obligation does not apply to the extent a claim arises from Guest Squad&rsquo;s own negligence, misconduct or breach of applicable contractual obligations.
            </p>
            <p className="leading-relaxed text-ink-soft">
              The parties will cooperate reasonably concerning the notification, defense and resolution of covered claims. Additional or reciprocal indemnification arrangements may be established in the applicable signed agreement.
            </p>
          </section>

          {/* Section 20 */}
          <section id="governing-law" className="mb-10">
            <h2 className="mb-4 text-2xl font-semibold text-ink">20. Governing Law &amp; Dispute Resolution</h2>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Unless otherwise expressly agreed in a signed Order, these Terms are governed by the laws of the State of Washington, United States, without regard to its conflict-of-laws principles, subject to applicable mandatory legal requirements.
            </p>
            <p className="mb-4 leading-relaxed text-ink-soft">
              The parties agree to attempt to resolve disputes through good-faith negotiations between authorized representatives. Unless otherwise agreed, the parties will seek to resolve a dispute within 30 days of written notification.
            </p>
            <p className="mb-4 leading-relaxed text-ink-soft">
              If the dispute remains unresolved, the parties consent to the jurisdiction and venue of the competent state or federal courts located in Washington State, subject to applicable mandatory law and any alternative dispute resolution arrangement expressly established in a signed agreement.
            </p>
            <p className="leading-relaxed text-ink-soft">
              Nothing in this Section prevents either party from seeking urgent interim relief where legally available.
            </p>
          </section>

          {/* Section 21 */}
          <section id="force-majeure" className="mb-10">
            <h2 className="mb-4 text-2xl font-semibold text-ink">21. Force Majeure</h2>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Neither party will be liable for a failure or delay in performing affected obligations to the extent caused by circumstances beyond its reasonable control. Such circumstances may include natural disasters, war, governmental action, widespread telecommunications failures, significant infrastructure interruptions or other events beyond the affected party&rsquo;s reasonable control.
            </p>
            <p className="mb-4 leading-relaxed text-ink-soft">
              The affected party will provide reasonable notice where practicable and take reasonable steps to mitigate the effects of the event and resume performance.
            </p>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Force majeure does not automatically release either party from payment obligations properly accrued for Services already delivered.
            </p>
            <p className="leading-relaxed text-ink-soft">
              Additional continuity, suspension and termination arrangements may be established in the applicable Order.
            </p>
          </section>

          {/* Section 22 */}
          <section id="contractual-precedence" className="mb-10">
            <h2 className="mb-4 text-2xl font-semibold text-ink">22. Contractual Documents &amp; Order of Precedence</h2>
            <p className="mb-4 leading-relaxed text-ink-soft">
              The contractual relationship between Guest Squad and the Client may include:
            </p>
            <ul className="mb-4 list-disc space-y-1 pl-6 text-ink-soft">
              <li>Master Services Agreement.</li>
              <li>Order form or Statement of Work.</li>
              <li>Service Level Agreement.</li>
              <li>Data Processing Agreement.</li>
              <li>Pilot agreement.</li>
              <li>Agreed operational documentation.</li>
              <li>These Terms of Service.</li>
            </ul>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Where a separately signed agreement expressly establishes an order of precedence, that arrangement will apply. Otherwise:
            </p>
            <ul className="mb-4 list-disc space-y-1 pl-6 text-ink-soft">
              <li>The applicable Data Processing Agreement governs conflicts concerning covered personal data processing.</li>
              <li>Expressly negotiated provisions in a signed agreement take precedence over conflicting general website Terms.</li>
              <li>The applicable Order governs engagement-specific service scope, pricing, coverage and commercial responsibilities.</li>
              <li>These Terms supplement the contractual documents to the extent they do not conflict with expressly agreed provisions.</li>
            </ul>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Operational knowledge bases, procedures and escalation documents establish service instructions within the agreed contractual scope.
            </p>
            <p className="leading-relaxed text-ink-soft">
              They do not independently authorize changes to commercial fees, liability arrangements or other material contractual commitments unless appropriately approved.
            </p>
          </section>

          {/* Section 23 */}
          <section id="general-provisions" className="mb-10">
            <h2 className="mb-4 text-2xl font-semibold text-ink">23. Website Use &amp; General Provisions</h2>
            <p className="mb-4 leading-relaxed text-ink-soft">Users of the Site must not:</p>
            <ul className="mb-4 list-disc space-y-1 pl-6 text-ink-soft">
              <li>Use the Site for unlawful or fraudulent purposes.</li>
              <li>Attempt unauthorized access to systems or information.</li>
              <li>Introduce malicious software or intentionally interfere with Site operations.</li>
              <li>Submit knowingly misleading commercial inquiries.</li>
              <li>Misuse Guest Squad&rsquo;s trademarks, materials or intellectual property.</li>
            </ul>
            <p className="mb-4 leading-relaxed text-ink-soft">
              If a provision of these Terms is determined to be unenforceable, the remaining provisions remain effective to the extent permitted by applicable law.
            </p>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Neither party may assign its contractual rights or obligations without the other party&rsquo;s consent, except where permitted under the applicable agreement or in connection with an authorized business restructuring, merger or acquisition.
            </p>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Failure to enforce a provision does not automatically constitute a waiver of that provision.
            </p>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Electronic acceptance and signatures may be used where agreed and legally permitted.
            </p>
            <p className="leading-relaxed text-ink-soft">
              These Terms and the applicable contractual documents constitute the agreement concerning their respective subject matter.
            </p>
          </section>

          {/* Section 24 */}
          <section id="changes-to-terms" className="mb-10">
            <h2 className="mb-4 text-2xl font-semibold text-ink">24. Changes to These Terms</h2>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Guest Squad may update the public Terms of Service from time to time to reflect changes in its Services, business practices or applicable legal requirements.
            </p>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Revised public Terms will be published on this page with an updated effective date.
            </p>
            <p className="mb-4 leading-relaxed text-ink-soft">
              Material changes affecting existing contracted engagements will be addressed according to the applicable signed agreements and legal requirements.
            </p>
            <p className="leading-relaxed text-ink-soft">
              Publication of revised website Terms does not, by itself, amend previously agreed pricing, service commitments, liability provisions or other material contractual terms where additional agreement is required.
            </p>
          </section>

          {/* Section 25 */}
          <section id="contact-information" className="mb-10">
            <h2 className="mb-4 text-2xl font-semibold text-ink">25. Contact Information</h2>
            <p className="mb-6 leading-relaxed text-ink-soft">
              For questions concerning these Terms of Service, commercial arrangements or contracted Services, please contact:
            </p>
            <div className="rounded-lg border border-line bg-surface p-6">
              <p className="mb-1 font-semibold text-ink">Guest Squad</p>
              <p className="mb-4 text-sm text-ink-muted">Operated by Raptric LLC</p>
              <dl className="space-y-2 text-sm text-ink-soft">
                <div className="flex gap-2">
                  <dt className="font-medium text-ink">Email:</dt>
                  <dd>
                    <a href="mailto:info@guestsquad.com" className="text-gold-dark underline-offset-2 hover:underline">
                      info@guestsquad.com
                    </a>
                  </dd>
                </div>
                <div className="flex gap-2">
                  <dt className="font-medium text-ink">Telephone:</dt>
                  <dd>
                    <a href="tel:+15095887311" className="text-gold-dark underline-offset-2 hover:underline">
                      +1 509 588 7311
                    </a>
                  </dd>
                </div>
                <div className="flex gap-2">
                  <dt className="font-medium text-ink">Website:</dt>
                  <dd>
                    <a href="/travel" className="text-gold-dark underline-offset-2 hover:underline">
                      guestsquad.com/travel
                    </a>
                  </dd>
                </div>
                <div className="flex gap-2">
                  <dt className="font-medium text-ink">Privacy Policy:</dt>
                  <dd>
                    <a href="/travel/privacy-policy" className="text-gold-dark underline-offset-2 hover:underline">
                      guestsquad.com/travel/privacy-policy
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </section>
        </div>
      </section>
    </>
  );
}
