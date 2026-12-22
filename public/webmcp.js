/*
 * WebMCP tools for Guest Squad Articles (https://agents.guestsquad.com).
 *
 * Registers five read-only tools with the browser's model context so an AI agent in a WebMCP-capable
 * browser can search and read articles without scraping the page. Every tool reads same-origin static
 * files: /search-index.json and the Markdown twins (*.md). Nothing is written, sent or stored.
 * Articles published later appear automatically, because the index is rebuilt on every deploy.
 */
(function () {
  "use strict";
  var mc = document.modelContext || navigator.modelContext;
  if (!mc || typeof mc.registerTool !== "function") return;

  var cache = null;
  function loadIndex() {
    if (!cache) {
      cache = fetch("/search-index.json", { headers: { Accept: "application/json" } }).then(function (r) {
        if (!r.ok) throw new Error("Could not load the article index (HTTP " + r.status + ").");
        return r.json();
      });
      cache.catch(function () { cache = null; });
    }
    return cache;
  }

  function words(s) {
    return String(s || "").toLowerCase().normalize("NFKD").replace(/[^a-z0-9\s-]/g, " ").split(/\s+/)
      .filter(function (w) { return w.length > 1; });
  }

  function brief(a) {
    return { id: a.id, slug: a.slug, title: a.title, summary: a.summary, industry: a.industry, topic: a.topic, tags: a.tags,
             author: a.author, publisher: a.publisher, published: a.published, updated: a.updated, url: a.url, markdown_url: a.markdown, api_url: a.api_url,
             takeaways: a.takeaways, faqs: a.faqs };
  }

  function register(tool) {
    try {
      var r = mc.registerTool(tool);
      if (r && typeof r.catch === "function") r.catch(function () {});
    } catch (e) { /* already registered, e.g. after a bfcache restore */ }
  }

  var RO = { readOnlyHint: true };

  register({
    name: "search_articles",
    title: "Search Guest Squad articles",
    description: "Search Guest Squad Articles by keywords. Returns title, summary, topic, tags, dates and URLs.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", minLength: 1, maxLength: 200, description: 'Keywords, for example "PMS permissions".' },
        industry: { type: "string", description: "Optional industry slug from list_industries." },
        topic: { type: "string", description: "Optional topic slug from list_topics." },
        tag: { type: "string", description: "Optional tag slug from list_tags." },
        limit: { type: "integer", minimum: 1, maximum: 20, description: "Maximum results (1 to 20). Defaults to 5." }
      },
      required: ["query"],
      additionalProperties: false
    },
    annotations: RO,
    execute: function (input) {
      var q = words(input && input.query);
      var industry = (input && input.industry) || "";
      var topic = (input && input.topic) || "";
      var tag = (input && input.tag) || "";
      var limit = Math.min(Math.max(parseInt(input && input.limit, 10) || 5, 1), 20);
      return loadIndex().then(function (idx) {
        var tagInfo = tag ? idx.tags.filter(function (t) { return t.slug === tag; })[0] : null;
        var res = idx.articles
          .filter(function (a) { return (!industry || a.industry === industry) && (!topic || a.topic === topic) && (!tag || (tagInfo && a.tags.indexOf(tagInfo.name) !== -1)); })
          .map(function (a) {
            var title = words(a.title).join(" ");
            var meta = words([a.summary, a.topic, a.tags.join(" ")].join(" ")).join(" ");
            var body = words((a.headings || []).concat((a.faqs || []).map(function (f) { return f.q; })).join(" ")).join(" ");
            var score = 0;
            q.forEach(function (w) {
              if (title.indexOf(w) !== -1) score += 5;
              if (meta.indexOf(w) !== -1) score += 3;
              if (body.indexOf(w) !== -1) score += 1;
            });
            return { a: a, score: score };
          })
          .filter(function (r) { return r.score > 0; })
          .sort(function (x, y) { return y.score - x.score || (y.a.updated > x.a.updated ? 1 : -1); })
          .slice(0, limit)
          .map(function (r) { return brief(r.a); });
        return { query: input.query, count: res.length, results: res };
      });
    }
  });

  register({
    name: "get_article",
    title: "Read a Guest Squad article",
    description: "Get the full text of one article as Markdown, with title, dates and canonical URL. Use a slug from search_articles.",
    inputSchema: {
      type: "object",
      properties: { slug: { type: "string", pattern: "^[a-z0-9]+(?:-[a-z0-9]+)*$", maxLength: 120, description: 'Article slug, for example "hotel-pms-permissions".' } },
      required: ["slug"],
      additionalProperties: false
    },
    annotations: RO,
    execute: function (input) {
      var slug = String((input && input.slug) || "");
      return loadIndex().then(function (idx) {
        var a = idx.articles.filter(function (x) { return x.slug === slug; })[0];
        if (!a) return { error: "not_found", message: 'No article with slug "' + slug + '". Use search_articles to find one.' };
        return fetch(new URL(a.markdown).pathname, { headers: { Accept: "text/markdown" } }).then(function (r) {
          if (!r.ok) throw new Error("Could not load the article (HTTP " + r.status + ").");
          return r.text();
        }).then(function (md) { var out = brief(a); out.content = md; return out; });
      });
    }
  });

  register({
    name: "list_industries",
    title: "List Guest Squad industries",
    description: "List the industries this site covers, with article counts.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    annotations: RO,
    execute: function () { return loadIndex().then(function (idx) { return { industries: idx.industries }; }); }
  });

  register({
    name: "list_topics",
    title: "List Guest Squad topics",
    description: "List every topic with its description and article count.",
    inputSchema: { type: "object", properties: { industry: { type: "string", description: "Optional industry slug from list_industries." } }, additionalProperties: false },
    annotations: RO,
    execute: function (input) {
      var industry = (input && input.industry) || "";
      return loadIndex().then(function (idx) { return { topics: idx.topics.filter(function (t) { return !industry || t.industry === industry; }) }; });
    }
  });

  register({
    name: "list_tags",
    title: "List Guest Squad tags",
    description: "List every tag with its article count.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    annotations: RO,
    execute: function () { return loadIndex().then(function (idx) { return { tags: idx.tags }; }); }
  });
})();
