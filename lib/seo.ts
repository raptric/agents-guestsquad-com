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

/** Organization schema — home page and /about only. All other pages use @id reference. */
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
      "https://www.trustpilot.com/review/guestsquad.com",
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
        "@id": `${SITE.url}/about#usman-khalid`,
        name: "Usman Khalid",
        jobTitle: "Founder",
        sameAs: ["https://www.linkedin.com/in/u-k"],
      },
      {
        "@type": "Person",
        "@id": `${SITE.url}/about#khadija-khalid`,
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

/** AboutPage schema — /about only. Use alongside organizationSchema(). */
export function aboutPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${SITE.url}/about#webpage`,
    url: `${SITE.url}/about`,
    name: "About Guest Squad",
    inLanguage: "en",
    dateModified: "2026-12-03",
    isPartOf: { "@id": `${SITE.url}/#website` },
    about: { "@id": `${SITE.url}/#organization` },
    mainEntity: { "@id": `${SITE.url}/#organization` },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: `${SITE.url}/brand-assets/og-image.jpg`,
      width: 1200,
      height: 630,
    },
    breadcrumb: { "@id": `${SITE.url}/about#breadcrumb` },
  };
}

/** ContactPage schema for the /contact route. */
export function contactPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${SITE.url}/contact#contactpage`,
    url: `${SITE.url}/contact`,
    name: "Contact Guest Squad | Get a Coverage Quote",
    description:
      "Contact Guest Squad to Get a Coverage Quote for hotel answering service, guest messaging, OTA inbox management, after-hours support, and managed guest operations coverage.",
    isPartOf: { "@id": `${SITE.url}/#website` },
    about: { "@id": `${SITE.url}/#organization` },
    mainEntity: { "@id": `${SITE.url}/#organization` },
  };
}

const ALWAYS_AVAILABLE = {
  "@type": "OpeningHoursSpecification",
  dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
  opens: "00:00",
  closes: "23:59",
};

/** Service schema for an individual service detail page. */
export function serviceSchema({
  name,
  serviceType,
  description,
  path,
  audienceTypes,
  subjectOf,
  isRelatedTo,
}: {
  name: string;
  serviceType?: string;
  description: string;
  path: string;
  audienceTypes?: string[];
  subjectOf?: { "@id": string }[];
  isRelatedTo?: { "@id": string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE.url}${path}#service`,
    name,
    serviceType: serviceType ?? name,
    category: "Hospitality call center",
    description,
    url: `${SITE.url}${path}`,
    provider: { "@id": `${SITE.url}/#organization` },
    brand: { "@id": `${SITE.url}/#organization` },
    hoursAvailable: ALWAYS_AVAILABLE,
    areaServed: "Worldwide",
    audience: audienceTypes
      ? audienceTypes.map((t) => ({ "@type": "BusinessAudience", audienceType: t }))
      : [{ "@type": "BusinessAudience", audienceType: "Independent hotels" }],
    availableChannel: {
      "@type": "ServiceChannel",
      name: "Get a Coverage Quote",
      serviceUrl: `${SITE.url}/contact`,
    },
    ...(isRelatedTo && isRelatedTo.length > 0 && { isRelatedTo }),
    ...(subjectOf && subjectOf.length > 0 && { subjectOf }),
    mainEntityOfPage: { "@id": `${SITE.url}${path}#webpage` },
  };
}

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
export function breadcrumbSchema(items: { name: string; path: string; noLink?: boolean }[]) {
  const pagePath = items[items.length - 1]?.path ?? "";
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${SITE.url}${pagePath}#breadcrumb`,
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE.url}${item.path}`,
    })),
  };
}

/** Compact Organization stub — include on every page so parsers don't see a dangling @id reference. */
export function compactOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE.url}/#organization`,
        name: SITE.brand,
        legalName: SITE.legalName,
        url: `${SITE.url}/`,
        logo: {
          "@type": "ImageObject",
          "@id": `${SITE.url}/#logo`,
          url: `${SITE.url}/brand-assets/GuestSquad.png`,
          contentUrl: `${SITE.url}/brand-assets/GuestSquad.png`,
          width: 512,
          height: 512,
          caption: SITE.brand,
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE.url}/#website`,
        name: SITE.brand,
        alternateName: "GuestSquad",
        url: `${SITE.url}/`,
        publisher: { "@id": `${SITE.url}/#organization` },
      },
    ],
  };
}

/** Article schema for comparison/resource and insight pages. */
export function articleSchema({
  headline,
  description,
  path,
  datePublished,
  dateModified,
  about,
  mentions,
  articleSection,
  keywords,
  timeRequired,
  wordCount,
  audience,
  citation,
  author,
  image,
}: {
  headline: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified?: string;
  about?: Record<string, string>;
  mentions?: Record<string, string>[];
  articleSection?: string;
  keywords?: string;
  timeRequired?: string;
  wordCount?: number;
  audience?: { audienceType: string }[];
  citation?: { name: string; url: string }[];
  author?: { "@type": string; "@id"?: string; name: string; jobTitle?: string; url?: string };
  image?: { url: string; width: number; height: number }[];
}) {
  const url = `${SITE.url}${path}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline,
    description,
    url,
    mainEntityOfPage: { "@id": `${url}#webpage` },
    datePublished,
    dateModified: dateModified ?? datePublished,
    ...(articleSection && { articleSection }),
    ...(keywords && { keywords }),
    inLanguage: "en-US",
    isAccessibleForFree: true,
    ...(timeRequired && { timeRequired }),
    ...(wordCount && { wordCount }),
    image: image
      ? image.map((i) => ({ "@type": "ImageObject", ...i }))
      : [
          {
            "@type": "ImageObject",
            url: `${SITE.url}/brand-assets/og-image.jpg`,
            width: 1200,
            height: 630,
          },
          {
            "@type": "ImageObject",
            url: `${SITE.url}/brand-assets/og-image-square.jpg`,
            width: 1200,
            height: 1200,
          },
          {
            "@type": "ImageObject",
            url: `${SITE.url}/brand-assets/og-image-4x3.jpg`,
            width: 1200,
            height: 900,
          },
        ],
    author: author ?? {
      "@type": "Organization",
      "@id": `${SITE.url}/#organization`,
      name: SITE.brand,
      url: SITE.url,
    },
    publisher: { "@id": `${SITE.url}/#organization` },
    isPartOf: { "@id": `${SITE.url}/#website` },
    ...(about && { about }),
    ...(audience && audience.length > 0 && { audience: audience.map((a) => ({ "@type": "Audience", audienceType: a.audienceType })) }),
    ...(mentions && { mentions }),
    ...(citation && citation.length > 0 && { citation: citation.map((c) => ({ "@type": "WebPage", name: c.name, url: c.url })) }),
  };
}

/** CollectionPage + ItemList schema for the /services hub. */
export function servicesHubSchema() {
  const services = [
    { name: "Hotel Answering Service", path: "/services/hotel-answering-service" },
    { name: "Vacation Rental Answering Service", path: "/services/vacation-rental-answering-service" },
    { name: "Central Reservations Desk", path: "/services/central-reservations" },
    { name: "After-Hours Hotel Front Desk Support", path: "/services/after-hours-support" },
    { name: "Hotel Reservation Support", path: "/services/reservation-support" },
    { name: "Hotel Guest Messaging", path: "/services/guest-messaging" },
    { name: "OTA Inbox Management", path: "/services/ota-inbox-management" },
    { name: "Airbnb Guest Services", path: "/services/airbnb-guest-support" },
    { name: "Hotel Night Audit Support and Back Office Operations", path: "/services/back-office-operations" },
  ];
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${SITE.url}/services#webpage`,
    url: `${SITE.url}/services`,
    name: "Services",
    description: "Live hospitality coverage for hotels, hotel groups and vacation rental operators. Reservation calls, OTA inboxes and guest communication handled by trained people.",
    inLanguage: "en",
    isPartOf: { "@id": `${SITE.url}/#website` },
    about: { "@id": `${SITE.url}/#organization` },
    breadcrumb: {
      "@type": "BreadcrumbList",
      "@id": `${SITE.url}/services#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE.url}/` },
        { "@type": "ListItem", position: 2, name: "Services", item: `${SITE.url}/services` },
      ],
    },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: services.length,
      itemListElement: services.map((s, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: `${SITE.url}${s.path}`,
        name: s.name,
      })),
    },
  };
}

/** WebApplication schema for interactive tools. */
export function webApplicationSchema({
  name,
  description,
  path,
  about,
  mentions,
}: {
  name: string;
  description: string;
  path: string;
  about?: Record<string, string>;
  mentions?: { "@type": string; name?: string; "@id"?: string }[];
}) {
  const url = `${SITE.url}${path}`;
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": `${url}#webapp`,
    name,
    description,
    url,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    isAccessibleForFree: true,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    provider: { "@id": `${SITE.url}/#organization` },
    ...(about && { about }),
    ...(mentions && mentions.length > 0 && { mentions }),
  };
}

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
