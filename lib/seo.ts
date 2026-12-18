import type { Metadata } from "next";
import { SITE } from "@/lib/site-data";

/**
 * Builds consistent per-page metadata (title, description, canonical,
 * Open Graph, Twitter card) so every route controls its own social
 * preview instead of inheriting the homepage's.
 */
export function buildMetadata({
  title,
  description,
  path = "",
  noindex = false,
  ogImage: ogImageOverride,
  ogImageAlt,
  ogType = "website",
  publishedTime,
  modifiedTime,
}: {
  title: string;
  description: string;
  path?: string;
  noindex?: boolean;
  ogImage?: string;
  ogImageAlt?: string;
  ogType?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
}): Metadata {
  const url = path === "" || path === "/" ? `${SITE.url}/` : `${SITE.url}${path}`;
  const ogImage = {
    url: ogImageOverride ?? `${SITE.url}/brand-assets/og-image.jpg`,
    width: 1200,
    height: 630,
    alt: ogImageAlt ?? "Guest Squad — 24/7 human hotel guest support for calls, messages, OTA inboxes, and after-hours coverage.",
  };

  return {
    title,
    description,
    alternates: { canonical: url },
    robots: noindex
      ? { index: false, follow: true }
      : { index: true, follow: true, "max-image-preview": "large" },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE.brand,
      ...(ogType === "article"
        ? {
            type: "article" as const,
            ...(publishedTime && { publishedTime }),
            ...(modifiedTime && { modifiedTime }),
          }
        : { type: "website" as const }),
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: ogImage.url, alt: ogImage.alt }],
    },
  };
}

/** Organization schema — home page only. All other pages use @id reference. */
export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE.url}/#organization`,
    name: SITE.brand,
    alternateName: "GuestSquad",
    legalName: SITE.legalName,
    url: `${SITE.url}/`,
    description:
      "Guest Squad is a managed hospitality call center and guest operations provider offering live guest support, reservations, guest messaging, OTA inbox management and back-office outsourcing for hotels, hotel groups and vacation rental operators. Guest Squad also provides specialized customer operations for travel, restaurant and storage businesses.",
    email: SITE.email,
    telephone: SITE.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: "40 Corbin Ave",
      addressLocality: "Bay Shore",
      addressRegion: "NY",
      postalCode: "11706",
      addressCountry: "US",
    },
    areaServed: "Worldwide",
    logo: {
      "@type": "ImageObject",
      "@id": `${SITE.url}/#logo`,
      url: `${SITE.url}/brand-assets/GuestSquad.png`,
      contentUrl: `${SITE.url}/brand-assets/GuestSquad.png`,
      width: 512,
      height: 512,
      caption: "Guest Squad",
    },
    image: { "@id": `${SITE.url}/#logo` },
    sameAs: [
      "https://www.linkedin.com/company/guest-squad/",
      "https://www.crunchbase.com/organization/guest-squad",
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        email: SITE.email,
        telephone: SITE.phone,
        availableLanguage: "English",
      },
    ],
    naics: "561421",
    founder: [
      {
        "@type": "Person",
        "@id": `${SITE.url}/#usman-khalid`,
        name: "Usman Khalid",
        jobTitle: "Founder",
        sameAs: ["https://www.linkedin.com/in/u-k"],
      },
      {
        "@type": "Person",
        "@id": `${SITE.url}/#khadija-khalid`,
        name: "Khadija Khalid",
        jobTitle: "Co-Founder",
        sameAs: ["https://www.linkedin.com/in/khadija-khalid-69b851237/"],
      },
    ],
    knowsAbout: [
      "Hotel answering service",
      "Vacation rental answering service",
      "Hotel reservation call center",
      "Central reservations",
      "After-hours hotel front desk support",
      "Hotel reservation support",
      "Hotel guest messaging",
      "OTA inbox management",
      "Airbnb guest support",
      "Hotel night audit",
      "Hotel back office operations",
      "Hospitality call center",
      { "@type": "Thing", name: "Call centre", sameAs: "https://en.wikipedia.org/wiki/Call_centre" },
      { "@type": "Thing", name: "Answering service", sameAs: "https://en.wikipedia.org/wiki/Answering_service" },
    ],
  };
}

/** WebSite schema — home page only. */
export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE.url}/#website`,
    name: SITE.brand,
    alternateName: "GuestSquad",
    url: `${SITE.url}/`,
    description: "Human-powered hospitality call center and guest support operations for hotels, hotel groups and vacation rental operators.",
    inLanguage: "en",
    publisher: { "@id": `${SITE.url}/#organization` },
  };
}

/** Service schema for an individual service detail page. */
/** WebPage schema — ties page entities together for entity coherence. */
export function webPageSchema({
  name,
  description,
  path,
  primaryImageUrl,
  primaryImageAlt,
  mentions,
  about,
  audienceTypes,
  mainEntityId,
  pageType = "WebPage",
  inLanguage,
  dateModified,
}: {
  name: string;
  description: string;
  path: string;
  primaryImageUrl?: string;
  primaryImageAlt?: string;
  mentions?: Record<string, string>[];
  about?: Record<string, string>;
  audienceTypes?: string[];
  mainEntityId?: string;
  pageType?: string;
  inLanguage?: string;
  dateModified?: string;
}) {
  const url = `${SITE.url}${path}`;
  return {
    "@context": "https://schema.org",
    "@type": pageType,
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    ...(inLanguage && { inLanguage }),
    ...(dateModified && { dateModified }),
    isPartOf: { "@id": `${SITE.url}/#website` },
    ...(path !== "/" && path !== "" && { breadcrumb: { "@id": `${url}#breadcrumb` } }),
    about: about ?? { "@type": "Service", "@id": `${url}#service` },
    ...(primaryImageUrl && {
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: primaryImageUrl,
        description: primaryImageAlt,
      },
    }),
    ...(mentions && mentions.length > 0 && { mentions }),
    ...(audienceTypes && audienceTypes.length > 0 && {
      audience: audienceTypes.map((t) => ({ "@type": "Audience", audienceType: t })),
    }),
    ...(mainEntityId && { mainEntity: { "@id": mainEntityId } }),
  };
}

/** BreadcrumbList schema — pairs with the visible Breadcrumbs component. */
/** Compact Organization stub — include on every page so parsers don't see a dangling @id reference. */
/** Article schema for comparison/resource and insight pages. */
/** CollectionPage + ItemList schema for the /services hub. */
/** WebApplication schema for interactive tools. */
/** FAQPage schema — feed it the same FAQ arrays already rendered on the page. */
export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1"),
      },
    })),
  };
}
