// Pure module — no Node.js APIs, Edge-compatible
import type { RouterDecision, RouterMode, CrawlerCategory, VerificationStatus } from "./types";
import { aiRouterConfig } from "./config";
import { identifyCrawler } from "./crawlers";

const SAFE_CONTENT_FILES = new Set(
  aiRouterConfig.routes.map((r) => r.contentFile)
);

export function isContentFileAllowed(filename: string): boolean {
  return SAFE_CONTENT_FILES.has(filename);
}

export function evaluateRequest(
  pathname: string,
  userAgent: string,
  accept: string,
  mode: RouterMode
): RouterDecision {
  // 1. Global kill switch
  if (!aiRouterConfig.enabled || mode === "off") {
    return bypass("Router disabled");
  }

  // 2. Monitor mode — always original
  if (mode === "monitor") {
    return passthrough("Monitor mode — logging only", pathname);
  }

  // 3. Find route mapping
  const mapping = aiRouterConfig.routes.find((r) => r.path === pathname) ?? null;
  if (!mapping) {
    return bypass("URL not in registry");
  }

  // 4. Check route enabled
  if (!mapping.enabled) {
    return passthroughWithMapping("Mapping disabled", mapping.id, mapping.contentFile, pathname);
  }

  // 5. Identify crawler
  const crawlerProfile = identifyCrawler(userAgent);
  const crawlerName = crawlerProfile?.name ?? null;
  const crawlerCategory: CrawlerCategory = crawlerProfile?.category ?? "unknown";

  // 6. Determine verification status
  let verification: VerificationStatus = "unknown";
  if (crawlerProfile?.category === "simulation") {
    verification = "simulation";
  } else if (crawlerProfile) {
    verification = "unverified";
  }

  // 7. Check if simulation is allowed (test mode only)
  if (verification === "simulation" && mode !== "test") {
    return {
      selectedVariant: "original",
      routingAction: "passthrough",
      routingReason: "Simulation not permitted outside test mode",
      crawlerName,
      crawlerCategory,
      verification,
      mappingId: mapping.id,
      mappingEnabled: true,
      contentFile: mapping.contentFile,
    };
  }

  // 8. Categories that always get original
  const blockedCategories: CrawlerCategory[] = ["ai-training", "traditional-search", "browser", "unknown"];
  if (blockedCategories.includes(crawlerCategory)) {
    return {
      selectedVariant: "original",
      routingAction: "passthrough",
      routingReason: `Category '${crawlerCategory}' not eligible for semantic rendering`,
      crawlerName,
      crawlerCategory,
      verification,
      mappingId: mapping.id,
      mappingEnabled: true,
      contentFile: mapping.contentFile,
    };
  }

  // 9. Check if category is in allowed list for this route
  if (!mapping.allowedCategories.includes(crawlerCategory)) {
    return {
      selectedVariant: "original",
      routingAction: "passthrough",
      routingReason: `Category '${crawlerCategory}' not in allowed list for this route`,
      crawlerName,
      crawlerCategory,
      verification,
      mappingId: mapping.id,
      mappingEnabled: true,
      contentFile: mapping.contentFile,
    };
  }

  // 10. Serve semantic
  return {
    selectedVariant: "semantic",
    routingAction: "render",
    routingReason: `Eligible ${crawlerCategory} request matched enabled mapping`,
    crawlerName,
    crawlerCategory,
    verification,
    mappingId: mapping.id,
    mappingEnabled: true,
    contentFile: mapping.contentFile,
  };
}

function bypass(reason: string): RouterDecision {
  return {
    selectedVariant: "original",
    routingAction: "bypass",
    routingReason: reason,
    crawlerName: null,
    crawlerCategory: "unknown",
    verification: "unknown",
    mappingId: null,
    mappingEnabled: false,
    contentFile: null,
  };
}

function passthrough(reason: string, pathname: string): RouterDecision {
  const mapping = aiRouterConfig.routes.find((r) => r.path === pathname) ?? null;
  return {
    selectedVariant: "original",
    routingAction: "passthrough",
    routingReason: reason,
    crawlerName: null,
    crawlerCategory: "unknown",
    verification: "unknown",
    mappingId: mapping?.id ?? null,
    mappingEnabled: mapping?.enabled ?? false,
    contentFile: mapping?.contentFile ?? null,
  };
}

function passthroughWithMapping(reason: string, mappingId: string, contentFile: string, pathname: string): RouterDecision {
  const ua = "";
  const profile = identifyCrawler(ua);
  return {
    selectedVariant: "original",
    routingAction: "passthrough",
    routingReason: reason,
    crawlerName: profile?.name ?? null,
    crawlerCategory: profile?.category ?? "unknown",
    verification: "unknown",
    mappingId,
    mappingEnabled: false,
    contentFile,
  };
}
