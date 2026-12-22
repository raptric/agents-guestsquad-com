---
title: "API and MCP server"
description: "Public, read-only JSON API, MCP server and WebMCP tools for Guest Squad Articles. No keys, no sign-up."
updated: "2026-12-23"
footer: false
order: 3
---

Everything on this site is also available to software. All of it is read-only and needs no authentication. New and updated articles appear in every interface after the next deployment, because they all read the same article files.

## JSON API

Base URL: `https://agents.guestsquad.com/api/v1`

| Endpoint | Returns |
| --- | --- |
| `GET /api/v1` | List of endpoints |
| `GET /api/v1/articles` | Articles. Optional `q`, `industry`, `topic`, `tag`, `limit` (1 to 50), `offset` |
| `GET /api/v1/articles/{slug}` | One article with its Markdown body and FAQs |
| `GET /api/v1/search?q=...` | Search results |
| `GET /api/v1/industries` | Industries covered. Search and topics also accept `industry` |
| `GET /api/v1/topics` and `/topics/{slug}` | Topics, and a topic with its articles |
| `GET /api/v1/tags` and `/tags/{slug}` | Tags, and a tag with its articles |

Errors are JSON: `{"error": {"code": "not_found", "message": "..."}}`. The machine-readable description is the [OpenAPI 3.1 spec](/openapi.json).

## MCP server

Endpoint: `https://agents.guestsquad.com/mcp`, Streamable HTTP, stateless, read-only.

- Tools: `search_articles`, `get_article`, `list_industries`, `list_topics`, `list_tags`.
- Resources: every article and page, as Markdown.
- Server card: [/mcp/server-card](/mcp/server-card). Discovery file: [/.well-known/ard.json](/.well-known/ard.json).

Add it to an MCP client as a remote server with the URL above. Example request:

```bash
curl -s https://agents.guestsquad.com/mcp \
  -H "Content-Type: application/json" -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"search_articles","arguments":{"query":"PMS permissions"}}}'
```

## WebMCP

In browsers that support WebMCP, every page registers the same five read-only tools, so an agent in the browser can search and read articles without scraping. The script is `/webmcp.js` and only reads this site's own files.

## Other files

[llms.txt](/llms.txt), [llms-full.txt](/llms-full.txt), [agents.md](/agents.md), [search-index.json](/search-index.json), [sitemap.xml](/sitemap.xml), [rss.xml](/rss.xml). 

## Markdown

Every page has a Markdown copy, available two ways:

- Its `.md` URL: replace the trailing slash with `.md`. The home page is `/index.md`.
- Content negotiation: request the page URL with `Accept: text/markdown`.

```bash
curl -H "Accept: text/markdown" https://agents.guestsquad.com/hospitality/hotel-pms-permissions/
```

HTML is returned unless Markdown is clearly preferred: it must be the only type listed, or carry the highest weight while HTML does not. A tie such as `text/markdown, text/html` returns HTML, and `q=0` rejects Markdown. Responses send `Vary: Accept`, and there is no switching by user agent. Cite the canonical HTML URL.
