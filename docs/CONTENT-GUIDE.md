# Content guide

How to add and change content. No code changes are needed for anything below.

After any change, run `npm run build`. If it ends with `Complete!`, the content is valid. If not, see [Fix a failed build](#fix-a-failed-build).

## Add an article

Create `src/content/articles/<industry>/<slug>.md`, for example `src/content/articles/hospitality/late-check-in-guide.md`. The file name becomes the address: `/hospitality/late-check-in-guide/`.

```markdown
---
uid: "HOSP-008"
status: "draft"
title: "The question the article answers"
description: "One or two sentences that answer it directly."
topic: "guest-operations"
tags: ["front desk", "checklist"]
datePublished: "2027-01-15"
dateModified: "2027-01-15"
---

Opening paragraph.

## A question as a heading

Text.
```

| Field | Required | What it is |
| --- | --- | --- |
| `uid` | yes | A unique ID that never changes. Use the next free number. |
| `status` | yes | `draft`, `review`, `published` or `retired`. Only `published` appears on the site. |
| `title`, `description` | yes | Page title and the direct answer under it. |
| `topic` | yes | A topic slug from `src/data/topics.json`, from the same industry. |
| `datePublished`, `dateModified` | yes | `YYYY-MM-DD`. |
| `tags` | no | Tags from `src/data/tags.json`. |
| `takeaways`, `faqs` | no | The key takeaways box and the common questions. |
| `reviewer` | no | Name shown as "Reviewed by". |
| `sources` | no | `[{"title":"Name of source","url":"https://..."}]` |
| `relatedArticles` | no | File names of published articles, without `.md`. |
| `relatedServices`, `relatedIndustries` | no | Stored with the article, not shown on the page yet. |

File names must be unique across all industries.

## Preview a draft

Run this on your computer, then open the article's address on the local server:

```powershell
$env:PREVIEW_DRAFTS="1"; npm run dev
```

It also shows planned topics. It never applies to a build or the live site. Until a draft has dates, the preview shows today.

Author and publisher are not set per article: every article is by the Guest Squad organization (`authorship` in `src/data/site.json`).

## Key takeaways and FAQs

Write them in the article text; the API, search index and MCP read them from there.

- `## Key takeaways`, followed by a bullet list.
- `## Frequently asked questions`, with one `### question` per answer.

## Share image

Optional: `image: /og/<slug>.jpg` in the front matter (1200x630, file under `public/`). Without it the shared Guest Squad image is used.

## Publish it

Add `datePublished` and `dateModified`, set the topic to `active` if it is planned, then:

Change `status` to `"published"`. Drafts are left out of the pages, search, API, MCP, sitemap, feeds and `llms.txt`.

## Add a tag

Add one entry to `src/data/tags.json`, then use it in an article:

```json
"late-check-in": { "name": "late check-in", "group": "operations", "aliases": ["late arrival"] }
```

A tag gets a page once a published article uses it.

## Add or turn on a topic

In `src/data/topics.json`, add an entry, or change a planned one to `"status": "active"`:

```json
{ "slug": "guest-operations", "name": "Guest Operations", "industry": "hospitality", "status": "active",
  "description": "Day to day guest requests and communication.", "whenToUse": "Guest requests and how to handle them." }
```

Optional: `startHere` (an article's file name) and `mainPage` (`{"label":"...","href":"https://..."}`).

## Turn on a new industry

1. In `src/data/industries.json`, copy every field of the Hospitality entry into the new industry: `summary`, `about`, `coverage`, `focus`, `homeTitle`, `keywords`, `queries`, `links`, `articleCta`, `footerCta`.
2. Rewrite each one for the new industry. The buttons and links need real pages on guestsquad.com.
3. Set `"active": true`.
4. Add at least one active topic and one published article, so the industry page is not empty.
5. Update the About, Contact and API docs pages in `src/content/pages/`, which are written for hotels.

## Rename or remove an article

- **Rename:** rename the file, fix links to it, and add the old address to `src/data/redirects.json`. Point any older redirect for that article at the new address too.

  ```json
  "/hospitality/old-name": "/hospitality/new-name/",
  "/hospitality/old-name.md": "/hospitality/new-name.md"
  ```

- **Remove or unpublish:** set `status` to `retired`, then fix or delete every link and redirect pointing to it. The build lists them.

## Fix a failed build

Each error line names the file.

| Message contains | What to do |
| --- | --- |
| `unknown tag` | Fix the spelling, or add the tag to `tags.json`. |
| `topic ... belongs to` | Pick a topic from the article's industry. |
| `is not active` | Turn on that topic or industry, or keep the article as a draft. |
| `already used` | Choose another `uid` or file name. |
| `related article` | Name a published article, or remove it from the list. |
| `links to ... which does not exist` | Fix the link, or publish the page it points to. |
| `redirects to ... which does not exist` | Point the redirect at a live page, or delete it. |
| `is a live page, so it cannot redirect` | Delete that redirect. |
| `clashes with an existing page` | Choose another industry slug. |
| `is missing` | Add that field to the active industry. |
| `put the file in a folder` | Move the file into `articles/<industry>/`. |

An error about a field's type or a missing `uid`, or `status` comes from the article's front matter. Compare it with the template above.

## Test results (local, `dev` branch)

- Build passes with the seven published articles.
- The build fails on: an unknown tag, a link to a draft article, an industry named like an existing page, and a redirect to a missing page.
- The article template above builds.
- The retired legacy articles return 404 and are not redirected (see MIGRATION.md).
- Home, industry, article, topic, tag and About pages, Markdown copies, sitemap, `llms.txt`, API and MCP server card respond.
- Not tested: the in-browser (WebMCP) tools in a supporting browser, and anything on Vercel.
