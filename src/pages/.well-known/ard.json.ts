import { SITE, ACTIVE_INDUSTRIES, lastUpdated } from "../../lib/site";

export const GET = async () => {
  const updated = `${await lastUpdated()}T00:00:00Z`;
  const host = SITE.url.replace("https://", "");
  const trust = { identity: SITE.url, identityType: "https" };
  return new Response(JSON.stringify({
    entries: [
      {
        identifier: `urn:air:${host}:mcp:guest-squad-articles`,
        displayName: `${SITE.name} MCP server`,
        type: "application/mcp-server-card+json",
        url: `${SITE.url}/mcp/server-card`,
        description: "Public, read-only MCP server (Streamable HTTP) for searching and reading Guest Squad articles. No authentication.",
        capabilities: ["search_articles", "get_article", "list_industries", "list_topics", "list_tags"],
        representativeQueries: [...ACTIVE_INDUSTRIES.flatMap((i) => i.queries ?? []), "what topics does Guest Squad write about"],
        tags: ["mcp", ...ACTIVE_INDUSTRIES.flatMap((i) => i.keywords ?? [])],
        updatedAt: updated,
        trustManifest: trust,
      },
      {
        identifier: `urn:air:${host}:api:articles-v1`,
        displayName: `${SITE.name} API`,
        type: "application/vnd.oai.openapi+json",
        url: `${SITE.url}/openapi.json`,
        description: "OpenAPI 3.1 description of the public, read-only JSON API (/api/v1) for articles, topics and tags. No authentication.",
        capabilities: ["listArticles", "getArticle", "searchArticles", "listTopics", "getTopic", "listTags", "getTag"],
        tags: ["openapi", ...ACTIVE_INDUSTRIES.flatMap((i) => (i.keywords ?? []).slice(0, 2))],
        updatedAt: updated,
        trustManifest: trust,
      },
    ],
  }, null, 2), { headers: { "Content-Type": "application/json; charset=utf-8", "Access-Control-Allow-Origin": "*" } });
};
