// Helpers for Markdown that leaves the site (.md files, llms files, API, MCP). Pure functions, no site imports.

const lf = (s: string) => s.replace(/\r\n/g, "\n");

/** Make every relative link in Markdown absolute against `base`. Code blocks and code spans are left alone. */
export function absolutize(markdown: string, base: string): string {
  const abs = (href: string) => (/^([a-z][a-z0-9+.-]*:|\/\/)/i.test(href) ? href : new URL(href, base).href);
  return lf(markdown)
    .split(/(```[\s\S]*?```|~~~[\s\S]*?~~~|`[^`\n]*`)/)
    .map((part, i) =>
      i % 2
        ? part
        : part
            .replace(/(\]\(\s*<?)([^)\s>]+)/g, (_, pre, href) => pre + abs(href))
            .replace(/^( {0,3}\[[^\]\n]+\]:[ \t]*<?)([^\s>]+)/gm, (_, pre, href) => pre + abs(href))
            .replace(/\b((?:href|src)=")([^"]*)"/g, (_, pre, href) => `${pre}${abs(href)}"`),
    )
    .join("");
}

/** The text under the first "## heading" that matches, up to the next "## ". */
function section(body: string, heading: RegExp): string {
  const parts = lf(body).split(/^## +/m).slice(1);
  const found = parts.find((p) => heading.test(p.split("\n")[0].trim()));
  return found ? found.slice(found.indexOf("\n") + 1).trim() : "";
}

/** The bullets of the article's "Key takeaways" section, word for word. */
export const takeawaysOf = (body: string): string[] =>
  [...section(body, /^key takeaways$/i).matchAll(/^[-*] +(.+)$/gm)].map((m) => m[1].trim());

/** Question and answer pairs from the article's FAQ section: one "### question" followed by its answer. */
export const faqsOf = (body: string): { q: string; a: string }[] =>
  section(body, /^(frequently asked questions|common questions|faqs?)$/i)
    .split(/^### +/m)
    .slice(1)
    .map((block) => {
      const [q, ...rest] = block.split("\n");
      return { q: q.trim(), a: rest.join("\n").trim() };
    })
    .filter((f) => f.q && f.a);

/** Markdown reduced to the text a reader sees, for structured data. */
export const plainText = (markdown: string): string =>
  lf(markdown)
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/^\s*(?:[-*+]|\d+\.)\s+/gm, "")
    .replace(/(\*\*|__|`)/g, "")
    .replace(/(^|\W)[*_]([^*_\n]+)[*_](?=\W|$)/g, "$1$2")
    .replace(/(\p{L})'(?=\p{L})/gu, "$1’") // the page renderer curls apostrophes and quotes
    .replace(/(^|[\s(])"([^"]+)"/g, "$1“$2”")
    .replace(/\s+/g, " ")
    .trim();

/** Words in a Markdown body, ignoring table rules, bullets and other syntax. */
export const wordCount = (markdown: string): number =>
  plainText(markdown).split(" ").filter((w) => /[\p{L}\p{N}]/u.test(w)).length;

/** Wrap the takeaways and FAQ parts of rendered article HTML in labelled sections. The text is unchanged. */
export function markRegions(html: string): string {
  const regions: [string, RegExp][] = [
    ["takeaways", /^<h2 id="(key-takeaways)"/],
    ["faq", /^<h2 id="(frequently-asked-questions|common-questions|faqs?)"/],
  ];
  return html
    .split(/(?=<h2[\s>])/)
    .map((part) => {
      for (const [name, heading] of regions) {
        const id = part.match(heading)?.[1];
        if (id) return `<section data-std="${name}" aria-labelledby="${id}">\n${part.trimEnd()}\n</section>\n`;
      }
      return part;
    })
    .join("");
}
