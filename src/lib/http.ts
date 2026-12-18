export const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept, Mcp-Session-Id, Mcp-Protocol-Version, Authorization",
  "Access-Control-Expose-Headers": "Mcp-Session-Id",
};

// Vercel's CDN cache is cleared on every deployment, so a new article is visible right after the next deploy.
const CACHE = "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400";

export function json(body: unknown, status = 200, extra: Record<string, string> = {}) {
  return new Response(JSON.stringify(body, null, 2), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": status === 200 ? CACHE : "no-store", ...CORS, ...extra },
  });
}

export const apiError = (status: number, code: string, message: string) => json({ error: { code, message } }, status);
