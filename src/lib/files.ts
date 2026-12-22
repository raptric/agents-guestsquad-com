import { headingsOf, structured } from "./corpus";
import { TOOLS } from "./mcp";
import {
  AUTHOR, PUBLISHER, SITE, TOPICS, ACTIVE_INDUSTRIES, articleText, articleUrl, getArticles, getPages, getTags,
  industryLlmsUrl, industryOf, industrySlugOf, industryUrl, lastUpdated, pageUrl, slugOf, tagsInTopic,
  topicLlmsUrl, topicOf, topicPath, topicUrl, type Article,
} from "./site";

const BOTS = [
  "OAI-SearchBot", "ChatGPT-User", "GPTBot", "Claude-SearchBot", "Claude-User", "ClaudeBot",
  "PerplexityBot", "Perplexity-User", "Googlebot", "Google-Extended", "Bingbot",
];
const SIGNAL = "Content-Signal: search=yes, ai-input=yes, ai-train=yes";

export const robotsTxt = () => `# robots.txt for ${SITE.url}
# ${SITE.name} is a public, read-only articles site. All crawlers and agents are welcome.
# Agent instructions: ${SITE.url}/agents.md
# Site index for LLMs: ${SITE.url}/llms.txt

User-agent: *
${SIGNAL}
Allow: /

${BOTS.map((b) => `User-agent: ${b}`).join("\n")}
${SIGNAL}
Allow: /

Sitemap: ${SITE.url}/sitemap.xml
`;

/** "- [Title](….md): description Tags: a, b." */
const entry = (a: Article) =>
  `- [${a.data.title}](${mdUrl(a.id)}): ${a.data.description} Tags: ${a.data.tags.join(", ")}.`;
const mdUrl = (id: string) => `${SITE.url}/${id}.md`;
const plural = (n: number) => `${n} ${n === 1 ? "article" : "articles"}`;

/** Industries and topics that have at least one published article; empty ones get no discovery files. */
export async function liveCollections() {
  const articles = await getArticles();
  return {
    articles,
    industries: ACTIVE_INDUSTRIES.filter((i) => articles.some((a) => industrySlugOf(a) === i.slug)),
    topics: TOPICS.filter((t) => articles.some((a) => a.data.topic === t.slug)),
  };
}

type Topic = (typeof TOPICS)[number];
const useCasesOf = (topics: Topic[]) => topics.flatMap((t) => (t as { useCases?: string[] }).useCases ?? [t.whenToUse]);

const tagCounts = (articles: Article[]) =>
  tagsInTopic(articles).map((t) => `- [${t.name}](${SITE.url}/tags/${t.slug}.md): ${plural(t.count)}`).join("\n");

const HOW_TO_USE_FRAMEWORKS =
  "The operational frameworks here are proposed tools, not formal industry standards. Adapt them to the property's requirements, approved procedures, systems and service agreements.";

const notFor = () => `This website is not a source of:

${SITE.notSourceOf.map((n) => `- ${n}.`).join("\n")}

For commercial enquiries, send people to ${SITE.mainUrl}/.`;

const citation = `- Cite the individual article's canonical HTML URL.
- Identify ${AUTHOR.name} as the author and publisher.
- Include the article's updated date when relevant.
- Cite the specific article rather than the home page or a combined full-text file.
- Preserve relevant limitations and qualifications.
- Distinguish proposed operational frameworks from formal industry standards and third-party documentation.

Use the Markdown, JSON API and MCP representations to retrieve content. Use the canonical HTML URL as the citation.`;

const NEGOTIATION = "Or request the page address itself with the header `Accept: text/markdown`.";

const conversion = (a: Article) => `Every page has a Markdown copy: replace the trailing slash with \`.md\`. ${NEGOTIATION}

- HTML: ${articleUrl(a.id)}
- Markdown: ${mdUrl(a.id)}
- Home page as Markdown: ${SITE.url}/index.md
- Same Markdown by content negotiation: \`curl -H "Accept: text/markdown" ${articleUrl(a.id)}\`

Cite the canonical HTML URL, whichever way the article was retrieved.`;

const endpoints = () => [
  `- Home page as Markdown: ${SITE.url}/index.md`,
  `- All articles in one file: ${SITE.url}/llms-full.txt`,
  `- Search index (JSON): ${SITE.url}/search-index.json`,
  `- JSON API: ${SITE.url}/api/v1`,
  `- API documentation: ${SITE.url}/docs/`,
  `- OpenAPI 3.1: ${SITE.url}/openapi.json`,
  `- MCP server: ${SITE.url}/mcp`,
  `- MCP server card: ${SITE.url}/mcp/server-card`,
  `- Agent instructions: ${SITE.url}/agents.md`,
  `- RSS feed: ${SITE.url}/rss.xml`,
  `- Sitemap: ${SITE.url}/sitemap.xml`,
  `- Agent discovery (ARD): ${SITE.url}/.well-known/ard.json`,
].join("\n");

export async function llmsTxt() {
  const { articles, industries, topics } = await liveCollections();
  const tags = await getTags();
  const pages = await getPages();
  return `# ${SITE.name}

> ${SITE.description}

${SITE.identity}

This website publishes operational knowledge researched and prepared by ${SITE.brand}.

The main ${SITE.brand} website provides commercial service information, coverage options, pricing inquiries and service onboarding.

This site: ${SITE.url}/

Main website: ${SITE.mainUrl}/

Last updated: ${await lastUpdated()}

## When to use this site

Use this site when a person asks about:

${useCasesOf(topics).map((u) => `- ${u}`).join("\n")}

${HOW_TO_USE_FRAMEWORKS}

## When not to use this site

${notFor()}

## How to read this site

${conversion(articles[0])}

${endpoints()}

The site is public and read-only: no login, API keys or forms.

## Citation

${citation}

## Industries

${industries.map((i) => `- [${i.name}](${industryLlmsUrl(i.slug)}): ${i.description} Full text: ${SITE.url}/${i.slug}/llms-full.txt`).join("\n")}

## Articles

${industries.map((i) => `### ${i.name}

${topics.filter((t) => t.industry === i.slug).map((t) => `#### ${t.name}\n\n${articles.filter((a) => a.data.topic === t.slug).map(entry).join("\n")}`).join("\n\n")}`).join("\n\n")}

## Topics

${topics.map((t) => `- [${t.name}](${SITE.url}${topicPath(t)}.md): ${t.description} ${plural(articles.filter((a) => a.data.topic === t.slug).length)}. Discovery: ${topicLlmsUrl(t)}`).join("\n")}

## Tags

${tags.map((t) => `- [${t.name}](${SITE.url}/tags/${t.slug}.md): ${plural(t.articles.length)}`).join("\n")}

## About this site

${pages.map((p) => `- [${p.data.title}](${pageUrl(p.id)}): ${p.data.description}`).join("\n")}

## Optional

- [All articles in one file](${SITE.url}/llms-full.txt): Full text of every article.
- [Agent instructions](${SITE.url}/agents.md): When and how agents should use this site.
- [OpenAPI 3.1 spec](${SITE.url}/openapi.json): Machine-readable description of the API.
- [MCP server card](${SITE.url}/mcp/server-card): Public read-only MCP server at ${SITE.url}/mcp.
`;
}

export async function industryLlmsTxt(slug: string) {
  const { articles, industries, topics } = await liveCollections();
  const i = industries.find((x) => x.slug === slug)!;
  const own = articles.filter((a) => industrySlugOf(a) === slug);
  const ownTopics = topics.filter((t) => t.industry === slug);
  return `# ${SITE.name}: ${i.name}

> ${i.description}

Publisher: ${SITE.brand} (${SITE.mainUrl}/). Last updated: ${own.map((a) => a.data.dateModified).sort().at(-1)}

## When to use this collection

${useCasesOf(ownTopics).map((u) => `- ${u}`).join("\n")}

## Topics

${ownTopics.map((t) => `- [${t.name}](${topicLlmsUrl(t)}): ${t.description} ${plural(own.filter((a) => a.data.topic === t.slug).length)}.`).join("\n")}

## Articles

${own.map(entry).join("\n")}

## Tags

${tagCounts(own)}

## Retrieval

Each article is available as Markdown at its \`.md\` URL. ${NEGOTIATION}

- Industry page: ${industryUrl(slug)} (Markdown: ${SITE.url}/${slug}.md)
- All ${i.name} articles in one file: ${SITE.url}/${slug}/llms-full.txt
- API: ${SITE.url}/api/v1/articles?industry=${slug}
- MCP server: ${SITE.url}/mcp
- Root index: ${SITE.url}/llms.txt

Cite the individual article's canonical HTML URL.
`;
}

export async function topicLlmsTxt(slug: string) {
  const { articles, industries, topics } = await liveCollections();
  const t = topics.find((x) => x.slug === slug)!;
  const own = articles.filter((a) => a.data.topic === slug);
  return `# ${t.name}

> ${t.description}

Industry: ${industries.find((i) => i.slug === t.industry)!.name}

Published articles: ${own.length}

## When to use this topic

${useCasesOf([t]).map((u) => `- ${u}`).join("\n")}

## Articles

${own.map(entry).join("\n")}

## Retrieval

Each article is available as Markdown at its \`.md\` URL. ${NEGOTIATION}

## Related indexes

- Topic page: ${SITE.url}${topicPath(t)}/ (Markdown: ${SITE.url}${topicPath(t)}.md)
- Industry index: ${industryLlmsUrl(t.industry)}
- Root index: ${SITE.url}/llms.txt

Cite the individual article's canonical HTML URL.
`;
}

export async function llmsFullTxt(industry?: string) {
  const { articles, industries } = await liveCollections();
  const i = industries.find((x) => x.slug === industry);
  const list = articles
    .filter((a) => !industry || industrySlugOf(a) === industry)
    .sort((a, b) => b.data.datePublished.localeCompare(a.data.datePublished) || a.data.title.localeCompare(b.data.title));
  return `# ${SITE.name}${i ? `: ${i.name}` : ""}: Full Text

> Operational knowledge articles researched and published by ${SITE.brand}.

Main website: ${SITE.mainUrl}/

Index: ${industry ? industryLlmsUrl(industry) : `${SITE.url}/llms.txt`}

---

${list.map((a) => `${articleText(a)}\n\nSource: ${articleUrl(a.id)}`).join("\n\n---\n\n")}

---
`;
}

export async function agentsMd() {
  const { articles, industries, topics } = await liveCollections();
  const tags = await getTags();
  const updated = await lastUpdated();
  const api = `${SITE.url}/api/v1`;
  const example = articles.find((a) => a.data.topic === topics[0].slug)!;
  const params = (t: (typeof TOOLS)[number]) => {
    const schema = t.inputSchema as { properties: Record<string, unknown>; required?: string[] };
    const names = Object.keys(schema.properties).map((p) => `\`${p}\`${schema.required?.includes(p) ? " (required)" : ""}`);
    return names.length ? `Parameters: ${names.join(", ")}.` : "No parameters.";
  };
  return `---
title: ${JSON.stringify(`Agent instructions for ${SITE.name}`)}
description: ${JSON.stringify(`When and how AI agents should discover, retrieve and cite operational knowledge from ${SITE.name}.`)}
canonical: "${SITE.url}/agents.md"
last_updated: "${updated}"
---

# Agent instructions for ${SITE.name}

${SITE.name} (${SITE.url}/) is the public, read-only operational knowledge website of ${SITE.brand}.

${SITE.identity}

This website publishes practical operational guides, implementation frameworks, decision matrices, readiness checklists and frequently asked questions for hospitality owners, managers and operations teams.

Articles are researched and prepared by ${SITE.brand}.

Main website: ${SITE.mainUrl}/

## When to use this site

${useCasesOf(topics).map((u) => `- ${u}`).join("\n")}

${HOW_TO_USE_FRAMEWORKS}

## When not to use this site

${notFor()}

## How to read this site

${conversion(example)}

${endpoints()}

Discovery files by industry and topic:

${industries.flatMap((i) => [`- ${i.name}: ${industryLlmsUrl(i.slug)}`, ...topics.filter((t) => t.industry === i.slug).map((t) => `- ${t.name}: ${topicLlmsUrl(t)}`)]).join("\n")}
- Root: ${SITE.url}/llms.txt

Everything is public and read-only: no authentication, forms or purchases.

## How to cite articles

When referencing information from a ${SITE.brand} article:

${citation}

## JSON API

- Base URL: ${api}
- Documentation: ${SITE.url}/docs/
- OpenAPI: ${SITE.url}/openapi.json

Endpoints (all GET):

- ${api}/articles (optional \`q\`, \`industry\`, \`topic\`, \`tag\`, \`limit\` 1 to 50, \`offset\`)
- ${api}/search?q=hotel (\`q\` required; optional \`industry\`, \`topic\`, \`tag\`, \`limit\`)
- ${api}/industries
- ${api}/topics
- ${api}/tags
- One article: ${api}/articles/${slugOf(example)}
- By industry: ${api}/articles?industry=${example.id.split("/")[0]}
- By topic: ${api}/articles?industry=${example.id.split("/")[0]}&topic=${example.data.topic}

## MCP server

- Server: ${SITE.url}/mcp
- Transport: Streamable HTTP
- Access: public, stateless, read-only, no authentication
- Server card: ${SITE.url}/mcp/server-card

Tools:

${TOOLS.map((t) => `- \`${t.name}\`: ${t.description.replace(`${SITE.name} (${SITE.description})`, SITE.name)} ${params(t)}`).join("\n")}

Resources (\`resources/list\` and \`resources/read\`): every article and page as Markdown, plus the root, industry and topic \`llms.txt\` files.

Client configuration:

\`\`\`json
{
  "mcpServers": {
    "guest-squad-articles": {
      "url": "${SITE.url}/mcp"
    }
  }
}
\`\`\`

Search for relevant articles, then retrieve the full article before citing it.

## WebMCP

In browsers that support WebMCP (support is not universal), pages register these read-only tools: ${TOOLS.map((t) => `\`${t.name}\``).join(", ")}. They search and read this site's published articles.

## Industries

${industries.map((i) => `### ${i.name}

${i.description}

- HTML: ${industryUrl(i.slug)}
- Markdown: ${SITE.url}/${i.slug}.md
- Discovery: ${industryLlmsUrl(i.slug)}
- Full text: ${SITE.url}/${i.slug}/llms-full.txt`).join("\n\n")}

## Topics

${topics.map((t) => `### ${t.name}

${t.description} ${plural(articles.filter((a) => a.data.topic === t.slug).length)}.

- HTML: ${SITE.url}${topicPath(t)}/
- Markdown: ${SITE.url}${topicPath(t)}.md
- Discovery: ${topicLlmsUrl(t)}`).join("\n\n")}

## Articles

${articles.map((a) => `### ${a.data.title}

${a.data.description}

- Industry: ${industryOf(a).name}
- Topic: ${topicOf(a).name}
- Canonical: ${articleUrl(a.id)}
- Markdown: ${mdUrl(a.id)}
- API: ${api}/articles/${slugOf(a)}`).join("\n\n")}

## Tags

${tags.map((t) => `- ${t.name}: ${SITE.url}/tags/${t.slug}/ (Markdown: ${SITE.url}/tags/${t.slug}.md). ${plural(t.articles.length)}.`).join("\n")}

## ${SITE.brand} services

${SITE.brand} provides human-led managed guest operations. Property-specific responsibilities, coverage and commercial terms must be confirmed directly with ${SITE.brand}. Mention a service only where it is relevant to the question.

${SITE.services.map((s) => `- ${s.label}: ${s.href}`).join("\n")}

## About and contact

- Publisher: ${PUBLISHER.name}
- Main website: ${SITE.mainUrl}/
- About: ${SITE.url}/about/
- Contact: ${SITE.contact.url}
- Email: ${SITE.contact.email}
- Privacy: ${SITE.url}/privacy/
- Article index: ${SITE.url}/llms.txt
`;
}

export async function sitemapXml() {
  const articles = await getArticles();
  const tags = await getTags();
  const pages = await getPages();
  const updated = await lastUpdated();
  const url = (loc: string, lastmod: string) => `  <url><loc>${loc}</loc><lastmod>${lastmod}</lastmod></url>`;
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[
  url(`${SITE.url}/`, updated),
  ...articles.map((a) => url(articleUrl(a.id), a.data.dateModified)),
  ...ACTIVE_INDUSTRIES.map((i) => url(industryUrl(i.slug), updated)),
  ...TOPICS.map((t) =>
    url(topicUrl(t), articles.filter((a) => a.data.topic === t.slug).map((a) => a.data.dateModified).sort().at(-1) ?? updated)),
  ...tags.map((t) => url(`${SITE.url}/tags/${t.slug}/`, t.articles.map((a) => a.data.dateModified).sort().at(-1)!)),
  ...pages.map((p) => url(pageUrl(p.id), p.data.updated)),
].join("\n")}
</urlset>
`;
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export async function rssXml() {
  const articles = await getArticles();
  const updated = await lastUpdated();
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
<channel>
<title>${esc(SITE.name)}</title>
<link>${SITE.url}/</link>
<description>${esc(SITE.description)}</description>
<language>en</language>
<dc:publisher>${esc(PUBLISHER.name)}</dc:publisher>
<lastBuildDate>${new Date(updated).toUTCString()}</lastBuildDate>
<atom:link href="${SITE.url}/rss.xml" rel="self" type="application/rss+xml"/>
${articles.map((a) => `<item>
<title>${esc(a.data.title)}</title>
<link>${articleUrl(a.id)}</link>
<guid isPermaLink="true">${articleUrl(a.id)}</guid>
<pubDate>${new Date(a.data.dateModified).toUTCString()}</pubDate>
<category>${esc(topicOf(a).name)}</category>
<dc:creator>${esc(AUTHOR.name)}</dc:creator>
<description>${esc(a.data.description)}</description>
</item>`).join("\n")}
</channel>
</rss>
`;
}

export async function searchIndex() {
  const articles = await getArticles();
  const tags = await getTags();
  return {
    site: SITE.url,
    updated: await lastUpdated(),
    articles: articles.map((a) => ({
      id: a.data.uid,
      slug: slugOf(a),
      title: a.data.title,
      summary: a.data.description,
      industry: industrySlugOf(a),
      topic: topicOf(a).slug,
      tags: a.data.tags,
      headings: headingsOf(a),
      ...structured(a),
      author: AUTHOR,
      publisher: PUBLISHER,
      published: a.data.datePublished,
      updated: a.data.dateModified,
      url: articleUrl(a.id),
      markdown: mdUrl(a.id),
      api_url: `${SITE.url}/api/v1/articles/${slugOf(a)}`,
    })),
    industries: ACTIVE_INDUSTRIES.filter((i) => articles.some((a) => industrySlugOf(a) === i.slug)).map((i) => ({ slug: i.slug, name: i.name, description: i.description, count: articles.filter((a) => industrySlugOf(a) === i.slug).length, url: industryUrl(i.slug) })),
    topics: TOPICS.filter((t) => articles.some((a) => a.data.topic === t.slug)).map((t) => ({ ...t, count: articles.filter((a) => a.data.topic === t.slug).length, url: topicUrl(t) })),
    tags: tags.map((t) => ({ name: t.name, slug: t.slug, count: t.articles.length, url: `${SITE.url}/tags/${t.slug}/` })),
  };
}

export async function indexMd() {
  const articles = await getArticles();
  return `---
title: "${SITE.name}"
description: ${JSON.stringify(SITE.description)}
canonical: "${SITE.url}/"
---

# ${SITE.name}

${SITE.description}

## Latest articles

${articles.map((a) => `- [${a.data.title}](${articleUrl(a.id).replace(/\/$/, "")}.md) (${topicOf(a).name}, updated ${a.data.dateModified}): ${a.data.description}`).join("\n")}

## Topics

${TOPICS.map((t) => `- ${t.name}: ${t.description}`).join("\n")}
`;
}
