import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { buildMetadata, breadcrumbSchema, compactOrganizationSchema } from "@/lib/seo";
import { JsonLd } from "@/components/site/json-ld";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { SITE } from "@/lib/site-data";
import { TRAVEL_SITE } from "@/lib/travel-data";

export const metadata: Metadata = buildMetadata({
  title: "About Guest Squad Travel",
  description:
    "Guest Squad Travel provides human-powered guest operations support for travel and tourism businesses — cruise lines, tour operators, ground transport, airlines, and destination management companies.",
  path: "/travel/about",
});

const TEAM = [
  {
    name: "Usman Khalid",
    title: "Founder",
    bio: "Leads Guest Squad's service standards, client relationships, and business direction across both hospitality and travel operations.",
    photo: "/team/usman-khalid.jpg",
  },
  {
    name: "Khadija Khalid",
    title: "Co-Founder",
    bio: "Shapes Guest Squad's operational direction and growth, overseeing how service arrangements are developed and delivered for each client.",
    photo: "/team/khadija-khalid.jpg",
  },
  {
    name: "Mary",
    title: "Operations Lead",
    bio: "Oversees day-to-day service delivery across client accounts.",
    photo: "/team/mary-avatar.jpg",
  },
  {
    name: "Azadar",
    title: "Business Development & Sales",
    bio: "Works with prospective clients to understand their operational gaps and identify the coverage arrangement that fits their operation or portfolio.",
    photo: "/team/azadar.jpg",
  },
];

const HOW_WE_WORK = [
  {
    n: "01",
    title: "Learn each operation's brief",
    body: "Before coverage begins, agents are briefed on your routes, products, policies, communication standards, and any operation-specific rules.",
  },
  {
    n: "02",
    title: "Follow agreed permissions",
    body: "Agents act within the scope your business defines — what can be confirmed, modified, or declined, and what requires your approval.",
  },
  {
    n: "03",
    title: "Escalate to designated contacts",
    body: "Situations outside the agreed scope are routed immediately to the contact and method your business specifies.",
  },
  {
    n: "04",
    title: "Document activity and handovers",
    body: "Every interaction is logged with context and outcome so your team has full visibility and handovers are clean.",
  },
];

export default function TravelAboutPage() {
  return (
    <>
      <JsonLd
        data={[
          compactOrganizationSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/travel", noLink: true },
            { name: "About", path: "/travel/about" },
          ]),
        ]}
      />

      <Breadcrumbs
        items={[
          { name: "Home", path: "/travel", noLink: true },
          { name: "About", path: "/travel/about" },
        ]}
      />

      {/* Hero */}
      <section className="border-b border-line bg-paper">
        <div className="container py-14 md:py-18">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
            About
          </p>
          <h1 className="max-w-2xl text-4xl font-medium leading-[1.08] tracking-tight text-ink md:text-5xl">
            About Guest Squad Travel.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">
            We built Guest Squad because travel businesses deserve better than a generic contact centre. A passenger calling at midnight with a missed connection is not a support ticket — they are a person who needs help right now. That difference is what Guest Squad was built around.
          </p>
        </div>
      </section>

      {/* Why we exist */}
      <section className="border-b border-line bg-surface">
        <div className="container py-14">
          <div className="mx-auto max-w-2xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              Why we exist
            </p>
            <h2 className="text-2xl font-medium leading-snug text-ink">
              Helping travel businesses keep guest communication covered.
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-ink-soft">
              Tour operators, cruise lines, ground transport companies, and travel agencies run lean. The same team manages bookings, handles arriving passengers, responds to inquiries, and coordinates with suppliers — often at the same time, across multiple time zones.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              Guest Squad Travel is a full guest operations team that works alongside yours. Trained in travel and tourism, working across your calls, bookings, passenger communication, and supplier coordination — inside your systems and following your procedures. We take ownership of every guest interaction you hand to us, not as a support function, but as an extension of your operation.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              Your passengers are your reputation. We treat them accordingly.
            </p>
            <div className="mt-7 flex flex-wrap gap-4 text-sm">
              <Link href="/travel/services/marine-cruise" className="text-gold-dark underline underline-offset-4 hover:opacity-80">Marine &amp; Cruise</Link>
              <Link href="/travel/services/tours-activities" className="text-gold-dark underline underline-offset-4 hover:opacity-80">Tours &amp; Activities</Link>
              <Link href="/travel/services/ground-transportation" className="text-gold-dark underline underline-offset-4 hover:opacity-80">Ground Transportation</Link>
              <Link href="/travel/services/airline-operations" className="text-gold-dark underline underline-offset-4 hover:opacity-80">Airline Operations</Link>
            </div>
          </div>
        </div>
      </section>

      {/* How we work */}
      <section className="border-b border-line bg-paper">
        <div className="container py-14">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
            How we work
          </p>
          <h2 className="mb-10 max-w-xl text-2xl font-medium leading-snug text-ink">
            Briefed on your operation. Working within your rules.
          </h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_WE_WORK.map((step) => (
              <div key={step.n}>
                <p className="text-3xl font-light text-gold-dark">{step.n}</p>
                <h3 className="mt-3 text-base font-medium text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="border-b border-line bg-surface">
        <div className="container py-14">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
            The team
          </p>
          <h2 className="mb-10 text-2xl font-medium text-ink">People behind the operation.</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {TEAM.map((member) => (
              <div key={member.name} className="rounded-xl border border-line bg-paper p-6">
                {member.photo && (
                  <Image
                    src={member.photo}
                    alt={member.name}
                    width={64}
                    height={64}
                    className="mb-4 h-16 w-16 rounded-full object-cover"
                  />
                )}
                <p className="font-medium text-ink">{member.name}</p>
                <p className="text-xs text-gold-dark">{member.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-ink py-16 md:py-22">
        <div className="container text-center">
          <h2 className="text-3xl font-medium leading-tight text-paper md:text-4xl">
            Ready to work together?
          </h2>
          <p className="mt-3 max-w-xl mx-auto text-base leading-relaxed text-paper/65">
            Book a discovery call and we&apos;ll show you how Guest Squad would support your travel operation.
          </p>
          <div className="mt-6">
            <a
              href={TRAVEL_SITE.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center rounded-md bg-gold-dark px-6 text-sm font-medium text-paper transition-opacity hover:opacity-90"
            >
              Book a Discovery Call
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
