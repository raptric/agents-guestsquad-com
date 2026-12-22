import { absolutize, faqsOf, takeawaysOf } from "./portable";
import { AUTHOR, PUBLISHER, SITE, TOPICS, ACTIVE_INDUSTRIES, industrySlugOf, industryOf, industryUrl, articleUrl, getArticles, getTags, slugOf, slugify, topicOf, topicUrl, type Article } from "./site";

/** Everything the API, MCP server and search index expose. Built from the same content collection as the pages,
 *  so a published article is included automatically on the next deploy. */

const wc = (s: string) => s.split(/\s+/).filter(Boolean).length;
const mdUrl = (slug: string) => `${SITE.url}/${slug}.md`;
const apiUrl = (slug: string) => `${SITE.url}/api/v1/articles/${slug}`;
const strip = (s: string) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/[*_`#>|]/g, " ");

export function articleSummary(a: Article) {
  const topic = topicOf(a);
  return {
    id: a.data.uid,
    slug: slugOf(a),
    title: a.data.title,
    description: a.data.description,
    industry: industrySlugOf(a),
    industry_name: industryOf(a).name,
    topic: topic.slug,
    topic_name: topic.name,
    tags: a.data.tags,
    author: AUTHOR,
    publisher: PUBLISHER,
    published: a.data.datePublished,
    updated: a.data.dateModified,
    word_count: wc(a.body ?? ""),
    url: articleUrl(a.id),
    markdown_url: mdUrl(a.id),
    api_url: apiUrl(slugOf(a)),
  };
}

/** Takeaways and FAQs, read from the article body so there is only one copy of them. */
export function structured(a: Article) {
  const url = articleUrl(a.id);
  return {
    takeaways: takeawaysOf(a.body ?? "").map((t) => absolutize(t, url)),
    faqs: faqsOf(a.body ?? "").map((f) => ({ q: f.q, a: absolutize(f.a, url) })),
  };
}

export function articleFull(a: Article) {
  return {
    ...articleSummary(a),
    ...structured(a),
    markdown: absolutize(a.body ?? "", articleUrl(a.id)).trim(),
  };
}

const tokens = (s: string) =>
  s.toLowerCase().normalize("NFKD").replace(/[^a-z0-9\s-]/g, " ").split(/\s+/).filter((w) => w.length > 1);

export interface SearchOpts { industry?: string; topic?: string; tag?: string; limit?: number; offset?: number }

export async function searchArticles(query: string, opts: SearchOpts = {}) {
  const all = await getArticles();
  const q = tokens(query);
  const filtered = all.filter(
    (a) =>
      (!opts.industry || industrySlugOf(a) === opts.industry) &&
      (!opts.topic || a.data.topic === opts.topic) &&
      (!opts.tag || a.data.tags.some((t) => slugify(t) === opts.tag)),
  );
  const scored = filtered
    .map((a) => {
      if (!q.length) return { a, score: 1 };
      const title = tokens(a.data.title).join(" ");
      const meta = tokens([a.data.description, topicOf(a).name, a.data.tags.join(" ")].join(" ")).join(" ");
      const body = tokens(strip(a.body ?? "")).join(" ");
      let score = 0;
      for (const w of q) {
        if (title.includes(w)) score += 5;
        if (meta.includes(w)) score += 3;
        const hits = body.split(w).length - 1;
        score += Math.min(hits, 5);
      }
      return { a, score };
    })
    .filter((r) => r.score > 0)
    .sort((x, y) => y.score - x.score || y.a.data.dateModified.localeCompare(x.a.data.dateModified));
  const offset = Math.max(opts.offset ?? 0, 0);
  const limit = Math.min(Math.max(opts.limit ?? 20, 1), 50);
  return { total: scored.length, results: scored.slice(offset, offset + limit).map((r) => articleSummary(r.a)), limit, offset };
}

export async function listIndustries() {
  const all = await getArticles();
  return ACTIVE_INDUSTRIES.map((i) => ({
    slug: i.slug,
    name: i.name,
    description: i.description,
    article_count: all.filter((a) => industrySlugOf(a) === i.slug).length,
    url: industryUrl(i.slug),
  }));
}

export async function listTopics(industry?: string) {
  const all = await getArticles();
  return TOPICS.filter((t) => !industry || t.industry === industry).map((t) => ({
    slug: t.slug,
    industry: t.industry,
    name: t.name,
    description: t.description,
    article_count: all.filter((a) => a.data.topic === t.slug).length,
    url: topicUrl(t),
    api_url: `${SITE.url}/api/v1/topics/${t.slug}`,
  }));
}

export async function listTags() {
  return (await getTags()).map((t) => ({
    slug: t.slug,
    name: t.name,
    description: t.description ?? null,
    article_count: t.articles.length,
    url: `${SITE.url}/tags/${t.slug}/`,
  }));
}

export async function getArticleBySlug(slug: string) {
  return (await getArticles()).find((a) => slugOf(a) === slug);
}

export function headingsOf(a: Article): string[] {
  return [...(a.body ?? "").matchAll(/^##\s+(.+)$/gm)].map((m) => m[1].trim());
}
