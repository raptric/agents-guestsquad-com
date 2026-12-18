export type CrawlerCategory =
  | "browser"
  | "ai-search"
  | "ai-retrieval"
  | "ai-training"
  | "traditional-search"
  | "simulation"
  | "unknown";

export type RouterMode = "off" | "monitor" | "test" | "active";

export type RoutingAction = "render" | "passthrough" | "fallback" | "bypass";

export type SelectedVariant = "semantic" | "original";

export type VerificationStatus = "simulation" | "unverified" | "unknown";

export interface CrawlerProfile {
  id: string;
  name: string;
  uaIdentifier: string;
  category: CrawlerCategory;
  isCustom?: boolean;
}

export interface RouteMapping {
  id: string;
  name: string;
  path: string;
  enabled: boolean;
  contentFile: string;
  allowedCategories: CrawlerCategory[];
}

export interface RouterDecision {
  selectedVariant: SelectedVariant;
  routingAction: RoutingAction;
  routingReason: string;
  crawlerName: string | null;
  crawlerCategory: CrawlerCategory;
  verification: VerificationStatus;
  mappingId: string | null;
  mappingEnabled: boolean;
  contentFile: string | null;
}

export interface RequestLog {
  requestId: string;
  testRunId?: string;
  timestamp: string;
  environment: string;
  method: string;
  path: string;
  userAgent: string;
  accept: string;
  crawlerName: string | null;
  crawlerCategory: CrawlerCategory;
  verification: VerificationStatus;
  mappingId: string | null;
  mappingEnabled: boolean;
  routerMode: RouterMode;
  selectedVariant: SelectedVariant;
  routingAction: RoutingAction;
  routingReason: string;
  contentVersion?: string;
  routingLatencyMs: number;
}

export interface LogStats {
  total: number;
  byCategory: Record<string, number>;
  byVariant: Record<string, number>;
  byCrawler: Record<string, number>;
  byPath: Record<string, number>;
  byHour: { hour: string; count: number }[];
  byDay: { date: string; semantic: number; browser: number }[];
  fallbacks: number;
  simulated: number;
}

export interface RouterConfig {
  enabled: boolean;
  mode: RouterMode;
  logging: {
    enabled: boolean;
    logBrowsers: boolean;
    logCrawlers: boolean;
    localProvider: "jsonl";
    productionProvider: "console";
  };
  routes: RouteMapping[];
}
