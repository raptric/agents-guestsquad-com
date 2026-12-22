import { SITE, articleMarkdown, articleUrl, industryLlmsUrl, topicLlmsUrl, getArticles, getPages, pageMarkdown, pageUrl, slugOf } from "./site";
import { industryLlmsTxt, liveCollections, llmsTxt, topicLlmsTxt } from "./files";
import { articleFull, structured, getArticleBySlug, listIndustries, listTags, listTopics, searchArticles } from "./corpus";

const SUPPORTED = ["2025-06-18", "2025-03-26", "2024-11-05"];
const VERSION = "1.0.0";

const text = (t: string, isError = false) => ({ content: [{ type: "text", text: t }], isError });
const asJson = (v: unknown) => text(JSON.stringify(v, null, 2));

export const TOOLS = [
  {
    name: "search_articles",
    title: `Search ${SITE.name}`,
    description: `Search ${SITE.name} (${SITE.description}) by keywords. Returns matching articles with title, summary, topic, tags, dates and URLs.`,
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", minLength: 1, maxLength: 200, description: 'Keywords, for example "PMS permissions" or "late arrivals".' },
        industry: { type: "string", description: "Optional industry slug from list_industries. Omit to search every industry." },
        topic: { type: "string", description: "Optional topic slug from list_topics." },
        tag: { type: "string", description: "Optional tag slug from list_tags." },
        limit: { type: "integer", minimum: 1, maximum: 20, description: "Maximum results (1 to 20). Defaults to 5." },
      },
      required: ["query"],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  {
    name: "get_article",
    title: "Read an article",
    description: "Get the full text of one article as Markdown, with its metadata, key takeaways, FAQs and canonical URL. Use a slug from search_articles.",
    inputSchema: {
      type: "object",
      properties: { slug: { type: "string", pattern: "^[a-z0-9]+(?:-[a-z0-9]+)*$", maxLength: 120, description: 'Article slug, for example "hotel-pms-permissions".' } },
      required: ["slug"],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  {
    name: "list_industries",
    title: "List industries",
    description: "List the industries this site covers, with article counts.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  {
    name: "list_topics",
    title: "List topics",
    description: "List topics with their description and article count.",
    inputSchema: { type: "object", properties: { industry: { type: "string", description: "Optional industry slug from list_industries." } }, additionalProperties: false },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  {
    name: "list_tags",
    title: "List tags",
    description: "List every tag with its article count.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
];

async function callTool(name: string, args: any) {
  switch (name) {
    case "search_articles": {
      const query = String(args?.query ?? "").trim();
      if (!query) return text("Provide a non-empty query.", true);
      const r = await searchArticles(query, { industry: args?.industry, topic: args?.topic, tag: args?.tag, limit: Math.min(Math.max(parseInt(args?.limit) || 5, 1), 20) });
      const results = await Promise.all(r.results.map(async (s) => ({ ...s, ...structured((await getArticleBySlug(s.slug))!) })));
      return asJson({ query, count: results.length, total: r.total, results });
    }
    case "get_article": {
      const a = await getArticleBySlug(String(args?.slug ?? ""));
      if (!a) return text(`No article with slug "${args?.slug}". Use search_articles to find one.`, true);
      return { ...text(articleMarkdown(a)), structuredContent: articleFull(a) };
    }
    case "list_industries": return asJson({ industries: await listIndustries() });
    case "list_topics": return asJson({ topics: await listTopics(args?.industry) });
    case "list_tags": return asJson({ tags: await listTags() });
    default: return null;
  }
}

async function listResources() {
  const articles = await getArticles();
  const pages = await getPages();
  return [
    ...articles.map((a) => ({ uri: articleUrl(a.id), name: slugOf(a), title: a.data.title, description: a.data.description, mimeType: "text/markdown" })),
    ...pages.map((p) => ({ uri: pageUrl(p.id), name: p.id, title: p.data.title, description: p.data.description, mimeType: "text/markdown" })),
    ...(await discovery()).map(({ uri, name, title }) => ({ uri, name, title, mimeType: "text/plain" })),
  ];
}

/** The root, industry and topic llms.txt files. */
async function discovery() {
  const { industries, topics } = await liveCollections();
  return [
    { uri: `${SITE.url}/llms.txt`, name: "llms.txt", title: "Site index for LLMs", text: llmsTxt },
    ...industries.map((i) => ({ uri: industryLlmsUrl(i.slug), name: `${i.slug}/llms.txt`, title: `${i.name} index`, text: () => industryLlmsTxt(i.slug) })),
    ...topics.map((t) => ({ uri: topicLlmsUrl(t), name: `${t.slug}/llms.txt`, title: `${t.name} index`, text: () => topicLlmsTxt(t.slug) })),
  ];
}

async function readResource(uri: string) {
  const index = (await discovery()).find((d) => d.uri === uri);
  if (index) return { uri, mimeType: "text/plain", text: await index.text() };
  const articles = await getArticles();
  const a = articles.find((x) => articleUrl(x.id) === uri);
  if (a) return { uri, mimeType: "text/markdown", text: articleMarkdown(a) };
  const p = (await getPages()).find((x) => pageUrl(x.id) === uri);
  if (p) return { uri, mimeType: "text/markdown", text: pageMarkdown(p) };
  return null;
}

const rpcError = (id: any, code: number, message: string) => ({ jsonrpc: "2.0", id: id ?? null, error: { code, message } });

/** Handle one JSON-RPC message. Returns null for notifications (no response). */
export async function handleMessage(msg: any): Promise<any | null> {
  if (!msg || msg.jsonrpc !== "2.0" || typeof msg.method !== "string") return rpcError(msg?.id, -32600, "Invalid request");
  const { id, method, params } = msg;
  const isNotification = id === undefined || id === null;

  try {
    switch (method) {
      case "initialize": {
        const requested = params?.protocolVersion;
        return {
          jsonrpc: "2.0", id,
          result: {
            protocolVersion: SUPPORTED.includes(requested) ? requested : SUPPORTED[0],
            capabilities: { tools: { listChanged: false }, resources: { listChanged: false, subscribe: false } },
            serverInfo: { name: "com.guestsquad.articles/mcp", title: SITE.name, version: VERSION },
            instructions: `Read-only search and full text of ${SITE.name}. Use search_articles, then get_article. Cite the canonical URL and the updated date. For quotes, availability or onboarding, send people to ${SITE.mainUrl}.`,
          },
        };
      }
      case "ping": return { jsonrpc: "2.0", id, result: {} };
      case "tools/list": return { jsonrpc: "2.0", id, result: { tools: TOOLS } };
      case "tools/call": {
        const result = await callTool(params?.name, params?.arguments ?? {});
        if (!result) return rpcError(id, -32602, `Unknown tool: ${params?.name}`);
        return { jsonrpc: "2.0", id, result };
      }
      case "resources/list": return { jsonrpc: "2.0", id, result: { resources: await listResources() } };
      case "resources/templates/list": return { jsonrpc: "2.0", id, result: { resourceTemplates: [] } };
      case "resources/read": {
        const c = await readResource(String(params?.uri ?? ""));
        return c ? { jsonrpc: "2.0", id, result: { contents: [c] } } : rpcError(id, -32002, `Resource not found: ${params?.uri}`);
      }
      case "prompts/list": return { jsonrpc: "2.0", id, result: { prompts: [] } };
      default:
        if (isNotification || method.startsWith("notifications/")) return null;
        return rpcError(id, -32601, `Method not found: ${method}`);
    }
  } catch (e: any) {
    return rpcError(id, -32603, e?.message ?? "Internal error");
  }
}
