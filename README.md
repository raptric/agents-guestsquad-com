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

Create `src/content/articles/<slug>.md`:

```md
---
title: "Article title"
description: "One or two sentences. Used as the lead, meta description and llms.txt summary."
topic: "hotel-answering-service"   # must match a slug in src/data/topics.json
tags: ["pricing", "checklist"]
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
| Add an **article** | New file in `src/content/articles/` | Article page, `.md` twin, topic and tag pages, llms files, sitemap, RSS, search index |
| Add a **tag** | Just use it in an article's `tags` | Tag page, counts, sitemap, search index |
| Tag description or display name (optional) | `src/data/tags.json` | Tag page and meta description |
| Add a **page** (About, Privacy, ...) | New file in `src/content/pages/` (`footer: true` adds it to the footer) | Page, `.md` twin, sitemap, llms.txt |

An article whose `topic` is not in `topics.json` fails the build with a clear error, so typos never go live.

## What is generated

| URL | Purpose |
| --- | --- |
| `/<slug>/` and `/<slug>.md` | Article and its Markdown twin |
| `/index.md`, `/agents.md` | Home as Markdown, instructions for agents |
| `/llms.txt`, `/llms-full.txt` | Site index, all articles in one file |
| `/search-index.json` | Articles, topics and tags as JSON |
| `/sitemap.xml`, `/rss.xml`, `/robots.txt` | Standard discovery files |

No cookies, no analytics, no forms, no environment variables.
