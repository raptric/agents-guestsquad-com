// Build checks across the whole site: broken internal links, page address clashes and broken redirects.
import siteData from "../data/site.json";
import redirects from "../data/redirects.json";

/** Addresses that are not content files. */
const FIXED = [
  "/", "/index.md", "/llms.txt", "/llms-full.txt", "/agents.md", "/search-index.json", "/sitemap.xml", "/rss.xml",
  "/robots.txt", "/openapi.json", "/webmcp.js", "/mcp", "/mcp/server-card", "/.well-known/ard.json", "/api/v1",
];
/** Top-level names an industry cannot use. */
const RESERVED = ["tags", "topics", "api", "mcp", "brand-assets", "_astro", ".well-known"];

/** "/a/b/?x#y" and "/a/b" are the same address. */
const norm = (path: string) => path.split(/[?#]/)[0].replace(/\/+$/, "") || "/";

export interface SiteContent {
  /** Published article ids ("<industry>/<slug>"), page ids, active industry slugs, topic and tag paths. */
  articles: string[];
  pages: string[];
  industries: string[];
  allIndustries: string[];
  topicPaths: string[];
  tagSlugs: string[];
  /** Text to scan for links, with the file it came from. */
  texts: { file: string; text: string }[];
}

export function siteErrors(c: SiteContent): string[] {
  const errors: string[] = [];
  for (const i of c.allIndustries)
    if (RESERVED.includes(i) || c.pages.includes(i)) errors.push(`src/data/industries.json: industry "${i}" clashes with an existing page address`);

  const withMd = [...c.articles, ...c.pages, ...c.industries].map((id) => `/${id}`).concat(c.topicPaths, c.tagSlugs.map((t) => `/tags/${t}`));
  const live = new Set([...FIXED, ...withMd, ...withMd.map((p) => `${p}.md`)].map(norm));
  const moved = new Set(Object.keys(redirects).map(norm));

  for (const [from, to] of Object.entries(redirects)) {
    if (live.has(norm(from))) errors.push(`src/data/redirects.json: "${from}" is a live page, so it cannot redirect`);
    if (!live.has(norm(to))) errors.push(`src/data/redirects.json: "${from}" redirects to "${to}", which does not exist`);
  }

  // Markdown links to this site: "](/path)" or "](https://agents.guestsquad.com/path)".
  for (const { file, text } of c.texts) {
    for (const [, href] of text.matchAll(/\]\(\s*<?([^)\s>]+)/g)) {
      const path = href.startsWith(siteData.url) ? href.slice(siteData.url.length) || "/" : href;
      if (!path.startsWith("/") || path.startsWith("//") || path.startsWith("/api/v1/")) continue;
      if (!live.has(norm(path)) && !moved.has(norm(path))) errors.push(`${file}: links to ${href}, which does not exist`);
    }
  }
  return errors;
}
