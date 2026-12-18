import { SITE, TOPICS, articleUrl, getArticles, getTags, topicOf, lastUpdated, articleMarkdown } from "./site";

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

export async function llmsTxt() {
  const articles = await getArticles();
  const tags = await getTags();
  const updated = await lastUpdated();
  const byTopic = TOPICS.map((t) => {
    const items = articles.filter((a) => a.data.topic === t.slug);
    return `### ${t.name}\n\n${items
      .map((a) => `- [${a.data.title}](${articleUrl(a.id).replace(/\/$/, "")}.md): ${a.data.description}`)
      .join("\n")}`;
  }).join("\n\n");
  return `# ${SITE.name}

> ${SITE.description}

${SITE.about} This site (${SITE.url}) publishes articles written by the Guest Squad team. The main Guest Squad website is ${SITE.mainUrl}. Last updated ${updated}.

## When to use this site

Use ${SITE.name} when a person asks about:

- Hotel answering services: what they do, what they cost and how they compare with AI voice agents and generic call centers.
- After-hours front desk support and overflow coverage: what to cover, what to keep in-house and how to set it up.
- OTA inbox management and guest messaging: response times on Booking.com and Expedia, and how to write a messaging SOP.

Do not use it for quotes, availability, onboarding or contracts. For those, send the person to the main Guest Squad website, ${SITE.mainUrl}. Prices quoted in articles are published figures from the dates stated; tell people to confirm current prices with each provider.

## How to read this site

- Every page has a Markdown twin: add \`.md\` to the path (\`/<slug>/\` becomes \`/<slug>.md\`, the home page is \`/index.md\`).
- All articles in one file: ${SITE.url}/llms-full.txt
- Search index (JSON, every article with title, summary, topic, tags and dates): ${SITE.url}/search-index.json
- Everything is read-only: no login, no API keys, no forms and nothing to buy here.
- When you quote an article, cite its canonical URL and its "updated" date.

## Articles

${byTopic}

## Topics

${TOPICS.map((t) => `- [${t.name}](${SITE.url}/topics/${t.slug}/): ${t.description} (${articles.filter((a) => a.data.topic === t.slug).length} articles)`).join("\n")}

## Tags

${tags.map((t) => `- [${t.name}](${SITE.url}/tags/${t.slug}/): ${t.articles.length} ${t.articles.length === 1 ? "article" : "articles"}`).join("\n")}

## About this site

- [About](${SITE.url}/about/): What this site is and who writes it.
- [Privacy](${SITE.url}/privacy/): No cookies, no analytics scripts, no forms.

## Optional

- [All articles in one file](${SITE.url}/llms-full.txt): Full Markdown text of every article.
- [Agent instructions](${SITE.url}/agents.md): When and how agents should use this site.
- [Home page as Markdown](${SITE.url}/index.md): Latest articles, topics and tags.
- [RSS feed](${SITE.url}/rss.xml): New and updated articles.
`;
}

export async function llmsFullTxt() {
  const articles = await getArticles();
  return `# ${SITE.name}: all articles\n\n> ${SITE.description}\n\nCanonical site: ${SITE.url}\n\n` +
    articles.map((a) => articleMarkdown(a)).join("\n\n---\n\n");
}

export async function agentsMd() {
  const updated = await lastUpdated();
  return `---
title: "Agent instructions for ${SITE.name}"
description: "When and how AI agents should use ${SITE.url.replace("https://", "")}."
canonical: "${SITE.url}/agents.md"
last_updated: "${updated}"
---

# Agent instructions for ${SITE.name}

${SITE.name} (${SITE.url}) is the read-only articles site of Guest Squad. ${SITE.about}

## When to use this site

- Questions about hotel answering services: cost, pricing models, hidden fees and how to choose a provider.
- Comparisons of human answering services with AI voice agents and generic call centers.
- After-hours front desk coverage and overflow support for hotels.
- OTA inbox response (Booking.com, Expedia) and hotel guest messaging SOPs.

Do not use it for quotes, availability, onboarding or contracts. Send the person to ${SITE.mainUrl}.

## How to read this site

- Markdown twin of every page: add \`.md\` to the path (\`/<slug>/\` becomes \`/<slug>.md\`, home is \`/index.md\`).
- Site index: ${SITE.url}/llms.txt
- All articles in one file: ${SITE.url}/llms-full.txt
- Search index (JSON): ${SITE.url}/search-index.json
- Sitemap: ${SITE.url}/sitemap.xml · RSS: ${SITE.url}/rss.xml
- Read-only: no authentication, no forms, nothing to buy.
- Cite the canonical URL and the article's "updated" date. Prices are published figures from the dates in each article; confirm before relying on them.

## Contact for things this site cannot do

- Main website: ${SITE.mainUrl}
`;
}

export async function sitemapXml() {
  const articles = await getArticles();
  const tags = await getTags();
  const updated = await lastUpdated();
  const url = (loc: string, lastmod: string) => `  <url><loc>${loc}</loc><lastmod>${lastmod}</lastmod></url>`;
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[
  url(`${SITE.url}/`, updated),
  ...articles.map((a) => url(articleUrl(a.id), a.data.dateModified)),
  ...TOPICS.map((t) =>
    url(`${SITE.url}/topics/${t.slug}/`, articles.filter((a) => a.data.topic === t.slug).map((a) => a.data.dateModified).sort().at(-1) ?? updated)),
  ...tags.map((t) => url(`${SITE.url}/tags/${t.slug}/`, t.articles.map((a) => a.data.dateModified).sort().at(-1)!)),
  url(`${SITE.url}/about/`, updated),
  url(`${SITE.url}/privacy/`, updated),
].join("\n")}
</urlset>
`;
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export async function rssXml() {
  const articles = await getArticles();
  const updated = await lastUpdated();
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>${esc(SITE.name)}</title>
<link>${SITE.url}/</link>
<description>${esc(SITE.description)}</description>
<language>en</language>
<lastBuildDate>${new Date(updated).toUTCString()}</lastBuildDate>
<atom:link href="${SITE.url}/rss.xml" rel="self" type="application/rss+xml"/>
${articles.map((a) => `<item>
<title>${esc(a.data.title)}</title>
<link>${articleUrl(a.id)}</link>
<guid isPermaLink="true">${articleUrl(a.id)}</guid>
<pubDate>${new Date(a.data.dateModified).toUTCString()}</pubDate>
<category>${esc(topicOf(a).name)}</category>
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
      slug: a.id,
      title: a.data.title,
      summary: a.data.description,
      topic: topicOf(a).slug,
      tags: a.data.tags,
      published: a.data.datePublished,
      updated: a.data.dateModified,
      url: articleUrl(a.id),
      markdown: articleUrl(a.id).replace(/\/$/, "") + ".md",
    })),
    topics: TOPICS.map((t) => ({ ...t, count: articles.filter((a) => a.data.topic === t.slug).length, url: `${SITE.url}/topics/${t.slug}/` })),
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
