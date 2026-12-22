import { SITE } from "./site";

const slugParam = (what: string) => ({ name: "slug", in: "path", required: true, schema: { type: "string" }, description: `${what} slug.` });
const industryParam = { name: "industry", in: "query", schema: { type: "string" }, description: "Industry slug. Omit for every industry." };
const filterParams = [
  industryParam,
  { name: "topic", in: "query", schema: { type: "string" }, description: "Topic slug." },
  { name: "tag", in: "query", schema: { type: "string" }, description: "Tag slug." },
];
const ok = (ref: string, d = "OK") => ({ description: d, content: { "application/json": { schema: { $ref: `#/components/schemas/${ref}` } } } });
const notFound = { description: "Not found", content: { "application/json": { schema: { $ref: "#/components/schemas/Error" } } } };

export const openapi = () => ({
  openapi: "3.1.0",
  info: {
    title: `${SITE.name} API`,
    version: "1.0.0",
    description: "Public, read-only JSON API for articles, topics and tags. No authentication. Content updates on every deployment.",
  },
  servers: [{ url: SITE.url }],
  paths: {
    "/api/v1": { get: { operationId: "apiIndex", summary: "API index", responses: { "200": { description: "Endpoint list" } } } },
    "/api/v1/articles": {
      get: {
        operationId: "listArticles", summary: "List or search articles",
        parameters: [
          { name: "q", in: "query", schema: { type: "string" }, description: "Optional keywords." }, ...filterParams,
          { name: "limit", in: "query", schema: { type: "integer", minimum: 1, maximum: 50, default: 20 } },
          { name: "offset", in: "query", schema: { type: "integer", minimum: 0, default: 0 } },
        ],
        responses: { "200": ok("ArticleList") },
      },
    },
    "/api/v1/articles/{slug}": {
      get: { operationId: "getArticle", summary: "Get one article with Markdown body", parameters: [slugParam("Article")], responses: { "200": ok("ArticleResponse"), "404": notFound } },
    },
    "/api/v1/search": {
      get: {
        operationId: "searchArticles", summary: "Search articles",
        parameters: [{ name: "q", in: "query", required: true, schema: { type: "string" } }, ...filterParams, { name: "limit", in: "query", schema: { type: "integer", default: 10 } }],
        responses: { "200": ok("ArticleList"), "400": notFound },
      },
    },
    "/api/v1/industries": { get: { operationId: "listIndustries", summary: "List industries", responses: { "200": { description: "Industries" } } } },
    "/api/v1/topics": { get: { operationId: "listTopics", summary: "List topics", parameters: [industryParam], responses: { "200": { description: "Topics" } } } },
    "/api/v1/topics/{slug}": { get: { operationId: "getTopic", summary: "Get a topic and its articles", parameters: [slugParam("Topic")], responses: { "200": { description: "Topic" }, "404": notFound } } },
    "/api/v1/tags": { get: { operationId: "listTags", summary: "List tags", responses: { "200": { description: "Tags" } } } },
    "/api/v1/tags/{slug}": { get: { operationId: "getTag", summary: "Get a tag and its articles", parameters: [slugParam("Tag")], responses: { "200": { description: "Tag" }, "404": notFound } } },
  },
  components: {
    schemas: {
      Error: { type: "object", properties: { error: { type: "object", properties: { code: { type: "string" }, message: { type: "string" } } } } },
      ArticleSummary: {
        type: "object",
        properties: {
          slug: { type: "string" }, industry: { type: "string" }, industry_name: { type: "string" }, title: { type: "string" }, description: { type: "string" }, topic: { type: "string" }, topic_name: { type: "string" },
          tags: { type: "array", items: { type: "string" } }, author: { type: "object", properties: { type: { type: "string" }, name: { type: "string" }, url: { type: "string", format: "uri" }, id: { type: "string", format: "uri" } } },
          publisher: { type: "object", properties: { type: { type: "string" }, name: { type: "string" }, url: { type: "string", format: "uri" }, id: { type: "string", format: "uri" } } },
          published: { type: "string", format: "date" }, updated: { type: "string", format: "date" },
          word_count: { type: "integer" }, url: { type: "string", format: "uri" }, markdown_url: { type: "string", format: "uri" }, api_url: { type: "string", format: "uri" },
        },
      },
      ArticleList: {
        type: "object",
        properties: {
          data: { type: "array", items: { $ref: "#/components/schemas/ArticleSummary" } },
          pagination: { type: "object", properties: { limit: { type: "integer" }, offset: { type: "integer" }, total: { type: "integer" }, has_more: { type: "boolean" } } },
        },
      },
      ArticleResponse: {
        type: "object",
        properties: {
          data: {
            allOf: [{ $ref: "#/components/schemas/ArticleSummary" }, {
              type: "object",
              properties: { markdown: { type: "string" }, faqs: { type: "array", items: { type: "object", properties: { q: { type: "string" }, a: { type: "string" } } } } },
            }],
          },
        },
      },
    },
  },
});
