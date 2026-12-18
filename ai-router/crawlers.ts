import type { CrawlerProfile } from "./types";

// Pure module — no Node.js APIs, Edge-compatible
export const CRAWLER_REGISTRY: CrawlerProfile[] = [
  { id: "raptric-test", name: "Raptric Test Bot", uaIdentifier: "RaptricTestBot", category: "simulation" },
  { id: "oai-search", name: "ChatGPT Search", uaIdentifier: "OAI-SearchBot", category: "ai-search" },
  { id: "chatgpt-user", name: "ChatGPT User", uaIdentifier: "ChatGPT-User", category: "ai-retrieval" },
  { id: "gptbot", name: "OpenAI Training", uaIdentifier: "GPTBot", category: "ai-training" },
  { id: "claude-search", name: "Claude Search", uaIdentifier: "Claude-SearchBot", category: "ai-search" },
  { id: "claude-user", name: "Claude User", uaIdentifier: "Claude-User", category: "ai-retrieval" },
  { id: "claudebot", name: "Claude Training", uaIdentifier: "ClaudeBot", category: "ai-training" },
  { id: "perplexity-search", name: "Perplexity Search", uaIdentifier: "PerplexityBot", category: "ai-search" },
  { id: "perplexity-user", name: "Perplexity User", uaIdentifier: "Perplexity-User", category: "ai-retrieval" },
  { id: "googlebot", name: "Google Search", uaIdentifier: "Googlebot", category: "traditional-search" },
  { id: "bingbot", name: "Microsoft Bing", uaIdentifier: "bingbot", category: "traditional-search" },
  // Browser must be last — Mozilla/5.0 is very broad
  { id: "browser", name: "Normal Browser", uaIdentifier: "Mozilla/5.0", category: "browser" },
];

export const CUSTOM_PROFILE: CrawlerProfile = {
  id: "custom",
  name: "Custom",
  uaIdentifier: "",
  category: "simulation",
  isCustom: true,
};

export function identifyCrawler(userAgent: string): CrawlerProfile | null {
  if (!userAgent) return null;
  for (const profile of CRAWLER_REGISTRY) {
    if (profile.isCustom) continue;
    if (userAgent.includes(profile.uaIdentifier)) return profile;
  }
  return null;
}
