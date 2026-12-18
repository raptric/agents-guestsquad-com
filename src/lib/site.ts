import { getCollection, type CollectionEntry } from "astro:content";

export const SITE = {
  name: "Guest Squad Articles",
  brand: "Guest Squad",
  url: "https://agents.guestsquad.com",
  mainUrl: "https://guestsquad.com",
  orgId: "https://guestsquad.com/#organization",
  tagline: "Everything your agent needs to know about Guest Squad",
  description:
    "Practical answers from the Guest Squad team on hotel answering services, after-hours and overflow coverage, OTA inboxes and guest messaging for hotels and vacation rentals.",
  about:
    "Guest Squad is a managed hospitality call center and guest operations provider for hotels, hotel groups and vacation rental operators: guest calls, reservations, guest messaging, OTA inbox management, after-hours coverage and back-office support.",
};

export const MAIN_LINKS = [
  { label: "Hotel Answering Service", href: `${SITE.mainUrl}/services/hotel-answering-service` },
  { label: "Central Reservations", href: `${SITE.mainUrl}/services/central-reservations` },
  { label: "Vacation Rentals", href: `${SITE.mainUrl}/services/vacation-rental-answering-service` },
  { label: "Guest Squad", href: SITE.mainUrl },
];

export const TOPICS = [
  {
    slug: "hotel-answering-service",
    name: "Hotel answering service",
    description:
      "How hotel answering services work, what they cost and how they compare with AI voice agents and generic call centers.",
  },
  {
    slug: "after-hours-and-overflow",
    name: "After-hours and overflow",
    description:
      "Overnight, weekend and peak-time coverage for the front desk: what to cover, what to keep in-house and how to set it up.",
  },
  {
    slug: "guest-messaging",
    name: "Guest messaging and OTA inboxes",
    description:
      "Keeping Booking.com, Expedia and direct guest messages answered quickly, with checklists and an SOP template.",
  },
];

export type Article = CollectionEntry<"articles">;

export const slugify = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

export async function getArticles(): Promise<Article[]> {
  const all = await getCollection("articles");
  return all.sort(
    (a, b) =>
      b.data.dateModified.localeCompare(a.data.dateModified) ||
      a.data.title.localeCompare(b.data.title),
  );
}

export const topicOf = (a: Article) => TOPICS.find((t) => t.slug === a.data.topic)!;

export async function getTags() {
  const articles = await getArticles();
  const map = new Map<string, { name: string; slug: string; articles: Article[] }>();
  for (const a of articles) {
    for (const t of a.data.tags) {
      const slug = slugify(t);
      const e = map.get(slug) ?? { name: t, slug, articles: [] };
      e.articles.push(a);
      map.set(slug, e);
    }
  }
  return [...map.values()].sort((a, b) => b.articles.length - a.articles.length || a.name.localeCompare(b.name));
}

export const articleUrl = (slug: string) => `${SITE.url}/${slug}/`;

export const fmtDate = (iso: string, long = false) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", {
    day: "numeric",
    month: long ? "long" : "short",
    ...(long ? { year: "numeric" as const } : {}),
    timeZone: "UTC",
  });

export function articleMarkdown(a: Article): string {
  const faq = a.data.faqs.length
    ? "\n\n## Common questions\n\n" + a.data.faqs.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n")
    : "";
  return `---
title: ${JSON.stringify(a.data.title)}
description: ${JSON.stringify(a.data.description)}
canonical: ${articleUrl(a.id)}
topic: ${JSON.stringify(topicOf(a).name)}
published: ${a.data.datePublished}
updated: ${a.data.dateModified}
---

# ${a.data.title}

${(a.body ?? "").trim()}${faq}
`;
}

export async function lastUpdated() {
  const a = await getArticles();
  return a.map((x) => x.data.dateModified).sort().at(-1)!;
}
