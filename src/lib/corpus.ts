import { SITE, TOPICS, articleUrl, getArticles, getTags, slugify, topicOf, type Article } from "./site";

/** Everything the API, MCP server and search index expose. Built from the same content collection as the pages,
 *  so a published article is included automatically on the next deploy. */

const wc = (s: string) => s.split(/\s+/).filter(Boolean).length;
const mdUrl = (slug: string) => `${SITE.url}/${slug}.md`;
const apiUrl = (slug: string) => `${SITE.url}/api/v1/articles/${slug}`;
const strip = (s: string) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/[*_`#>|]/g, " ");

export function articleSummary(a: Article) {
  const topic = topicOf(a);
  return {
    slug: a.id,
    title: a.data.title,
    description: a.data.description,
    topic: topic.slug,
    topic_name: topic.name,
    tags: a.data.tags,
    published: a.data.datePublished,
    updated: a.data.dateModified,
    word_count: wc(a.body ?? ""),
    url: articleUrl(a.id),
    markdown_url: mdUrl(a.id),
    api_url: apiUrl(a.id),
  };
}

export function articleFull(a: Article) {
  return {
    ...articleSummary(a),
    takeaways: a.data.takeaways,
    faqs: a.data.faqs,
    markdown: (a.body ?? "").trim(),
  };
}

const tokens = (s: string) =>
  s.toLowerCase().normalize("NFKD").replace(/[^a-z0-9\s-]/g, " ").split(/\s+/).filter((w) => w.length > 1);

export interface SearchOpts { topic?: string; tag?: string; limit?: number; offset?: number }

export async function searchArticles(query: string, opts: SearchOpts = {}) {
  const all = await getArticles();
  const q = tokens(query);
  const filtered = all.filter(
    (a) =>
      (!opts.topic || a.data.topic === opts.topic) &&
      (!opts.tag || a.data.tags.some((t) => slugify(t) === opts.tag)),
  );
  const scored = filtered
    .map((a) => {
      if (!q.length) return { a, score: 1 };
      const title = tokens(a.data.title).join(" ");
      const meta = tokens([a.data.description, topicOf(a).name, a.data.tags.join(" ")].join(" ")).join(" ");
      const body = tokens(strip((a.body ?? "") + " " + a.data.faqs.map((f) => f.q + " " + f.a).join(" "))).join(" ");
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

export async function listTopics() {
  const all = await getArticles();
  return TOPICS.map((t) => ({
    slug: t.slug,
    name: t.name,
    description: t.description,
    article_count: all.filter((a) => a.data.topic === t.slug).length,
    url: `${SITE.url}/topics/${t.slug}/`,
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
  return (await getArticles()).find((a) => a.id === slug);
}

export function headingsOf(a: Article): string[] {
  return [...(a.body ?? "").matchAll(/^##\s+(.+)$/gm)].map((m) => m[1].trim());
}
