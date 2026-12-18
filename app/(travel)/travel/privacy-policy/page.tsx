import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { buildMetadata, breadcrumbSchema, compactOrganizationSchema } from "@/lib/seo";
import { JsonLd } from "@/components/site/json-ld";
import { SITE } from "@/lib/site-data";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy | Guest Squad Travel",
  description:
    "Learn how Guest Squad Travel handles business contact and traveler personal data, including processing responsibilities, data protection and privacy rights.",
  path: "/travel/privacy-policy",
  ogImage: "/images/travel/og-travel-home.jpg",
  ogImageAlt: "Guest Squad travel and tourism operations outsourcing.",
});

const PATH = "/travel/privacy-policy";
const EFFECTIVE_DATE = "December 15, 2026";

const webPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${SITE.url}/travel/privacy-policy#webpage`,
  url: `${SITE.url}/travel/privacy-policy`,
  name: "Privacy Policy | Guest Squad Travel",
  description:
    "Information about how Guest Squad handles personal data in connection with travel and tourism outsourcing services, including processing responsibilities and privacy rights.",
  inLanguage: "en",
  dateModified: "2026-12-15",
  isPartOf: { "@id": `${SITE.url}/#website` },
  about: { "@id": `${SITE.url}/#organization` },
  breadcrumb: { "@id": `${SITE.url}/travel/privacy-policy#breadcrumb` },
};

const TOC = [
  "Who We Are",
  "Personal Data We Collect Directly",
  "Personal Data We Process on Behalf of Clients",
  "Legal Bases for Processing",
  "How We Use Personal Data",
  "SMS & Text Message Communications",
  "Cookies & Tracking Technologies",
  "Sharing & Disclosure of Personal Data",
  "International Data Transfers",
  "Data Retention",
  "Your Privacy Rights",
  "Data Security",
  "Children's Privacy",
  "Changes to This Privacy Policy",
  "Contact Us",
];

export default function TravelPrivacyPolicyPage() {
  return (
    <>
      <JsonLd
        data={[
          compactOrganizationSchema(),
          webPageJsonLd,
          breadcrumbSchema([
            { name: "Travel", path: "/travel" },
            { name: "Privacy Policy", path: PATH },
          ]),
        ]}
      />
      <Breadcrumbs
        items={[
          { name: "Travel", path: "/travel" },
          { name: "Privacy Policy", path: PATH },
        ]}
      />

      <section className="py-16 md:py-24">
        <div className="container max-w-3xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Legal</p>
          <h1 className="text-3xl font-medium text-ink md:text-4xl">Privacy Policy</h1>
          <p className="mt-3 text-xs text-ink-muted">Effective date: {EFFECTIVE_DATE}</p>

          {/* Intro */}
          <div className="mt-8 flex flex-col gap-4">
            <p className="text-sm leading-relaxed text-ink-soft">
              This Privacy Policy explains how Raptric LLC, operating as Guest Squad (&ldquo;Guest Squad,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;), collects, uses, discloses and protects personal data in connection with the travel section of the Guest Squad website (the &ldquo;Site&rdquo;) and the travel and tourism outsourcing services we provide to business clients (the &ldquo;Services&rdquo;).
            </p>
            <p className="text-sm leading-relaxed text-ink-soft">
              Our Services may include managed reservations, customer communications, sales administration, passenger support, back-office operations and dedicated remote staffing for travel and tourism businesses.
            </p>
            <p className="text-sm leading-relaxed text-ink-soft">
              Depending on the nature of the processing activity, we may act in two distinct roles:
            </p>
            <ul className="flex flex-col gap-2 border-l-2 border-line pl-5">
              <li className="text-sm leading-relaxed text-ink-soft">
                <strong className="text-ink">Data Controller:</strong> For personal data we collect and process for our own business purposes, including website inquiries, quotation requests, consultation bookings, business communications and customer relationship management.
              </li>
              <li className="text-sm leading-relaxed text-ink-soft">
                <strong className="text-ink">Data Processor:</strong> For personal data we process on behalf of our clients while delivering contracted Services, including traveler, passenger, customer and reservation information accessed through client-authorized systems and communication channels.
              </li>
            </ul>
            <p className="text-sm leading-relaxed text-ink-soft">
              Processing undertaken on behalf of clients is governed by applicable contractual arrangements, documented client instructions and data protection requirements. Where applicable, the client remains the data controller and the primary point of contact for individuals exercising their privacy rights.
            </p>
          </div>

          {/* Table of contents */}
          <nav aria-label="Privacy Policy sections" className="mt-10 rounded-xl border border-line bg-surface p-6">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-ink-muted">Contents</p>
            <ol className="flex flex-col gap-1.5">
              {TOC.map((title, i) => (
                <li key={title}>
                  <a
                    href={`#s${i + 1}`}
                    className="text-sm text-ink-soft transition-colors hover:text-gold-dark"
                  >
                    {i + 1}. {title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          {/* Sections */}
          <div className="mt-12 flex flex-col gap-12">

            {/* s1 */}
            <div id="s1">
              <h2 className="text-lg font-medium text-ink">1. Who We Are</h2>
              <div className="mt-4 flex flex-col gap-3">
                <p className="text-sm leading-relaxed text-ink-soft">
                  Guest Squad is operated by Raptric LLC, a United States company providing outsourced customer, commercial and administrative operations support to travel and tourism businesses.
                </p>
                <p className="text-sm leading-relaxed text-ink-soft">
                  For purposes of the EU General Data Protection Regulation (&ldquo;GDPR&rdquo;), the UK GDPR and other applicable data protection laws, Raptric LLC acts as a data controller for personal data processed for its own business purposes and as a data processor where it processes personal data on behalf of clients in accordance with their documented instructions.
                </p>
                <p className="text-sm leading-relaxed text-ink-soft">
                  Questions concerning this Privacy Policy may be directed to:
                </p>
                <ul className="flex flex-col gap-1.5 border-l-2 border-line pl-5">
                  <li className="text-sm leading-relaxed text-ink-soft">
                    Email:{" "}
                    <a href="mailto:info@guestsquad.com" className="text-gold-dark hover:underline">
                      info@guestsquad.com
                    </a>
                  </li>
                  <li className="text-sm leading-relaxed text-ink-soft">
                    Telephone:{" "}
                    <a href="tel:+15095887311" className="text-gold-dark hover:underline">
                      +1 509 588 7311
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* s2 */}
            <div id="s2">
              <h2 className="text-lg font-medium text-ink">2. Personal Data We Collect Directly</h2>
              <div className="mt-4 flex flex-col gap-3">
                <p className="text-sm leading-relaxed text-ink-soft">
                  When you interact with our Site, submit an inquiry, request a quotation, schedule a consultation or otherwise communicate with us, we may collect the following categories of information:
                </p>
                <ul className="flex flex-col gap-2 border-l-2 border-line pl-5">
                  {[
                    "Contact and identity information, including your name, business email address, telephone number, company name and job title.",
                    "Business information, including company website, travel industry, business type, approximate reservation or customer contact volumes and relevant operational requirements.",
                    "Service requirements, including requested Services, preferred coverage arrangements, staffing requirements, existing systems and deployment preferences.",
                    "Communications, including inquiries, correspondence, scheduling information and records of our responses.",
                    "Technical and usage information, including IP address, browser information, device information, pages visited, referring URLs and approximate location, where collected through applicable website technologies.",
                    "Cookies and similar technologies, as described in Section 7 of this Privacy Policy.",
                  ].map((item) => (
                    <li key={item} className="text-sm leading-relaxed text-ink-soft">{item}</li>
                  ))}
                </ul>
                <p className="text-sm leading-relaxed text-ink-soft">
                  We collect information relevant to our business relationship, the requested Services and legitimate website operations.
                </p>
                <p className="text-sm leading-relaxed text-ink-soft">
                  Our general commercial inquiry forms are not intended for submitting passenger records, passport information, payment card information or confidential customer booking records.
                </p>
              </div>
            </div>

            {/* s3 */}
            <div id="s3">
              <h2 className="text-lg font-medium text-ink">3. Personal Data We Process on Behalf of Clients</h2>
              <div className="mt-4 flex flex-col gap-3">
                <p className="text-sm leading-relaxed text-ink-soft">
                  When delivering contracted Services to travel and tourism businesses, Guest Squad may process personal data relating to their customers, travelers, passengers, prospective customers and authorized business contacts.
                </p>
                <p className="text-sm leading-relaxed text-ink-soft">
                  Depending on the agreed service scope, this may include:
                </p>
                <ul className="flex flex-col gap-2 border-l-2 border-line pl-5">
                  {[
                    "Customer identity and contact information.",
                    "Reservation and booking information.",
                    "Travel itinerary and scheduling information.",
                    "Passenger and participant information.",
                    "Pickup, drop-off, meeting-point and departure information.",
                    "Charter inquiries and reservation requirements.",
                    "Customer preferences and service requests.",
                    "Customer communications through authorized telephone, email, messaging and booking platforms.",
                    "Customer service cases, administrative records and operational correspondence.",
                    "Approved reservation-related payment status information.",
                  ].map((item) => (
                    <li key={item} className="text-sm leading-relaxed text-ink-soft">{item}</li>
                  ))}
                </ul>
                <p className="text-sm leading-relaxed text-ink-soft">
                  Such processing may arise in connection with Services provided to:
                </p>
                <ul className="flex flex-col gap-2 border-l-2 border-line pl-5">
                  {[
                    "Ground transportation companies.",
                    "Travel agencies and travel management companies.",
                    "Tour operators and activity providers.",
                    "Yacht charter companies, marine businesses and cruise operators.",
                    "Airlines and private aviation businesses.",
                  ].map((item) => (
                    <li key={item} className="text-sm leading-relaxed text-ink-soft">{item}</li>
                  ))}
                </ul>
                <p className="text-sm leading-relaxed text-ink-soft">
                  Personal data is processed within the agreed service scope, authorized system access, documented client instructions and applicable data protection requirements.
                </p>
                <p className="text-sm leading-relaxed text-ink-soft">
                  Where a contracted workflow requires additional categories of personal data, appropriate authorization and safeguards must be established before such processing takes place.
                </p>
                <p className="text-sm leading-relaxed text-ink-soft">
                  Guest Squad does not independently require or retain full payment card information as part of its general customer support and reservation administration Services. Any separately authorized payment-related workflow must be governed by appropriate contractual, technical and data protection arrangements.
                </p>
                <p className="text-sm leading-relaxed text-ink-soft">
                  Where required by applicable law, processing on behalf of clients is governed by an appropriate Data Processing Agreement (&ldquo;DPA&rdquo;).
                </p>
              </div>
            </div>

            {/* s4 */}
            <div id="s4">
              <h2 className="text-lg font-medium text-ink">4. Legal Bases for Processing</h2>
              <div className="mt-4 flex flex-col gap-3">
                <p className="text-sm leading-relaxed text-ink-soft">
                  Where the GDPR, UK GDPR or similar data protection requirements apply, we rely on an appropriate legal basis for processing personal data in our capacity as a data controller.
                </p>
                <p className="text-sm leading-relaxed text-ink-soft">
                  Depending on the nature and purpose of the processing, these legal bases may include:
                </p>
                <ul className="flex flex-col gap-2 border-l-2 border-line pl-5">
                  {[
                    "Consent: Where you have provided consent for specific processing activities, including optional marketing communications and non-essential tracking technologies where required.",
                    "Contractual necessity: Where processing is necessary to perform a contract with you or take steps at your request before entering into a contract.",
                    "Legitimate interests: Where processing is necessary for appropriate business communications, business administration, website operation, service improvement, security or fraud prevention, subject to applicable legal requirements and consideration of individual rights.",
                    "Legal obligations: Where processing is necessary to comply with applicable legal, regulatory, accounting or reporting requirements.",
                  ].map((item) => (
                    <li key={item} className="text-sm leading-relaxed text-ink-soft">{item}</li>
                  ))}
                </ul>
                <p className="text-sm leading-relaxed text-ink-soft">
                  Providing contact information or submitting a business inquiry does not automatically constitute consent to receive optional marketing communications.
                </p>
                <p className="text-sm leading-relaxed text-ink-soft">
                  Where processing relies on consent, you may withdraw that consent as described in Section 11.
                </p>
                <p className="text-sm leading-relaxed text-ink-soft">
                  When acting as a data processor, Guest Squad processes personal data on behalf of clients in accordance with documented instructions, applicable contractual arrangements and legal requirements.
                </p>
              </div>
            </div>

            {/* s5 */}
            <div id="s5">
              <h2 className="text-lg font-medium text-ink">5. How We Use Personal Data</h2>
              <div className="mt-4 flex flex-col gap-3">
                <p className="text-sm leading-relaxed text-ink-soft">
                  Depending on our relationship with you and the nature of the Services, we may use personal data to:
                </p>
                <ul className="flex flex-col gap-2 border-l-2 border-line pl-5">
                  {[
                    "Respond to business inquiries and quotation requests.",
                    "Schedule consultations and business meetings.",
                    "Establish and manage client relationships.",
                    "Assess service requirements and prepare commercial proposals.",
                    "Deliver contracted travel reservation and booking administration Services.",
                    "Provide authorized traveler, passenger and customer communications.",
                    "Support agreed travel sales and commercial administration workflows.",
                    "Deliver approved after-hours, seasonal and back-office operations.",
                    "Support authorized training, quality assurance and operational reporting.",
                    "Maintain appropriate business, contractual and financial records.",
                    "Send service-related communications.",
                    "Send marketing communications where permitted by applicable law.",
                    "Operate, maintain and improve our Site and Services.",
                    "Detect and investigate fraud, misuse or security incidents.",
                    "Comply with applicable legal and regulatory obligations.",
                  ].map((item) => (
                    <li key={item} className="text-sm leading-relaxed text-ink-soft">{item}</li>
                  ))}
                </ul>
                <p className="text-sm leading-relaxed text-ink-soft">
                  When processing personal data on behalf of clients, we use that information for the agreed service purposes and according to authorized client instructions.
                </p>
              </div>
            </div>

            {/* s6 — SMS subsections */}
            <div id="s6">
              <h2 className="text-lg font-medium text-ink">6. SMS &amp; Text Message Communications</h2>
              <div className="mt-4 flex flex-col gap-3">
                <p className="text-sm leading-relaxed text-ink-soft">
                  Guest Squad may send SMS text messages to travel and tourism business representatives, prospective clients and existing business contacts who have provided a mobile telephone number and expressly opted in to receive such communications.
                </p>
              </div>

              <div className="mt-6 flex flex-col gap-5">
                <div>
                  <h3 className="text-sm font-semibold text-ink">Program description</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    Messages may include appointment confirmations, consultation scheduling, business inquiry follow-ups and service-related updates.
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    Consent to receive SMS communications is not a condition of purchasing or receiving any service.
                  </p>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-ink">How to opt in</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    You may opt in by providing your mobile number and selecting an optional, unchecked SMS consent checkbox on an applicable form.
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    Submitting your telephone number with the consent checkbox selected constitutes consent to the communications described in the associated disclosure, subject to applicable law.
                  </p>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-ink">How to opt out</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    You may reply <strong>STOP</strong> to an SMS message to unsubscribe from that messaging program.
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    A confirmation message may be sent to acknowledge your request. Further messages under that program will not be sent unless you subsequently re-subscribe.
                  </p>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-ink">Help</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    Reply <strong>HELP</strong> to an applicable SMS message for assistance or contact us at{" "}
                    <a href="mailto:info@guestsquad.com" className="text-gold-dark hover:underline">
                      info@guestsquad.com
                    </a>.
                  </p>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-ink">Message frequency</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    Message frequency may vary depending on your activity and interactions with Guest Squad.
                  </p>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-ink">Message and data rates</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    Standard message and data rates may apply according to your mobile service provider.
                  </p>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-ink">Data sharing</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    Mobile telephone numbers and SMS opt-in information will not be sold or shared with third parties or affiliates for their own marketing or promotional purposes.
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    Information may be processed by authorized service providers solely as necessary to facilitate the requested communications.
                  </p>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-ink">Carrier disclaimer</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    Mobile carriers are not responsible for delayed or undelivered messages. Message delivery remains subject to carrier services and network availability.
                  </p>
                </div>
              </div>
            </div>

            {/* s7 */}
            <div id="s7">
              <h2 className="text-lg font-medium text-ink">7. Cookies &amp; Tracking Technologies</h2>
              <div className="mt-4 flex flex-col gap-3">
                <p className="text-sm leading-relaxed text-ink-soft">
                  Our Site may use cookies and similar technologies to support website functionality, security, analytics and, where applicable, marketing measurement.
                </p>
                <p className="text-sm leading-relaxed text-ink-soft">These technologies may include:</p>
                <ul className="flex flex-col gap-2 border-l-2 border-line pl-5">
                  {[
                    "Strictly necessary technologies required for essential website functionality.",
                    "Analytics technologies used to understand website usage and performance.",
                    "Functional technologies used to remember preferences or support website features.",
                    "Marketing technologies, where applicable.",
                  ].map((item) => (
                    <li key={item} className="text-sm leading-relaxed text-ink-soft">{item}</li>
                  ))}
                </ul>
                <p className="text-sm leading-relaxed text-ink-soft">
                  Where required by applicable law, we obtain consent before activating non-essential cookies or similar tracking technologies.
                </p>
                <p className="text-sm leading-relaxed text-ink-soft">
                  You may manage applicable consent preferences through the cookie preference controls available on the Site. Browser settings may also allow you to manage or delete cookies.
                </p>
                <p className="text-sm leading-relaxed text-ink-soft">
                  Disabling certain technologies may affect website functionality.
                </p>
              </div>
            </div>

            {/* s8 */}
            <div id="s8">
              <h2 className="text-lg font-medium text-ink">8. Sharing &amp; Disclosure of Personal Data</h2>
              <div className="mt-4 flex flex-col gap-3">
                <p className="text-sm leading-relaxed text-ink-soft">We do not sell personal data.</p>
                <p className="text-sm leading-relaxed text-ink-soft">
                  Personal data may be disclosed to appropriate recipients where reasonably necessary for the purposes described in this Privacy Policy, including:
                </p>
                <ul className="flex flex-col gap-2 border-l-2 border-line pl-5">
                  {[
                    "Authorized personnel involved in business operations and service delivery.",
                    "Service providers supporting hosting, communications, scheduling, analytics, customer relationship management and business administration.",
                    "Approved operational service providers and subprocessors.",
                    "Clients, where the information relates to their own customers, travelers or passengers and is necessary for contracted Services.",
                    "Professional advisers, including legal, accounting and business advisers.",
                    "Regulatory authorities, law enforcement agencies or other parties where disclosure is legally required or otherwise permitted by applicable law.",
                    "Successor entities in connection with a legitimate business restructuring, acquisition, financing or transfer of business assets, subject to applicable safeguards.",
                  ].map((item) => (
                    <li key={item} className="text-sm leading-relaxed text-ink-soft">{item}</li>
                  ))}
                </ul>
                <p className="text-sm leading-relaxed text-ink-soft">
                  Where Guest Squad acts as a data processor, the engagement of subprocessors and disclosure of client-controlled personal data are subject to applicable contractual arrangements, required authorizations and data protection requirements.
                </p>
              </div>
            </div>

            {/* s9 */}
            <div id="s9">
              <h2 className="text-lg font-medium text-ink">9. International Data Transfers</h2>
              <div className="mt-4 flex flex-col gap-3">
                <p className="text-sm leading-relaxed text-ink-soft">
                  Raptric LLC is a United States company operating Guest Squad, with service delivery operations in Asia. Personal data may be accessed, processed or stored in the United States and other jurisdictions where our authorized personnel and service providers operate.
                </p>
                <p className="text-sm leading-relaxed text-ink-soft">
                  Where applicable data protection laws impose restrictions on international data transfers, appropriate safeguards are required, including recognized contractual mechanisms where applicable.
                </p>
                <p className="text-sm leading-relaxed text-ink-soft">
                  For further information regarding international data transfers and applicable safeguards, please contact us at{" "}
                  <a href="mailto:info@guestsquad.com" className="text-gold-dark hover:underline">
                    info@guestsquad.com
                  </a>.
                </p>
              </div>
            </div>

            {/* s10 */}
            <div id="s10">
              <h2 className="text-lg font-medium text-ink">10. Data Retention</h2>
              <div className="mt-4 flex flex-col gap-3">
                <p className="text-sm leading-relaxed text-ink-soft">
                  We retain personal data for as long as reasonably necessary to fulfill the purposes for which it was collected, provide contracted Services, maintain business records, resolve disputes and comply with applicable contractual and legal obligations.
                </p>
                <p className="text-sm leading-relaxed text-ink-soft">Retention periods may vary depending on:</p>
                <ul className="flex flex-col gap-2 border-l-2 border-line pl-5">
                  {[
                    "The nature of the information.",
                    "The purpose for which it is processed.",
                    "The duration of the business relationship.",
                    "Applicable contractual requirements.",
                    "Legal, regulatory and accounting obligations.",
                    "Security and dispute-resolution requirements.",
                  ].map((item) => (
                    <li key={item} className="text-sm leading-relaxed text-ink-soft">{item}</li>
                  ))}
                </ul>
                <p className="text-sm leading-relaxed text-ink-soft">
                  Business inquiry information is retained for an appropriate period according to applicable business and legal requirements.
                </p>
                <p className="text-sm leading-relaxed text-ink-soft">
                  Personal data processed on behalf of clients is retained in accordance with applicable contractual arrangements, documented client instructions and Data Processing Agreements.
                </p>
                <p className="text-sm leading-relaxed text-ink-soft">
                  Following termination of an applicable service arrangement, personal data is returned or deleted in accordance with agreed contractual obligations, subject to any retention required by applicable law.
                </p>
              </div>
            </div>

            {/* s11 */}
            <div id="s11">
              <h2 className="text-lg font-medium text-ink">11. Your Privacy Rights</h2>
              <div className="mt-4 flex flex-col gap-3">
                <p className="text-sm leading-relaxed text-ink-soft">
                  Depending on your location and the applicable data protection laws, you may have rights concerning the personal data we process.
                </p>
                <p className="text-sm leading-relaxed text-ink-soft">These may include the right to:</p>
                <ul className="flex flex-col gap-2 border-l-2 border-line pl-5">
                  {[
                    "Access personal data held about you.",
                    "Request correction of inaccurate or incomplete information.",
                    "Request deletion of personal data, subject to applicable exceptions.",
                    "Restrict certain processing activities.",
                    "Object to certain uses of personal data, including direct marketing.",
                    "Receive eligible personal data in a structured and portable format.",
                    "Withdraw consent where processing relies on consent.",
                    "Lodge a complaint with an appropriate data protection or regulatory authority.",
                    "Exercise additional rights available under applicable privacy laws.",
                  ].map((item) => (
                    <li key={item} className="text-sm leading-relaxed text-ink-soft">{item}</li>
                  ))}
                </ul>
                <p className="text-sm leading-relaxed text-ink-soft">
                  To exercise applicable rights, please contact us at{" "}
                  <a href="mailto:info@guestsquad.com" className="text-gold-dark hover:underline">
                    info@guestsquad.com
                  </a>.
                </p>
                <p className="text-sm leading-relaxed text-ink-soft">
                  We may request reasonable information to verify your identity or authority before responding to a request.
                </p>
                <p className="text-sm leading-relaxed text-ink-soft">
                  Where Guest Squad processes traveler, passenger or customer information on behalf of a client, individuals should normally direct privacy requests to the relevant travel business.
                </p>
                <p className="text-sm leading-relaxed text-ink-soft">
                  Guest Squad will assist the applicable client in responding to such requests in accordance with contractual obligations and applicable law.
                </p>
              </div>
            </div>

            {/* s12 */}
            <div id="s12">
              <h2 className="text-lg font-medium text-ink">12. Data Security</h2>
              <div className="mt-4 flex flex-col gap-3">
                <p className="text-sm leading-relaxed text-ink-soft">
                  Guest Squad uses technical and organizational measures appropriate to the nature of the information, the contracted service scope and applicable data protection requirements.
                </p>
                <p className="text-sm leading-relaxed text-ink-soft">Such measures may include:</p>
                <ul className="flex flex-col gap-2 border-l-2 border-line pl-5">
                  {[
                    "Authorized system access.",
                    "Role-based access permissions.",
                    "Personnel confidentiality arrangements.",
                    "Appropriate information handling procedures.",
                    "Secure communication methods.",
                    "Operational access management.",
                    "Information security and incident-response procedures.",
                  ].map((item) => (
                    <li key={item} className="text-sm leading-relaxed text-ink-soft">{item}</li>
                  ))}
                </ul>
                <p className="text-sm leading-relaxed text-ink-soft">
                  Where personal data is processed on behalf of clients, applicable security and incident notification responsibilities are governed by relevant contractual arrangements and legal requirements.
                </p>
                <p className="text-sm leading-relaxed text-ink-soft">
                  No electronic transmission or storage method can be guaranteed to be completely secure.
                </p>
                <p className="text-sm leading-relaxed text-ink-soft">
                  Guest Squad does not guarantee absolute information security.
                </p>
              </div>
            </div>

            {/* s13 */}
            <div id="s13">
              <h2 className="text-lg font-medium text-ink">13. Children&rsquo;s Privacy</h2>
              <div className="mt-4 flex flex-col gap-3">
                <p className="text-sm leading-relaxed text-ink-soft">
                  Our Site and commercial inquiry services are intended for businesses and their authorized representatives and are not directed at children.
                </p>
                <p className="text-sm leading-relaxed text-ink-soft">
                  We do not knowingly collect personal data directly from children through our general website inquiry services.
                </p>
                <p className="text-sm leading-relaxed text-ink-soft">
                  When providing contracted travel operations Services, Guest Squad may process information relating to minor travelers or passengers where necessary, authorized by the client and permitted under applicable law.
                </p>
                <p className="text-sm leading-relaxed text-ink-soft">
                  If you believe that a child has provided personal data directly through our Site inappropriately, please contact us so that the matter can be reviewed.
                </p>
              </div>
            </div>

            {/* s14 */}
            <div id="s14">
              <h2 className="text-lg font-medium text-ink">14. Changes to This Privacy Policy</h2>
              <div className="mt-4 flex flex-col gap-3">
                <p className="text-sm leading-relaxed text-ink-soft">
                  We may update this Privacy Policy from time to time to reflect changes in our business practices, Services, website technologies or applicable legal requirements.
                </p>
                <p className="text-sm leading-relaxed text-ink-soft">
                  The revised Privacy Policy will be published on this page with an updated effective date.
                </p>
                <p className="text-sm leading-relaxed text-ink-soft">
                  Where required by applicable law, additional notice will be provided concerning material changes.
                </p>
              </div>
            </div>

            {/* s15 */}
            <div id="s15">
              <h2 className="text-lg font-medium text-ink">15. Contact Us</h2>
              <div className="mt-4 flex flex-col gap-3">
                <p className="text-sm leading-relaxed text-ink-soft">
                  For questions regarding this Privacy Policy, personal data processing or applicable privacy rights, please contact:
                </p>
                <div className="rounded-xl border border-line bg-surface p-5">
                  <p className="text-sm font-semibold text-ink">Guest Squad</p>
                  <p className="text-sm text-ink-soft">Operated by Raptric LLC</p>
                  <div className="mt-3 flex flex-col gap-1.5">
                    <p className="text-sm text-ink-soft">
                      Email:{" "}
                      <a href="mailto:info@guestsquad.com" className="text-gold-dark hover:underline">
                        info@guestsquad.com
                      </a>
                    </p>
                    <p className="text-sm text-ink-soft">
                      Telephone:{" "}
                      <a href="tel:+15095887311" className="text-gold-dark hover:underline">
                        +1 509 588 7311
                      </a>
                    </p>
                    <p className="text-sm text-ink-soft">
                      Website:{" "}
                      <Link href="/travel" className="text-gold-dark hover:underline">
                        guestsquad.com/travel
                      </Link>
                    </p>
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-ink-soft">
                  A verified privacy correspondence address and any legally required representative or privacy officer details should be provided where applicable.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
