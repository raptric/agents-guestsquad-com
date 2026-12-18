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

export const topicUrl = (slug: string) => `${SITE.url}/topics/${slug}/`;
export const tagUrl = (slug: string) => `${SITE.url}/tags/${slug}/`;

/** Tags used by the articles of one topic, with counts inside that topic. */
export function tagsInTopic(articles: Article[]) {
  const m = new Map<string, { name: string; slug: string; count: number }>();
  for (const a of articles) for (const t of a.data.tags) {
    const slug = slugify(t);
    const e = m.get(slug) ?? { name: TAG_META[slug]?.name ?? t, slug, count: 0 };
    e.count++; m.set(slug, e);
  }
  return [...m.values()].sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

export const startHereOf = (topic: (typeof TOPICS)[number], articles: Article[]) =>
  articles.find((a) => a.id === (topic as any).startHere) ?? articles[0];

const listMd = (articles: Article[]) =>
  articles.map((a) => `- [${a.data.title}](${SITE.url}/${a.id}.md): ${a.data.description}`).join("\n");

export function topicMarkdown(topic: (typeof TOPICS)[number], articles: Article[]): string {
  const start = startHereOf(topic, articles);
  const tags = tagsInTopic(articles);
  return `---
title: ${JSON.stringify(`${topic.name}: articles from ${SITE.brand}`)}
description: ${JSON.stringify(topic.description)}
canonical: ${topicUrl(topic.slug)}
articles: ${articles.length}
---

# ${topic.name}

${topic.description}

${start ? `## Start here\n\n- [${start.data.title}](${SITE.url}/${start.id}.md): ${start.data.description}\n\n` : ""}## Articles

${listMd(articles)}

## Tags in this topic

${tags.map((t) => `- [${t.name}](${SITE.url}/tags/${t.slug}.md): ${t.count}`).join("\n")}
`;
}

export function tagMarkdown(tag: { name: string; slug: string; description?: string; articles: Article[] }, description: string): string {
  return `---
title: ${JSON.stringify(`Articles tagged “${tag.name}”`)}
description: ${JSON.stringify(description)}
canonical: ${tagUrl(tag.slug)}
articles: ${tag.articles.length}
---

# ${tag.name}

${description}

## Articles

${listMd(tag.articles)}
`;
}

export function tagDescription(tag: { name: string; description?: string; articles: Article[] }) {
  const n = tag.articles.length;
  return tag.description ?? `${n} ${n === 1 ? "article" : "articles"} from the ${SITE.brand} team tagged “${tag.name}”: ${SITE.coverage}`;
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
