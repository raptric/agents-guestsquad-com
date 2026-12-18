import Link from "next/link";
import { Linkedin } from "lucide-react";
import { SERVICES, SITE } from "@/lib/site-data";
import { CoverageReviewButton } from "@/components/site/coverage-review-button";

export function Footer() {
  return (
    <footer className="no-print border-t border-line bg-surface">
      <div className="container py-16">
        <div className="grid gap-12 md:grid-cols-[1.2fr_1fr_1fr_1fr_1fr]">
          <div>
            <img
              src="/brand-assets/guestsquad-logo-horizontal.svg"
              alt="Guest Squad"
              className="h-8 w-auto"
            />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-soft">
              24/7 guest operations support for hotels, boutique properties,
              resorts, serviced apartments, and Airbnb operators.
            </p>
            <div className="mt-4">
              <a
                href="https://www.linkedin.com/company/guest-squad/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Guest Squad on LinkedIn"
                className="inline-flex items-center justify-center rounded-md border border-line p-2 text-ink-muted hover:border-gold-dark hover:text-gold-dark transition-colors"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Flagship Offers */}
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-wide text-ink-muted">
              Flagship Offers
            </p>
            <ul className="flex flex-col gap-2.5">
              {[
                { slug: "hotel-answering-service", label: "Hotel Answering Service" },
                { slug: "central-reservations", label: "Central Reservations Desk" },
                { slug: "vacation-rental-answering-service", label: "Vacation Rental Answering Service" },
              ].map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="text-sm text-ink-soft hover:text-ink">
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-wide text-ink-muted">
              Services
            </p>
            <ul className="flex flex-col gap-2.5">
              {[
                { slug: "reservation-support", label: "Reservation Support" },
                { slug: "guest-messaging", label: "Guest Messaging" },
                { slug: "ota-inbox-management", label: "OTA Inbox Management" },
                { slug: "after-hours-support", label: "After-Hours Support" },
                { slug: "airbnb-guest-support", label: "Airbnb Guest Support" },
                { slug: "back-office-operations", label: "Back Office Operations" },
                { slug: "dedicated-staffing", label: "Dedicated Staffing" },
                { slug: "ai-human-escalation", label: "AI Human Escalation Desk" },
              ].map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="text-sm text-ink-soft hover:text-ink">
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-wide text-ink-muted">
              Company
            </p>
            <ul className="flex flex-col gap-2.5">
              <li><Link href="/about" className="text-sm text-ink-soft hover:text-ink">About</Link></li>
              <li><Link href="/resources" className="text-sm text-ink-soft hover:text-ink">Resources</Link></li>
              <li><Link href="/contact" className="text-sm text-ink-soft hover:text-ink">Contact</Link></li>
              <li><Link href="/travel" className="text-sm text-ink-soft hover:text-ink">Travel Solutions</Link></li>
              <li><Link href="/services/storage-operations" className="text-sm text-ink-soft hover:text-ink">Storage & Locker Operations</Link></li>
              <li><Link href="/services/restaurant-operations" className="text-sm text-ink-soft hover:text-ink">Restaurant Operations</Link></li>
            </ul>
          </div>

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-wide text-ink-muted">
              Get in touch
            </p>
            <ul className="flex flex-col gap-2.5 text-sm text-ink-soft">
              <li><a href={`mailto:${SITE.email}`} className="hover:text-ink">{SITE.email}</a></li>
              <li><a href={`tel:${SITE.phoneHref}`} className="hover:text-ink">{SITE.phone}</a></li>
              <li className="leading-relaxed">40 Corbin Ave<br />Bay Shore, NY 11706</li>
              <li>
                <CoverageReviewButton variant="link" size="sm" className="hover:text-ink p-0 h-auto" ctaLocation="footer">
                  Get a Coverage Quote →
                </CoverageReviewButton>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-line pt-8 text-xs text-ink-muted md:flex-row">
          <p>
            © {new Date().getFullYear()} {SITE.brand} by{" "}
            <a
              href={SITE.parentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold-dark underline-offset-2 hover:underline"
            >
              {SITE.parentName}
            </a>
            . All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/privacy-policy" className="hover:text-ink">Privacy Policy</Link>
            <span>|</span>
            <Link href="/terms-of-service" className="hover:text-ink">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
