export const runtime = "nodejs";

import { NextRequest, NextResponse } from "next/server";
import { readLogs } from "@/ai-router/logger";

const IS_LOCAL = !process.env.VERCEL && process.env.NODE_ENV !== "production";

export async function GET(request: NextRequest) {
  const sp = request.nextUrl.searchParams;
  const limit = Math.min(parseInt(sp.get("limit") ?? "100", 10), 500);
  const offset = parseInt(sp.get("offset") ?? "0", 10);

  const { records, total } = await readLogs({
    limit,
    offset,
    path: sp.get("path") ?? undefined,
    crawler: sp.get("crawler") ?? undefined,
    variant: sp.get("variant") ?? undefined,
    simulated: sp.has("simulated") ? sp.get("simulated") === "true" : undefined,
    requestId: sp.get("requestId") ?? undefined,
    dateFrom: sp.get("dateFrom") ?? undefined,
    dateTo: sp.get("dateTo") ?? undefined,
  });

  return NextResponse.json({ records, total, limit, offset });
}
