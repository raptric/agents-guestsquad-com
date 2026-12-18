import { NextResponse } from "next/server";
import type { NextRequest, NextFetchEvent } from "next/server";
import { aiRouterConfig } from "./ai-router/config";
import { evaluateRequest } from "./ai-router/router";

export function middleware(request: NextRequest, event: NextFetchEvent) {
  const { pathname } = request.nextUrl;

  // --- Existing 410 routes (unchanged) ---
  if (pathname === "/resources/insights" || pathname.startsWith("/resources/insights/")) {
    return new NextResponse(null, { status: 410 });
  }
  if (pathname === "/pricing" || pathname === "/pilot") {
    return new NextResponse(null, { status: 410 });
  }

  // --- AI Router ---
  // Only intercept GET requests to configured paths
  if (request.method !== "GET") return NextResponse.next();

  const mappedRoute = aiRouterConfig.routes.find((r) => r.path === pathname);
  if (!mappedRoute) return NextResponse.next();

  const ua = request.headers.get("user-agent") ?? "";
  const accept = request.headers.get("accept") ?? "";
  const mode = aiRouterConfig.mode;

  const decision = evaluateRequest(pathname, ua, accept, mode);

  // Debug header — always added so we can confirm middleware ran and see the decision
  const debugInfo = `variant=${decision.selectedVariant};action=${decision.routingAction};category=${decision.crawlerCategory};mode=${mode}`;

  if (decision.selectedVariant === "semantic" && decision.routingAction === "render") {
    // Pass path/UA via request headers using NextResponse.rewrite's { request: { headers } } option.
    // This is the correct Next.js way to forward data to route handlers through internal rewrites.
    // (Headers set on the response object of rewrite() go to the client, not the target handler.)
    // Pass path/UA via request headers — NextResponse.rewrite({ request: { headers } })
    // forwards them to the route handler. This is the correct Next.js pattern; headers set
    // on the rewrite response object itself go to the client, not the internal handler.
    const reqHeaders = new Headers(request.headers);
    reqHeaders.set("x-ai-router-path", pathname);
    reqHeaders.set("x-ai-router-ua", ua.slice(0, 500));
    reqHeaders.set("x-ai-router-accept", accept.slice(0, 200));

    const url = request.nextUrl.clone();
    url.pathname = "/api/ai-router/serve";
    return NextResponse.rewrite(url, { request: { headers: reqHeaders } });
  }

  // Log browser/passthrough hits in the background so the Overview counter shows real page views
  const origin = request.nextUrl.origin;
  event.waitUntil(
    fetch(`${origin}/api/ai-router/log-passthrough`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        path: pathname,
        ua: ua.slice(0, 500),
        category: decision.crawlerCategory ?? "browser",
        reason: decision.routingReason,
      }),
    }).catch(() => {})
  );

  const res = NextResponse.next();
  res.headers.set("X-AI-Router-Debug", debugInfo);
  return res;
}

export const config = {
  matcher: [
    "/resources/insights",
    "/resources/insights/:path*",
    "/pricing",
    "/pilot",
    "/ai-render-test",
    "/services/hotel-answering-service",
    "/",
  ],
};
