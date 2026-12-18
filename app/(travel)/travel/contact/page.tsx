import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/site/contact-form";
import { CalendlyInlineWidget } from "@/components/site/calendly-inline-widget";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { JsonLd } from "@/components/site/json-ld";
import { buildMetadata, breadcrumbSchema, contactPageSchema } from "@/lib/seo";
import { SITE } from "@/lib/site-data";

export const metadata: Metadata = buildMetadata({
  title: "Contact | Book a Discovery Call",
  description:
    "Book a 30-minute discovery call or send your operation details. Guest Squad Travel responds within one business day.",
  path: "/travel/contact",
});

export default function TravelContactPage() {
  return (
    <>
      <JsonLd
        data={[
          contactPageSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/travel", noLink: true },
            { name: "Contact", path: "/travel/contact" },
          ]),
        ]}
      />
      <Breadcrumbs
        items={[
          { name: "Home", path: "/travel", noLink: true },
          { name: "Contact", path: "/travel/contact" },
        ]}
      />

      <section className="py-16 md:py-20">
        <div className="container">

          {/* Page header */}
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              Contact
            </p>
            <h1 className="text-4xl font-medium leading-[1.1] tracking-tight text-ink md:text-5xl">
              Let&rsquo;s talk about your operation.
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">
              Book a discovery call directly in the calendar, or fill in the form and we&rsquo;ll
              reach out within one business day.
            </p>
            <p className="mt-3 text-sm text-ink-soft">
              Prefer to call?{" "}
              <a href={`tel:${SITE.phoneHref}`} className="font-medium text-gold-dark hover:text-gold">
                {SITE.phone}
              </a>
            </p>
          </div>

          {/* Two-column: calendar left, form right */}
          <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-12">

            {/* Left — Calendly inline widget */}
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">
                Book a Discovery Call
              </p>
              <CalendlyInlineWidget />
            </div>

            {/* Right — contact form */}
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">
                Send Us a Message
              </p>
              <div className="mb-5 rounded-lg border border-line bg-surface px-6 py-4">
                <p className="text-sm leading-relaxed text-ink-soft">
                  Guest Squad Travel is best suited for travel and tourism businesses that handle regular reservation or inquiry volume: airlines, tour operators, cruise lines, ground transport companies, and travel agencies. If that sounds like your operation,{" "}
                  <Link href="/travel/services" className="text-gold-dark underline underline-offset-4 hover:text-gold">
                    browse services
                  </Link>
                  , or send us the details below.
                </p>
              </div>
              <div className="rounded-lg border border-line bg-paper p-8">
                <ContactForm />
              </div>
              <p className="mt-6 text-center text-xs text-ink-muted">
                By submitting this form you agree to be contacted about Guest Squad
                services. See our{" "}
                <Link href="/travel/privacy-policy" className="text-gold-dark underline underline-offset-4 hover:text-gold">
                  Privacy Policy
                </Link>{" "}
                and{" "}
                <Link href="/travel/terms-of-service" className="text-gold-dark underline underline-offset-4 hover:text-gold">
                  Terms of Service
                </Link>
                .
              </p>
            </div>

          </div>
        </div>
      </section>

    </>
  );
}
