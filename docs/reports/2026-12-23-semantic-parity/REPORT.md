# Nas House technical parity: implementation report (23 December 2026)

Negotiation tests ran against both live sites. Semantic changes were tested on a local build; they are not deployed.

## 1–3. Content negotiation results
Full headers: `content-negotiation-headers.json`. Tested: two Nas House articles and home page, one Guest Squad article and home page.

| Request | Nas House | Guest Squad (live) |
|---|---|---|
| `Accept: text/html` or `*/*` | HTML, `Vary: Accept, User-Agent` | HTML, no `Vary` |
| `Accept: text/markdown` | Markdown, `Vary: Accept` | HTML |
| `HEAD` with `Accept: text/markdown` | `text/markdown` | `text/html` |
| Explicit `.md` | Markdown | Markdown |

All responses: 200, `Cache-Control: public, max-age=0, must-revalidate`, an ETag, `x-vercel-cache`; no `Location` or `Content-Location`, so the URL does not change. HTML requests stayed HTML after Markdown requests.

**Nas House also switches on User-Agent.** With no Markdown request, `GPTBot` and `ClaudeBot` user agents received Markdown from the normal article URL. `PerplexityBot`, `ChatGPT-User` and `Googlebot` received HTML. Their documentation was not the source of this; it is observed behaviour (tested with user-agent strings, not from the crawlers' real addresses).

## 4. Negotiated vs explicit Markdown
Nas House: byte-identical on all three URLs (same hash and ETag). Guest Squad: no negotiated representation exists.

## 5–6. Recommendation (not implemented)
Confirmed behaviour, so it can be matched if you want it.
- **Approach:** in the post-build step, add routes to the Vercel build output: requests whose `Accept` contains `text/markdown` are served the existing `.md` file at the same URL, with `Vary: Accept` on both representations. No new content or dependency.
- **Complexity:** low for that rule. It ignores quality values (`text/markdown;q=0.1` would still get Markdown); honouring them needs Vercel Routing Middleware, which runs on each request.
- **Risks:** a cache serving the wrong format if `Vary` is missing on either response; behaviour can only be verified on a Vercel deployment.
- **Browsers and Googlebot:** neither asks for `text/markdown`, so both keep getting HTML. Canonicals stay as they are.
- **User-Agent switching:** I recommend against copying it. It serves crawlers something people do not see, and you previously asked to remove AI crawler routing from the main site.

## 7–8. Semantic HTML
Nas House already matched: `article` with `aria-labelledby`, `main`, breadcrumb, header, one H1, table of contents, CTA `aside`, related section.

Added: `data-std` on site header, article, breadcrumb, article header, takeaways, table of contents, article body, FAQ, CTA, related and footer; labelled `section` elements around takeaways and FAQs. Existing heading IDs are kept, so anchor links still work. Nas House's `quick-answer` region has no equivalent here and was not added. Visible text of all five articles is identical to the live pages.

## 9–10. Structured data
All five articles: Organization, WebSite, WebPage, BlogPosting, BreadcrumbList, FAQPage. Each FAQPage has the 5 visible questions and answers, matching the page text. `validator.schema.org`: 0 errors, 0 warnings on all five. This says nothing about eligibility for Google rich results.

## 11. Article image
The shared image returns 200 (`image/jpeg`, 1200×630), is crawlable and is used in Open Graph and BlogPosting. It is an advertisement ("Never Miss a Booking Call Again", "Book a 15-Min Demo"): it represents the company, not the article topics. Per-article images are now supported with an optional `image` front matter field (not exercised by any current article).

## 12. Accessibility
On all five: one H1, no skipped heading levels, unique IDs, valid `aria-labelledby` and fragment links, labelled `nav` elements, tables with `thead`, `time` elements for both dates, `alt` on every image. No screen reader or automated accessibility tool was run.

## 13–14. Regression and build
Build passes. Markdown files, llms files, agents.md, search index, sitemap and RSS are identical to the live versions. API, MCP, retired-URL and link tests pass as before.

One intended change: `wordCount` (and API `word_count`) no longer counts table rules and other Markdown syntax, so the numbers are lower than before.

## 15. Modified files
`src/lib/{portable,schema,site,corpus}.ts`, `src/content.config.ts`, `src/layouts/Base.astro`, `src/pages/[...slug].astro`, `src/components/{Header,Footer}.astro`, `src/styles/base.css` (keeps paragraph spacing inside the new sections), `docs/CONTENT-GUIDE.md`.

## 16. Limitations
- Not yet verified on Vercel.
- FAQ text is converted from Markdown for structured data, handling links, emphasis, lists, apostrophes and double quotes. Other typography (for example `--` in an answer) should be rechecked when first used.
- Quality-value and multi-type `Accept` headers were not tested on Nas House.

## Sample
`sample-article.html` and `sample-article.jsonld.json` (Hotel property knowledge base).
