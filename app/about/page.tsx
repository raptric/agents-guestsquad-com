import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { JsonLd } from "@/components/site/json-ld";
import { CoverageReviewButton } from "@/components/site/coverage-review-button";
import { buildMetadata, breadcrumbSchema, webPageSchema, organizationSchema, aboutPageSchema } from "@/lib/seo";
import { TestimonialsBlock } from "@/components/site/testimonials-block";
import { SITE } from "@/lib/site-data";

export const metadata: Metadata = buildMetadata({
  title: "Your Dedicated Guest Operation Team",
  description:
    "Remote hospitality support for hotels and vacation rental operators — calls, reservations, guest messages and OTA inboxes handled by trained people.",
  path: "/about",
});

const TEAM = [
  {
    name: "Usman Khalid",
    title: "Founder",
    bio: "Leads Guest Squad's service standards, client relationships and business direction. Built the company on the belief that hospitality support requires people who understand the industry.",
    photo: "/team/usman-khalid.jpg",
  },
  { name: "Khadija Khalid", title: "Co-Founder", bio: "Shapes Guest Squad's operational direction and growth, overseeing how service arrangements are developed and delivered for each client.", photo: "/team/khadija-khalid.jpg" },
  { name: "Mary", title: "Operations Lead", bio: "Oversees day-to-day service delivery across client accounts.", photo: "/team/mary-avatar.jpg" },
  { name: "Imran Khalid", title: "Guest Service Officer", bio: "Handles guest calls and reservation communication, working from property-specific briefs to answer inquiries and support guests across agreed channels.", photo: "/team/imran-khalid.jpg" },
  { name: "Azadar", title: "Business Development & Sales", bio: "Works with prospective clients to understand their operational gaps and identify the coverage arrangement that fits their property or portfolio.", photo: "/team/azadar.jpg" },
  { name: "Maaz", title: "Hospitality Specialist", bio: "Supports guest communication and service delivery, following agreed property instructions across each account.", photo: null },
];

const HOW_WE_WORK = [
  {
    n: "01",
    title: "Learn each property's instructions",
    body: "Before coverage begins, agents are briefed on your rates, policies, check-in procedures, communication standards, and any property-specific rules.",
  },
  {
    n: "02",
    title: "Follow agreed permissions",
    body: "Agents act within the scope your property defines — what can be confirmed, modified, or declined, and what requires your approval.",
  },
  {
    n: "03",
    title: "Escalate to designated contacts",
    body: "Situations outside the agreed scope are routed immediately to the contact and method your property specifies.",
  },
  {
    n: "04",
    title: "Document activity and handovers",
    body: "Every interaction is logged with context and outcome so your team has full visibility and handovers are clean.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={[
          organizationSchema(),
          aboutPageSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Person",
            "@id": `${SITE.url}/about#usman-khalid`,
            name: "Usman Khalid",
            jobTitle: "Founder",
            worksFor: { "@id": `${SITE.url}/#organization` },
            url: `${SITE.url}/about`,
            sameAs: ["https://www.linkedin.com/in/u-k"],
          },
          {
            "@context": "https://schema.org",
            "@type": "Person",
            "@id": `${SITE.url}/about#khadija-khalid`,
            name: "Khadija Khalid",
            jobTitle: "Co-Founder",
            worksFor: { "@id": `${SITE.url}/#organization` },
            url: `${SITE.url}/about`,
            sameAs: ["https://www.linkedin.com/in/khadija-khalid-69b851237/"],
          },
        ]}
      />

      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ]}
      />

      {/* 1. WHO WE ARE */}
      <section className="border-b border-line bg-paper">
        <div className="container py-14 md:py-18">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
            About
          </p>
          <h1 className="max-w-2xl text-4xl font-medium leading-[1.08] tracking-tight text-ink md:text-5xl">
            About Guest Squad.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">
            We built Guest Squad because hospitality deserves better than a generic answering service. A guest calling at midnight with an access problem is not a customer service ticket. It is a person who needs help right now. That difference is what Guest Squad was built around.
          </p>
        </div>
      </section>

      {/* 2. WHY WE EXIST */}
      <section className="border-b border-line bg-surface">
        <div className="container py-14">
          <div className="mx-auto max-w-2xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              Why we exist
            </p>
            <h2 className="text-2xl font-medium leading-snug text-ink">
              Helping operators keep guest communication covered.
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-ink-soft">
              Independent hotels and rental operators run lean. The same team manages reservations, handles arriving guests, responds to OTA messages, coordinates with housekeeping and covers the front desk, often at the same time.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              Guest Squad is a full guest operations team that works alongside yours. Trained in hospitality, working across your calls, reservations, guest messages and OTA inboxes, inside your systems and following your procedures. We take ownership of every guest interaction you hand to us, not as a support function, but as an extension of your operation that holds itself to the same standard you do.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              Your guests are your reputation. We treat them accordingly.
            </p>
            <div className="mt-7 flex flex-wrap gap-4 text-sm">
              <Link
                href="/services/hotel-answering-service"
                className="text-gold-dark underline underline-offset-4 hover:text-gold"
              >
                Hotel Answering Service
              </Link>
              <Link
                href="/services/central-reservations"
                className="text-gold-dark underline underline-offset-4 hover:text-gold"
              >
                Central Reservations
              </Link>
              <Link
                href="/services/vacation-rental-answering-service"
                className="text-gold-dark underline underline-offset-4 hover:text-gold"
              >
                Vacation Rental Answering Service
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. MEET THE TEAM */}
      <section className="border-b border-line bg-paper">
        <div className="container py-14">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
            Our team
          </p>
          <h2 className="text-2xl font-medium text-ink">Meet the team.</h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-soft">
            Guest Squad is operated by Raptric LLC. Our team includes certified hospitality platform specialists.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {TEAM.map((member) => (
              <div
                key={member.name}
                className="flex items-center gap-4 rounded-lg border border-line bg-paper px-4 py-3"
              >
                <div className="relative h-14 w-14 flex-shrink-0 overflow-hidden rounded-full bg-surface">
                  {member.photo ? (
                    <Image
                      src={member.photo}
                      alt={member.name}
                      fill
                      className="object-cover object-[center_15%]"
                      sizes="56px"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <svg width="28" height="28" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="32" cy="24" r="14" fill="#C7A24A" fillOpacity="0.3"/>
                        <path d="M8 56c0-13.255 10.745-24 24-24s24 10.745 24 24" stroke="#C7A24A" strokeOpacity="0.5" strokeWidth="2" fill="none"/>
                      </svg>
                    </div>
                  )}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-ink">{member.name}</p>
                  <p className="mt-0.5 text-xs text-gold-dark">{member.title}</p>
                  {member.bio && (
                    <p className="mt-1 text-xs leading-relaxed text-ink-muted">{member.bio}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. TESTIMONIALS */}
      <TestimonialsBlock />

      {/* 5. HOW WE WORK */}
      <section className="border-b border-line bg-surface">
        <div className="container py-14">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
            How we work
          </p>
          <h2 className="max-w-xl text-2xl font-medium text-ink">
            Your property. Your procedures. Our people.
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {HOW_WE_WORK.map((item) => (
              <div
                key={item.n}
                className="flex gap-4 rounded-lg border border-line bg-paper p-6"
              >
                <span className="mt-0.5 text-xs font-semibold tabular-nums text-ink-muted">
                  {item.n}
                </span>
                <div>
                  <p className="text-sm font-medium text-ink">{item.title}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. TALK WITH OUR TEAM */}
      <section className="border-b border-line bg-paper">
        <div className="container py-14">
          <div className="mx-auto max-w-xl text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              Get in touch
            </p>
            <h2 className="text-2xl font-medium text-ink">
              Talk with our team.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              Tell us about your property type, your current coverage gaps, and the channels your
              guests use. We&apos;ll discuss how Guest Squad can support your operation.
            </p>
            <div className="mt-7">
              <CoverageReviewButton variant="gold" size="default" ctaLocation="about_cta">
                Discuss Your Requirements
              </CoverageReviewButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
