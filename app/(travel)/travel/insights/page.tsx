import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { TRAVEL_SITE } from "@/lib/travel-data";

export const metadata: Metadata = buildMetadata({
  title: "Insights | Guest Squad Travel",
  description:
    "Guides, articles, and practical advice for travel and tourism businesses managing guest operations.",
  path: "/travel/insights",
  noindex: true,
});

export default function TravelInsightsPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Home", path: "/", noLink: true },
          { name: "Travel", path: "/travel" },
          { name: "Insights", path: "/travel/insights" },
        ]}
      />

      <section className="border-b border-line bg-paper">
        <div className="container py-14 md:py-18">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
            Insights
          </p>
          <h1 className="max-w-2xl text-4xl font-medium leading-[1.08] tracking-tight text-ink md:text-5xl">
            Guides for travel operators.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">
            Practical advice on guest operations, communication strategy, and staffing for travel businesses.
          </p>
        </div>
      </section>

      <section className="border-b border-line bg-surface">
        <div className="container py-16 text-center">
          <div className="mx-auto max-w-md">
            <p className="text-2xl font-medium text-ink">Coming soon.</p>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              We&apos;re publishing guides on how travel businesses can improve guest communication, reduce missed connections, and scale operations without adding headcount.
            </p>
            <a
              href={TRAVEL_SITE.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex h-11 items-center justify-center rounded-md bg-gold-dark px-6 text-sm font-medium text-paper transition-opacity hover:opacity-90"
            >
              Book a Call in the Meantime
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
