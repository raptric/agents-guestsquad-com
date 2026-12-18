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
topic: "hotel-answering-service"   # one of the slugs in src/lib/site.ts (TOPICS)
tags: ["pricing", "checklist"]
datePublished: "2026-12-19"
dateModified: "2026-12-19"
faqs: [{"q": "Question?", "a": "Answer."}]
---

Body in Markdown. Use `##` headings; they become the table of contents.
```

Everything else is generated: the page, the `.md` twin, `llms.txt`, `llms-full.txt`, `sitemap.xml`, `rss.xml`, `search-index.json`, topic and tag pages and structured data.

## What is generated

| URL | Purpose |
| --- | --- |
| `/<slug>/` and `/<slug>.md` | Article and its Markdown twin |
| `/index.md`, `/agents.md` | Home as Markdown, instructions for agents |
| `/llms.txt`, `/llms-full.txt` | Site index, all articles in one file |
| `/search-index.json` | Articles, topics and tags as JSON |
| `/sitemap.xml`, `/rss.xml`, `/robots.txt` | Standard discovery files |

No cookies, no analytics, no forms, no environment variables.
