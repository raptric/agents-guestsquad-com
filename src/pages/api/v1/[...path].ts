import type { APIRoute } from "astro";
import { SITE } from "../../../lib/site";
import { CORS, json, apiError } from "../../../lib/http";
import {
  articleFull, articleSummary, getArticleBySlug, listIndustries, listTags, listTopics, searchArticles,
} from "../../../lib/corpus";

export const prerender = false;

const int = (v: string | null, d: number) => {
  const n = parseInt(v ?? "", 10);
  return Number.isFinite(n) ? n : d;
};

export const OPTIONS: APIRoute = () => new Response(null, { status: 204, headers: CORS });

export const GET: APIRoute = async ({ params, url }) => {
  const parts = (params.path ?? "").split("/").filter(Boolean);
  const q = url.searchParams;
  const [resource, id] = parts;

  if (!resource) {
    return json({
      name: `${SITE.name} API`,
      version: "1",
      description: "Public, read-only JSON API for the articles, topics and tags on Guest Squad Articles. No authentication.",
      authentication: "none",
      docs: `${SITE.url}/docs/`,
      openapi: `${SITE.url}/openapi.json`,
      mcp_server: `${SITE.url}/mcp`,
      endpoints: {
        articles: `${SITE.url}/api/v1/articles`,
        article: `${SITE.url}/api/v1/articles/{slug}`,
        search: `${SITE.url}/api/v1/search?q={query}`,
        industries: `${SITE.url}/api/v1/industries`,
        topics: `${SITE.url}/api/v1/topics`,
        topic: `${SITE.url}/api/v1/topics/{slug}`,
        tags: `${SITE.url}/api/v1/tags`,
        tag: `${SITE.url}/api/v1/tags/{slug}`,
      },
    });
  }

  if (resource === "articles" && !id) {
    const r = await searchArticles(q.get("q") ?? "", {
      industry: q.get("industry") ?? undefined,
      topic: q.get("topic") ?? undefined,
      tag: q.get("tag") ?? undefined,
      limit: int(q.get("limit"), 20),
      offset: int(q.get("offset"), 0),
    });
    return json({
      data: r.results,
      pagination: { limit: r.limit, offset: r.offset, total: r.total, has_more: r.offset + r.results.length < r.total },
    });
  }

  if (resource === "articles" && id) {
    const a = await getArticleBySlug(id);
    return a ? json({ data: articleFull(a) }) : apiError(404, "not_found", `No article with slug "${id}".`);
  }

  if (resource === "search") {
    const query = q.get("q")?.trim();
    if (!query) return apiError(400, "missing_query", "Provide a search query with ?q=.");
    const r = await searchArticles(query, { industry: q.get("industry") ?? undefined, topic: q.get("topic") ?? undefined, tag: q.get("tag") ?? undefined, limit: int(q.get("limit"), 10) });
    return json({ query, total: r.total, data: r.results });
  }

  if (resource === "industries" && !id) return json({ data: await listIndustries() });
  if (resource === "topics" && !id) return json({ data: await listTopics(q.get("industry") ?? undefined) });
  if (resource === "topics" && id) {
    const t = (await listTopics()).find((x) => x.slug === id);
    if (!t) return apiError(404, "not_found", `No topic with slug "${id}".`);
    const r = await searchArticles("", { topic: id, limit: 50 });
    return json({ data: { ...t, articles: r.results } });
  }

  if (resource === "tags" && !id) return json({ data: await listTags() });
  if (resource === "tags" && id) {
    const t = (await listTags()).find((x) => x.slug === id);
    if (!t) return apiError(404, "not_found", `No tag with slug "${id}".`);
    const r = await searchArticles("", { tag: id, limit: 50 });
    return json({ data: { ...t, articles: r.results } });
  }

  return apiError(404, "not_found", "Unknown endpoint. See /api/v1 for the list.");
};
