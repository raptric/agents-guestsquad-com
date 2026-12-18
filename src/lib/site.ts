import { getCollection, type CollectionEntry } from "astro:content";

import siteData from "../data/site.json";
import topicsData from "../data/topics.json";
import tagsData from "../data/tags.json";

export const SITE = siteData;
export const MAIN_LINKS = siteData.mainLinks;
export const TOPICS = topicsData;

type TagMeta = { name?: string; description?: string };
const TAG_META = tagsData as unknown as Record<string, TagMeta>;

export type Article = CollectionEntry<"articles">;
export type Page = CollectionEntry<"pages">;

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
  const map = new Map<string, { name: string; slug: string; description?: string; articles: Article[] }>();
  for (const a of articles) {
    for (const t of a.data.tags) {
      const slug = slugify(t);
      const e = map.get(slug) ?? { name: TAG_META[slug]?.name ?? t, slug, description: TAG_META[slug]?.description as string | undefined, articles: [] };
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

export async function getPages(): Promise<Page[]> {
  const all = await getCollection("pages");
  return all.sort((a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title));
}

export const pageUrl = (slug: string) => `${SITE.url}/${slug}/`;

export function pageMarkdown(p: Page): string {
  return `---
title: ${JSON.stringify(p.data.title)}
description: ${JSON.stringify(p.data.description)}
canonical: ${pageUrl(p.id)}
updated: ${p.data.updated}
---

# ${p.data.title}

${(p.body ?? "").trim()}
`;
}
