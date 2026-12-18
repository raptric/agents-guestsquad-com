import type { APIRoute } from "astro";
import { CORS } from "../../lib/http";
import { handleMessage } from "../../lib/mcp";

export const prerender = false;

const JSON_HEADERS = { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...CORS };

export const OPTIONS: APIRoute = () => new Response(null, { status: 204, headers: CORS });

// Stateless Streamable HTTP: POST only. No server-initiated streams, so GET and DELETE are not supported.
export const GET: APIRoute = () =>
  new Response(JSON.stringify({ error: "This MCP server is stateless. Send JSON-RPC with POST." }), { status: 405, headers: { ...JSON_HEADERS, Allow: "POST, OPTIONS" } });
export const DELETE: APIRoute = GET;

export const POST: APIRoute = async ({ request }) => {
  let body: any;
  try {
    body = await request.json();
  } catch {
    return new Response(JSON.stringify({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }), { status: 400, headers: JSON_HEADERS });
  }
  if (Array.isArray(body)) {
    const out = (await Promise.all(body.map(handleMessage))).filter((r) => r !== null);
    return out.length ? new Response(JSON.stringify(out), { headers: JSON_HEADERS }) : new Response(null, { status: 202, headers: CORS });
  }
  const res = await handleMessage(body);
  return res === null ? new Response(null, { status: 202, headers: CORS }) : new Response(JSON.stringify(res), { headers: JSON_HEADERS });
};
