// HTTP content negotiation: a page requested with Accept: text/markdown is answered with its
// existing .md file at the same URL. Added to the Vercel build output as routing rules, so the
// CDN serves static files and no function runs. Browsers and ordinary requests keep getting HTML.
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const params = "(\\s*;\\s*[a-pr-z][a-z0-9-]*=[^;,]*)*"; // any parameter except q
const top = (type) => `^(.*,)?\\s*${type}${params}(\\s*;\\s*q=1(\\.0*)?)?\\s*(,.*)?$`;

/** Markdown is listed with the highest weight (no q, or q=1). */
export const WANTS_MARKDOWN = top("text/markdown");
/** Markdown is the only type listed, with any weight above zero. */
export const ONLY_MARKDOWN = `^\\s*text/markdown${params}\\s*;\\s*q=0?\\.[0-9]*[1-9][0-9]*\\s*$`;
/** HTML carries the highest weight too: a tie or a browser, so HTML wins. */
export const WANTS_HTML = top("(text/html|application/xhtml\\+xml)");

const accept = (value) => ({ type: "header", key: "accept", value });

export function routesFor(pages) {
  const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const paths = `^/(${pages.map(escape).join("|")})/?$`;
  const vary = { Vary: "Accept" };
  return [
    { src: paths, headers: vary, continue: true },
    { src: "^/$", headers: vary, continue: true },
    { src: paths, has: [accept(WANTS_MARKDOWN)], missing: [accept(WANTS_HTML)], dest: "/$1.md", check: true },
    { src: "^/$", has: [accept(WANTS_MARKDOWN)], missing: [accept(WANTS_HTML)], dest: "/index.md", check: true },
    { src: paths, has: [accept(ONLY_MARKDOWN)], dest: "/$1.md", check: true },
    { src: "^/$", has: [accept(ONLY_MARKDOWN)], dest: "/index.md", check: true },
  ];
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const root = ".vercel/output/static";
  // Every Markdown file that has an HTML page beside it (agents.md has none).
  const pages = readdirSync(root, { recursive: true })
    .map((f) => f.replaceAll("\\", "/"))
    .filter((f) => f.endsWith(".md") && f !== "index.md")
    .map((f) => f.slice(0, -3))
    .filter((p) => existsSync(`${root}/${p}/index.html`))
    .sort();
  if (!pages.length) throw new Error("negotiate: no pages with a Markdown copy");
  const file = ".vercel/output/config.json";
  const config = JSON.parse(readFileSync(file, "utf8"));
  const at = config.routes.findIndex((r) => r.handle === "filesystem");
  if (at < 0) throw new Error("negotiate: no filesystem route in the build output");
  config.routes.splice(at, 0, ...routesFor(pages));
  writeFileSync(file, JSON.stringify(config, null, 2));
  console.log(`negotiate: ${pages.length + 1} pages answer Accept: text/markdown`);
}
