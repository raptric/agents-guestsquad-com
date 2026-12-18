export const runtime = "nodejs";

import { NextResponse } from "next/server";
import { getStats } from "@/ai-router/logger";
import { aiRouterConfig } from "@/ai-router/config";
import { contentFileExists } from "@/ai-router/renderer";

export async function GET() {
  const stats = await getStats();

  const routesSummary = await Promise.all(
    aiRouterConfig.routes.map(async (r) => ({
      ...r,
      fileAvailable: await contentFileExists(r.contentFile),
    }))
  );

  return NextResponse.json({
    enabled: aiRouterConfig.enabled,
    mode: aiRouterConfig.mode,
    routes: routesSummary,
    totalRoutes: aiRouterConfig.routes.length,
    enabledRoutes: aiRouterConfig.routes.filter((r) => r.enabled).length,
    stats,
  });
}
