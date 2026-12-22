# Publishing refinements: implementation report (23 December 2026)

Tested on a local build and local server. Not yet deployed or tested on Vercel.

1. **Changes:** absolute links in all portable output; new Markdown article format; rebuilt llms.txt, llms-full.txt and agents.md; industry and topic discovery files; takeaways and FAQs read from article text; API, MCP, WebMCP, search index and OpenAPI updated; new homepage headline; article image in BlogPosting.
2. **Files:** `src/lib/{portable,files,site,corpus,mcp,openapi,schema}.ts`, `src/content.config.ts`, `src/pages/[...slug].astro`, `src/pages/[industry]/{llms.txt,llms-full.txt}.ts`, `src/pages/[industry]/topics/[topic]/llms.txt.ts`, `public/webmcp.js`, `src/data/{site,topics}.json`, `docs/CONTENT-GUIDE.md`. Article files are unchanged.
3. **New discovery endpoints:** `/hospitality/llms.txt`, `/hospitality/llms-full.txt`, `/hospitality/topics/remote-front-desk-implementation/llms.txt`, `/hospitality/topics/guest-operations/llms.txt`.
4. **Articles:** 5.
5. **Counts:** 1 active industry, 2 topics, 19 tags.
6. **Absolute URLs:** no relative Markdown links in 43 portable files; 88 distinct agentic URLs checked, none broken.
7. **Takeaways / FAQs:** 5 / 5 for each of the five articles, identical in search index, API, MCP and WebMCP, with the article wording.
8. **Article Markdown:** all 14 front matter fields, attribution line, full body and footer on all five.
9. **Full text:** root and Hospitality files hold all five bodies, one Source line each, no front matter.
10. **Hierarchy:** root links to industry, industry to topics, topics to article Markdown. No files are generated for empty industries or topics.
11. **JSON API:** listing, retrieval, search, industry/topic/tag filters, pagination, empty results, 400 and 404 pass; response fields match OpenAPI schemas.
12. **MCP:** initialize, version negotiation, tools/list, all five tools, filters and errors pass. See `mcp-requests-and-responses.json` (long values shortened).
13. **Server card:** 200, application/json.
14. **MCP resources:** supported. 13 resources (5 articles, 4 pages, 4 llms.txt), all readable.
15. **Content negotiation:** not supported. `Accept: text/markdown` on the live site returns HTML. Not advertised. Adding it means header-matched rewrites with `Vary: Accept` in the Vercel build output (small change, testable only on a deployment, with a risk of the CDN serving the wrong format).
16. **WebMCP:** five read-only tools registered and executed with a stand-in `modelContext`. No browser with native WebMCP support was available.
17. **Parity:** Markdown, full text, API and MCP bodies match the source article with internal links made absolute.
18. **Canonical and structured data:** canonicals unchanged; JSON-LD parses; one Organization node; BlogPosting image is the existing share image. Not run through an external validator.
19. **Sitemap and robots.txt:** 32 HTML URLs; no Markdown, text or API URLs; no Disallow rules.
20. **Legacy URLs:** all 35 retired HTML, Markdown and API addresses return 404; MCP returns not found for all seven (WebMCP checked with one).
21. **Production build:** passes.
22. **Open points:**
    - Five Guesty pages and one 911.gov page answer 403 to automated requests; check by hand.
    - Sitemap `lastmod` dates were not re-checked in this round.
    - Takeaways and FAQs are no longer accepted as front matter fields; write them in the article body.
    - The site header still links to three services; agents.md lists all eight.

Samples in this folder: `llms.txt`, `llms-full.txt`, `agents.md`, `hospitality-llms.txt`, `topic-llms.txt`, `article.md`, `api-article.json`, `mcp-get-article.json`.
