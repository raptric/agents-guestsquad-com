import { SITE } from "../../lib/site";

export const GET = () =>
  new Response(JSON.stringify({
    $schema: "https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json",
    name: "com.guestsquad.articles/mcp",
    title: SITE.name,
    description: `Read-only search and full text of ${SITE.name}: hotel answering services, after-hours and overflow coverage, OTA inboxes and guest messaging.`,
    version: "1.0.0",
    websiteUrl: SITE.url,
    remotes: [{ type: "streamable-http", url: `${SITE.url}/mcp` }],
  }, null, 2), { headers: { "Content-Type": "application/json; charset=utf-8", "Access-Control-Allow-Origin": "*" } });
