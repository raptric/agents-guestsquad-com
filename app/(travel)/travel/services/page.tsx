import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/site/json-ld";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { TRAVEL_SERVICES, TRAVEL_SITE } from "@/lib/travel-data";

export const metadata: Metadata = buildMetadata({
  title: "Services | Guest Squad Travel",
  description:
    "Guest Squad Travel provides human-powered guest operations support across marine & cruise, land transport, air travel, and destination management.",
  path: "/travel/services",
});

const CATEGORIES = [
  { key: "marine", label: "Marine & Cruise" },
  { key: "land", label: "Land & Ground" },
  { key: "air", label: "Air & Aviation" },
  { key: "additional", label: "Additional Services" },
] as const;

export default function TravelServicesPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/", noLink: true },
            { name: "Travel", path: "/travel" },
            { name: "Services", path: "/travel/services" },
          ]),
        ]}
      />

      <Breadcrumbs
        items={[
          { name: "Home", path: "/", noLink: true },
          { name: "Travel", path: "/travel" },
          { name: "Services", path: "/travel/services" },
        ]}
      />

      {/* Hero */}
      <section className="border-b border-line bg-paper">
        <div className="container py-14 md:py-18">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
            Services
          </p>
          <h1 className="max-w-2xl text-4xl font-medium leading-[1.08] tracking-tight text-ink md:text-5xl">
            Guest operations for every part of travel.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">
            From cruise lines to charter airlines, ground transport to destination management. We cover the guest-facing work so your team can run the operation.
          </p>
        </div>
      </section>

      {/* Services by category */}
      {CATEGORIES.map((cat) => {
        const services = TRAVEL_SERVICES.filter((s) => s.category === cat.key);
        if (!services.length) return null;
        return (
          <section key={cat.key} className="border-b border-line bg-paper odd:bg-surface">
            <div className="container py-12">
              <p className="mb-6 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
                {cat.label}
              </p>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {services.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/travel/services/${service.slug}`}
                    className="group rounded-xl border border-line bg-paper p-6 transition-shadow hover:shadow-sm"
                  >
                    <h2 className="text-base font-medium text-ink group-hover:text-gold-dark">
                      {service.title}
                    </h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                      {service.tagline}
                    </p>
                    <p className="mt-3 text-xs font-medium text-gold-dark">
                      Learn more →
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      {/* CTA */}
      <section className="bg-ink py-16 md:py-22">
        <div className="container text-center">
          <h2 className="text-3xl font-medium leading-tight text-paper md:text-4xl">
            Not sure which service fits?
          </h2>
          <p className="mt-3 mx-auto max-w-xl text-base leading-relaxed text-paper/65">
            Book a discovery call and we&apos;ll map out which arrangement makes sense for your operation.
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
