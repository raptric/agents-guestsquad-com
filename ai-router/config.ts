import type { RouterConfig, RouterMode } from "./types";

function getMode(): RouterMode {
  const envMode = process.env.AI_ROUTER_MODE as RouterMode | undefined;
  if (envMode && ["off", "monitor", "test", "active"].includes(envMode)) {
    return envMode;
  }
  // process.env.VERCEL is a system env var set by Vercel at build & runtime.
  // NODE_ENV is "production" on Vercel deployments (and also in local `next build`).
  // Use VERCEL first, fall back to NODE_ENV to be safe.
  if (process.env.VERCEL || process.env.NODE_ENV === "production") return "active";
  return "test";
}

function getEnabled(): boolean {
  if (process.env.AI_ROUTER_ENABLED === "false") return false;
  if (process.env.AI_ROUTER_ENABLED === "true") return true;
  return true;
}

export const aiRouterConfig: RouterConfig = {
  enabled: getEnabled(),
  mode: getMode(),
  logging: {
    enabled: true,
    logBrowsers: true,
    logCrawlers: true,
    localProvider: "jsonl",
    productionProvider: "console",
  },
  routes: [
    {
      id: "test-page",
      name: "Sample Test Page",
      path: "/ai-render-test",
      enabled: true,
      contentFile: "test-page.html",
      allowedCategories: ["simulation", "ai-search", "ai-retrieval"],
    },
    {
      id: "hotel-answering",
      name: "Hotel Answering Service",
      path: "/services/hotel-answering-service",
      enabled: false,
      contentFile: "hotel-answering.html",
      allowedCategories: ["ai-search", "ai-retrieval"],
    },
    {
      id: "home",
      name: "Homepage",
      path: "/",
      enabled: false,
      contentFile: "home.html",
      allowedCategories: ["ai-search", "ai-retrieval"],
    },
  ],
};
