export const runtime = "nodejs";

import http from "node:http";
import { NextRequest, NextResponse } from "next/server";
import { aiRouterConfig } from "@/ai-router/config";

const IS_LOCAL = !process.env.VERCEL && process.env.NODE_ENV !== "production";

const ALLOWED_PATHS = new Set(aiRouterConfig.routes.map((r) => r.path));

function sanitizeUserAgent(ua: string): string {
  // Limit length and strip control characters
  return ua.slice(0, 500).replace(/[\x00-\x1f\x7f]/g, "");
}

function extractMetadata(html: string) {
  const title = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.trim() ?? null;
  const canonical = html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i)?.[1] ?? null;
  const h1Count = (html.match(/<h1[\s>]/gi) ?? []).length;
  const h2Count = (html.match(/<h2[\s>]/gi) ?? []).length;
  const h3Count = (html.match(/<h3[\s>]/gi) ?? []).length;
  const scriptCount = (html.match(/<script[\s>]/gi) ?? []).length;

  // Approximate visible text word count (strip tags)
  const textContent = html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  const wordCount = textContent.split(" ").filter(Boolean).length;

  return { title, canonical, h1Count, h2Count, h3Count, scriptCount, wordCount };
}

export async function POST(request: NextRequest) {
  let body: { path?: string; userAgent?: string; accept?: string; testRunId?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { path: reqPath, userAgent = "Mozilla/5.0", accept = "text/html", testRunId } = body;

  if (!reqPath || !ALLOWED_PATHS.has(reqPath)) {
    return NextResponse.json({ error: "Path not in registered route list" }, { status: 400 });
  }

  const cleanUA = sanitizeUserAgent(userAgent);
  const runId = testRunId ?? crypto.randomUUID();

  // Build URL using the request's own host (always localhost in dev)
  const host = request.headers.get("host") ?? "localhost:3000";
  const protocol = host.startsWith("localhost") ? "http" : "https";
  const targetUrl = `${protocol}://${host}${reqPath}`;

  const requestHeaders: Record<string, string> = {
    "User-Agent": cleanUA,
    "Accept": accept,
    "x-ai-router-test-run": runId,
  };

  // Use raw Node http to guarantee the request hits the full Next.js pipeline (including middleware).
  // Next.js's patched fetch() can short-circuit self-requests and bypass middleware in dev mode.
  function rawHttpGet(hostname: string, port: number, path: string, hdrs: Record<string, string>, redirectsLeft = 5): Promise<{
    status: number; headers: Record<string, string>; body: string; redirected: boolean;
  }> {
    return new Promise((resolve, reject) => {
      const req = http.request({ hostname, port, path, method: "GET", headers: hdrs }, (res) => {
        const loc = res.headers.location;
        if (loc && res.statusCode && res.statusCode >= 300 && res.statusCode < 400 && redirectsLeft > 0) {
          res.resume();
          const next = new URL(loc, `http://${hostname}:${port}${path}`);
          rawHttpGet(next.hostname, parseInt(next.port) || port, next.pathname + next.search, hdrs, redirectsLeft - 1)
            .then((r) => resolve({ ...r, redirected: true }))
            .catch(reject);
          return;
        }
        const resHeaders: Record<string, string> = {};
        for (const [k, v] of Object.entries(res.headers)) {
          if (typeof v === "string") resHeaders[k] = v;
          else if (Array.isArray(v)) resHeaders[k] = v[0] ?? "";
        }
        let body = "";
        res.setEncoding("utf8");
        res.on("data", (chunk) => { body += chunk; });
        res.on("end", () => resolve({ status: res.statusCode ?? 200, headers: resHeaders, body, redirected: false }));
        res.on("error", reject);
      });
      req.on("error", reject);
      req.end();
    });
  }

  const parsed = new URL(targetUrl);
  const isHttps = parsed.protocol === "https:";
  const defaultPort = isHttps ? 443 : 80;
  const start = Date.now();
  let httpResult: Awaited<ReturnType<typeof rawHttpGet>>;

  try {
    if (isHttps) {
      // Use fetch for HTTPS (Vercel production) — middleware runs server-side so no bypass issue
      const res = await fetch(targetUrl, { headers: requestHeaders, redirect: "follow" });
      const body = await res.text();
      const headers: Record<string, string> = {};
      res.headers.forEach((v, k) => { headers[k] = v; });
      httpResult = { status: res.status, headers, body, redirected: res.redirected };
    } else {
      httpResult = await rawHttpGet(parsed.hostname, parseInt(parsed.port) || defaultPort, parsed.pathname, requestHeaders);
    }
  } catch (err) {
    return NextResponse.json({ error: `Request failed: ${String(err)}` }, { status: 502 });
  }

  const duration = Date.now() - start;
  const responseBody = httpResult.body;
  const bodySize = Buffer.byteLength(responseBody, "utf-8");
  const responseHeaders = httpResult.headers;
  const redirected = httpResult.redirected;
  const finalUrl = targetUrl;

  const meta = extractMetadata(responseBody);
  const selectedVariant = responseHeaders["x-ai-router"] === "semantic" ? "semantic" : "original";
  const routerReason = responseHeaders["x-ai-router-reason"] ?? null;
  const contentType = responseHeaders["content-type"] ?? null;
  const httpStatus = httpResult.status;

  return NextResponse.json({
    testRunId: runId,
    crawlerProfile: cleanUA,
    requestHeaders,
    requestedUrl: targetUrl,
    finalUrl,
    httpStatus,
    responseHeaders,
    contentType,
    selectedVariant,
    routerDecisionReason: routerReason,
    durationMs: duration,
    bodySizeBytes: bodySize,
    redirected,
    ...meta,
    rawBody: responseBody.slice(0, 50000), // cap at 50KB
  });
}
