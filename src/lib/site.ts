import { getCollection, type CollectionEntry } from "astro:content";

import siteData from "../data/site.json";
import topicsData from "../data/topics.json";
import tagsData from "../data/tags.json";
import industriesData from "../data/industries.json";
import { siteErrors } from "./checks";
import { absolutize } from "./portable";

/** Local review only: `PREVIEW_DRAFTS=1 npm run dev` shows drafts. Never applies to a build. */
const PREVIEW = import.meta.env.DEV && process.env.PREVIEW_DRAFTS === "1";

type Link = { label: string; href: string };
type Cta = { heading: string; text: string; buttons: (Link & { primary?: boolean })[] };
/** An industry's own wording and links. Required once the industry is active. */
export type Industry = {
  slug: string; name: string; description: string; active: boolean;
  about?: string; coverage?: string; focus?: string; homeTitle?: string;
  keywords?: string[]; queries?: string[]; links?: Link[];
  articleCta?: Cta; footerCta?: { heading: string; primary: Link; secondary: Link };
};
/** Every article, in every industry, is authored and published by the organization. Set in site.json. */
export const AUTHOR = { ...siteData.authorship, id: siteData.orgId };
export const PUBLISHER = AUTHOR;

export const INDUSTRIES = industriesData as Industry[];
export const ACTIVE_INDUSTRIES = INDUSTRIES.filter((i) => i.active);

const joined = (key: "about" | "coverage" | "focus") => ACTIVE_INDUSTRIES.map((i) => i[key]).join(" ");

/** Site-wide wording is built from the active industries. */
export const SITE = {
  ...siteData,
  about: joined("about"),
  coverage: joined("coverage"),
  focus: joined("focus"),
  homeTitle: ACTIVE_INDUSTRIES.length === 1 ? ACTIVE_INDUSTRIES[0].homeTitle! : `Guides for ${ACTIVE_INDUSTRIES.map((i) => i.name).join(", ")}`,
};

/** The industry a page belongs to. Shared pages use it too while only one industry is live. */
export const scopeOf = (slug?: string) =>
  INDUSTRIES.find((i) => i.slug === slug) ?? (ACTIVE_INDUSTRIES.length === 1 ? ACTIVE_INDUSTRIES[0] : undefined);
/** Header, menu and footer links: the industry's services, then the main site. */
export const linksFor = (slug?: string): Link[] => [
  ...(scopeOf(slug)?.links ?? ACTIVE_INDUSTRIES.flatMap((i) => i.links ?? [])),
  ...siteData.mainLinks,
];
/** Topics with public pages. Planned topics stay in topics.json and get no page. */
export const TOPICS = topicsData.filter((t) => t.status === "active" || PREVIEW);

type TagMeta = { name: string; group?: string; aliases?: string[]; description?: string };
const TAG_META = tagsData as unknown as Record<string, TagMeta>;

type Entry = CollectionEntry<"articles">;
/** A published (or previewed) article, so author and dates are always set. */
export type Article = Entry & { data: { datePublished: string; dateModified: string } };
export type Page = CollectionEntry<"pages">;

export const slugify = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

// Article ids are "<industry>/<slug>", taken from the folder the file is in.
export const slugOf = (a: Entry) => a.id.split("/").pop()!;
export const industrySlugOf = (a: Entry) => a.id.split("/")[0];
export const industryOf = (a: Entry) => INDUSTRIES.find((i) => i.slug === industrySlugOf(a))!;

/** Tag slug for any accepted spelling: the key, the display name or an alias. */
const TAG_LOOKUP = new Map<string, string>(
  Object.entries(TAG_META).flatMap(([slug, m]) => [slug, m.name, ...(m.aliases ?? [])].map((s) => [slugify(s), slug] as [string, string])),
);

/** Checks every article file. Any problem stops the build. */
function validate(all: Entry[], pages: Page[]) {
  const errors: string[] = [];
  for (const i of ACTIVE_INDUSTRIES)
    for (const key of ["about", "coverage", "focus", "homeTitle", "keywords", "queries", "links", "articleCta", "footerCta"] as const)
      if (!i[key]) errors.push(`src/data/industries.json: active industry "${i.slug}" is missing "${key}"`);
  const uids = new Set<string>();
  const slugs = new Set<string>();
  const published = new Set(all.filter((a) => a.data.status === "published").map(slugOf));
  for (const a of all) {
    const at = `src/content/articles/${a.id}.md`;
    const industry = a.id.split("/").length === 2 ? industryOf(a) : undefined;
    if (!industry) errors.push(`${at}: put the file in a folder named after an industry in industries.json`);
    const topic = topicsData.find((t) => t.slug === a.data.topic)!;
    if (industry && topic.industry !== industry.slug) errors.push(`${at}: topic "${topic.slug}" belongs to ${topic.industry}, not ${industry.slug}`);
    if (uids.has(a.data.uid)) errors.push(`${at}: uid "${a.data.uid}" is already used`);
    if (slugs.has(slugOf(a))) errors.push(`${at}: slug "${slugOf(a)}" is already used`);
    uids.add(a.data.uid);
    slugs.add(slugOf(a));
    for (const t of a.data.tags) if (!TAG_LOOKUP.has(slugify(t))) errors.push(`${at}: unknown tag "${t}". Add it to src/data/tags.json`);
    for (const i of a.data.relatedIndustries) if (!INDUSTRIES.some((x) => x.slug === i)) errors.push(`${at}: unknown related industry "${i}"`);
    if (a.data.status !== "published") continue;
    for (const key of ["datePublished", "dateModified"] as const) if (!a.data[key]) errors.push(`${at}: published, but "${key}" is missing`);
    if (industry && !industry.active) errors.push(`${at}: published, but the ${industry.slug} industry is not active`);
    if (topic.status !== "active") errors.push(`${at}: published, but topic "${topic.slug}" is not active`);
    for (const r of a.data.relatedArticles) if (!published.has(r)) errors.push(`${at}: related article "${r}" does not exist or is not published`);
  }
  const live = all.filter((a) => a.data.status === "published");
  errors.push(
    ...siteErrors({
      articles: live.map((a) => a.id),
      pages: pages.map((p) => p.id),
      industries: ACTIVE_INDUSTRIES.map((i) => i.slug),
      allIndustries: INDUSTRIES.map((i) => i.slug),
      topicPaths: topicsData.filter((t) => t.status === "active").map((t) => `/${t.industry}/topics/${t.slug}`),
      tagSlugs: live.flatMap((a) => a.data.tags.map((t) => TAG_LOOKUP.get(slugify(t))!)).filter(Boolean).map((k) => slugify(TAG_META[k].name)),
      texts: [
        ...live.map((a) => ({
          file: `src/content/articles/${a.id}.md`,
          text: a.body ?? "",
        })),
        ...pages.map((p) => ({ file: `src/content/pages/${p.id}.md`, text: p.body ?? "" })),
      ],
    }),
  );
  if (errors.length) throw new Error("Content errors:\n" + errors.join("\n"));
}

/** Published articles only, so drafts never reach a page, feed, index or API. */
export async function getArticles(): Promise<Article[]> {
  const all = await getCollection("articles");
  validate(all, await getCollection("pages"));
  const today = new Date().toISOString().slice(0, 10);
  return all
    .filter((a) => a.data.status === "published" || (PREVIEW && a.data.status !== "retired"))
    // The defaults only ever fill in for previewed drafts: validate() rejects a published article without them.
    .map((a) => ({ ...a, data: { ...a.data, datePublished: a.data.datePublished ?? today, dateModified: a.data.dateModified ?? today, tags: [...new Set(a.data.tags.map((t) => TAG_META[TAG_LOOKUP.get(slugify(t))!].name))] } }))
    .sort((a, b) => b.data.dateModified.localeCompare(a.data.dateModified) || a.data.title.localeCompare(b.data.title));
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

export const topicPath = (t: { slug: string; industry: string }) => `/${t.industry}/topics/${t.slug}`;
export const topicUrl = (t: { slug: string; industry: string }) => `${SITE.url}${topicPath(t)}/`;
export const industryUrl = (slug: string) => `${SITE.url}/${slug}/`;
export const industryLlmsUrl = (slug: string) => `${SITE.url}/${slug}/llms.txt`;
export const topicLlmsUrl = (t: { slug: string; industry: string }) => `${SITE.url}${topicPath(t)}/llms.txt`;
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
  articles.find((a) => slugOf(a) === (topic as any).startHere) ?? articles[0];

const listMd = (articles: Article[]) =>
  articles.map((a) => `- [${a.data.title}](${SITE.url}/${a.id}.md): ${a.data.description}`).join("\n");

export function topicMarkdown(topic: (typeof TOPICS)[number], articles: Article[]): string {
  const start = startHereOf(topic, articles);
  const tags = tagsInTopic(articles);
  return `---
title: ${JSON.stringify(`${topic.name}: articles from ${SITE.brand}`)}
description: ${JSON.stringify(topic.description)}
canonical: ${topicUrl(topic)}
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

/** Absolute URL of the article's share image, or the site-wide one. */
export const imageUrl = (a?: Article) => new URL(a?.data.image ?? "/brand-assets/articles-share.jpg", SITE.url).href;
export const fmtDate = (iso: string, long = false) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", {
    day: "numeric",
    month: long ? "long" : "short",
    ...(long ? { year: "numeric" as const } : {}),
    timeZone: "UTC",
  });

/** "By Guest Squad. Published …" line followed by the whole body, with every link absolute. */
export function articleText(a: Article): string {
  const by = `By ${AUTHOR.name}. Published ${a.data.datePublished}, updated ${a.data.dateModified}. Industry: ${industryOf(a).name}. Topic: ${topicOf(a).name}. Tags: ${a.data.tags.join(", ")}.`;
  return `# ${a.data.title}\n\n${by}\n\n${absolutize(a.body ?? "", articleUrl(a.id)).trim()}`;
}

export function articleMarkdown(a: Article): string {
  const q = JSON.stringify; // a JSON string or array is also valid YAML
  const meta = {
    title: a.data.title, description: a.data.description, canonical: articleUrl(a.id),
    published: a.data.datePublished, updated: a.data.dateModified, last_updated: a.data.dateModified,
    author: AUTHOR.name, author_type: AUTHOR.type, publisher: PUBLISHER.name, publisher_url: PUBLISHER.url,
    industry: industryOf(a).name, topic: topicOf(a).name, tags: a.data.tags, lang: "en",
  };
  return `---
${Object.entries(meta).map(([k, v]) => `${k}: ${q(v)}`).join("\n")}
---

${articleText(a)}

---

HTML version: ${articleUrl(a.id)}

Published by ${PUBLISHER.name}.

Main website: ${SITE.mainUrl}/

Contact: ${SITE.contact.url}

Email: ${SITE.contact.email}

Site index for agents: ${SITE.url}/llms.txt
`;
}

export function industryMarkdown(industry: (typeof INDUSTRIES)[number], articles: Article[]): string {
  const topics = TOPICS.filter((t) => t.industry === industry.slug);
  return `---
title: ${JSON.stringify(industry.name)}
description: ${JSON.stringify(industry.description)}
canonical: ${industryUrl(industry.slug)}
articles: ${articles.length}
---

# ${industry.name}

${industry.description}

## Topics

${topics.map((t) => `- [${t.name}](${SITE.url}${topicPath(t)}.md): ${t.description}`).join("\n")}

## Articles

${listMd(articles)}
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

${absolutize(p.body ?? "", pageUrl(p.id)).trim()}
`;
}
