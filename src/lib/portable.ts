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
