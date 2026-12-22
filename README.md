# agents.guestsquad.com

Read-only articles site for Guest Squad, built with [Astro](https://astro.build) as static HTML and deployed on Vercel at https://agents.guestsquad.com.

The layout follows the "articles for agents" pattern: question-style guides for people, and a Markdown twin plus discovery files for AI assistants. Branding (logo, colors, Inter) is Guest Squad's.

## Develop

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
```

## Add an article

Create `src/content/articles/<industry>/<slug>.md`:

```md
---
title: "Article title"
description: "One or two sentences. Used as the lead, meta description and llms.txt summary."
topic: "guest-operations"   # must match a slug in src/data/topics.json
tags: ["escalation", "front-desk"]
datePublished: "2026-12-19"
dateModified: "2026-12-19"
faqs: [{"q": "Question?", "a": "Answer."}]
---

Body in Markdown. Use `##` headings; they become the table of contents.
```

Everything else is generated: the page, the `.md` twin, `llms.txt`, `llms-full.txt`, `sitemap.xml`, `rss.xml`, `search-index.json`, topic and tag pages and structured data.

## Where things are managed (no template edits needed)

| To change | Edit | Effect everywhere |
| --- | --- | --- |
| Site name, tagline, description, "what we are", main-site links, header link count | `src/data/site.json` | Header, footer, home, meta tags, llms.txt, agents.md, schema |
| Add or rename a **topic** | `src/data/topics.json` (slug, name, description, whenToUse) | Home filter chips, topic page, footer, llms.txt, agents.md, sitemap, search index |
| Add an **article** | New file in `src/content/articles/<industry>/` | Article page, `.md` twin, topic and tag pages, llms files, sitemap, RSS, search index |
| Add a **tag** | Just use it in an article's `tags` | Tag page, counts, sitemap, search index |
| Tag description or display name (optional) | `src/data/tags.json` | Tag page and meta description |
| Topic "Start here" article and main-site link | `startHere` and `mainPage` in `src/data/topics.json` | Topic page panel and "about" schema (newest article if `startHere` is missing) |
| Key takeaways box | `takeaways: ["...", "..."]` in an article's front matter | Box above the table of contents, plus the API |
| Add a **page** (About, Privacy, ...) | New file in `src/content/pages/` (`footer: true` adds it to the footer) | Page, `.md` twin, sitemap, llms.txt |

An article whose `topic` is not in `topics.json` fails the build with a clear error, so typos never go live.

## What is generated

| URL | Purpose |
| --- | --- |
| `/<slug>/` and `/<slug>.md` | Article and its Markdown twin (also served for `Accept: text/markdown`, see `scripts/negotiate.mjs`) |
| `/index.md`, `/agents.md` | Home as Markdown, instructions for agents |
| `/llms.txt`, `/llms-full.txt` | Site index, all articles in one file |
| `/search-index.json` | Articles, topics and tags as JSON |
| `/api/v1/*`, `/openapi.json` | Read-only JSON API (serverless) and its OpenAPI 3.1 spec |
| `/mcp`, `/mcp/server-card` | Stateless read-only MCP server (serverless) and its server card |
| `/webmcp.js` | WebMCP tools registered in supporting browsers |
| `/.well-known/ard.json` | Agent discovery index (MCP server and API) |
| `/docs/` | Public docs page, from `src/content/pages/docs.md` |
| `/sitemap.xml`, `/rss.xml`, `/robots.txt` | Standard discovery files |

No cookies, no analytics, no forms, no environment variables.

## How new articles reach the API, MCP server and WebMCP

They all read the same `src/content/articles/<industry>/` files as the pages. Push a new article to `main`; Vercel rebuilds and redeploys; the pages, `search-index.json`, `llms.txt`, the API, the MCP server and WebMCP all include it. Nothing else to update. Vercel clears its cache on every deploy, so there is no stale data.

## Industries (dev branch)

- Industries: `src/data/industries.json`. Set `active` to `true` to give one public pages.
- Topics: each entry in `src/data/topics.json` has an `industry` and a `status` (`active` or `planned`).
- Wording per industry (article card, header and footer links, home and agent text): the industry's entry in `industries.json`. Copy the Hospitality entry when activating a new one.
- Tags: only tags listed in `src/data/tags.json` (by key, name or alias) are accepted.
- Articles: `src/content/articles/<industry>/<slug>.md`, with `uid`, `status` (`draft`, `review`, `published`, `retired`). Author and publisher are the Guest Squad organization for every article (`authorship` in `src/data/site.json`). Only `published` articles appear anywhere. Optional: `reviewer`, `sources`, `relatedArticles`, `relatedServices`, `relatedIndustries`.
- Old links: `src/data/redirects.json`. Add an entry when a slug changes.
