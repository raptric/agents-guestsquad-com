"use client";

import type { Metadata } from "next";
import { useState, useEffect, useCallback } from "react";
import { aiRouterConfig } from "@/ai-router/config";
import { CRAWLER_REGISTRY, CUSTOM_PROFILE } from "@/ai-router/crawlers";
import type { RequestLog, LogStats, RouteMapping } from "@/ai-router/types";

// Server wrapper for noindex
export const dynamic = "force-dynamic";

// ---- Types ----
interface StatsResponse {
  enabled: boolean;
  mode: string;
  routes: (RouteMapping & { fileAvailable: boolean })[];
  totalRoutes: number;
  enabledRoutes: number;
  stats: LogStats;
}

interface TestResult {
  testRunId: string;
  crawlerProfile: string;
  requestHeaders: Record<string, string>;
  requestedUrl: string;
  finalUrl: string;
  httpStatus: number;
  responseHeaders: Record<string, string>;
  contentType: string | null;
  selectedVariant: string;
  routerDecisionReason: string | null;
  durationMs: number;
  bodySizeBytes: number;
  redirected: boolean;
  title: string | null;
  canonical: string | null;
  h1Count: number;
  h2Count: number;
  h3Count: number;
  scriptCount: number;
  wordCount: number;
  rawBody: string;
}

// ---- Helpers ----
function StatCard({ label, value, sub }: { label: string; value: string | number; sub?: string }) {
  return (
    <div className="rounded-xl border border-line bg-paper p-5">
      <p className="text-xs font-semibold uppercase tracking-wide text-ink-muted">{label}</p>
      <p className="mt-1 text-2xl font-semibold text-ink">{value}</p>
      {sub && <p className="mt-0.5 text-xs text-ink-muted">{sub}</p>}
    </div>
  );
}

function TrafficChart({ days }: { days: { date: string; semantic: number; browser: number }[] }) {
  if (!days.length || days.every(d => d.semantic === 0 && d.browser === 0)) {
    return (
      <div className="rounded-xl border border-line bg-paper p-6 text-center text-sm text-ink-muted">
        No traffic data yet — run some tests or visit a monitored page to see your chart.
      </div>
    );
  }

  const W = 700, H = 180, PX = 48, PY = 16, PB = 32;
  const innerW = W - PX * 2;
  const innerH = H - PY - PB;
  const maxVal = Math.max(1, ...days.map(d => Math.max(d.semantic, d.browser)));
  const step = innerW / (days.length - 1);

  const pts = (key: "semantic" | "browser") =>
    days.map((d, i) => [PX + i * step, PY + innerH - (d[key] / maxVal) * innerH] as [number, number]);

  const polyline = (points: [number, number][]) =>
    points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");

  const area = (points: [number, number][]) => {
    const baseline = PY + innerH;
    return `M${points[0][0].toFixed(1)},${baseline} ` +
      points.map(([x, y]) => `L${x.toFixed(1)},${y.toFixed(1)}`).join(" ") +
      ` L${points[points.length - 1][0].toFixed(1)},${baseline} Z`;
  };

  const semPts = pts("semantic");
  const brwPts = pts("browser");

  // Y axis labels
  const yTicks = [0, Math.round(maxVal / 2), maxVal];

  // X axis: show first, middle, last dates formatted as "Dec 11"
  const fmt = (d: string) => {
    const dt = new Date(d + "T12:00:00Z");
    return dt.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };
  const xLabels = [0, Math.floor(days.length / 2), days.length - 1].map(i => ({
    x: PX + i * step, label: fmt(days[i].date),
  }));

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-ink">Traffic — last 30 days</h3>
        <div className="flex items-center gap-4 text-xs text-ink-muted">
          <span className="flex items-center gap-1.5"><span className="inline-block h-2 w-4 rounded bg-gold-dark" />AI Crawlers</span>
          <span className="flex items-center gap-1.5"><span className="inline-block h-2 w-4 rounded bg-ink-soft opacity-40" />Browser Views</span>
        </div>
      </div>
      <div className="rounded-xl border border-line bg-paper p-4 overflow-x-auto">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{ minWidth: 320 }}>
          <defs>
            <linearGradient id="semGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#b08d2a" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#b08d2a" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="brwGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6b7280" stopOpacity="0.10" />
              <stop offset="100%" stopColor="#6b7280" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Grid lines */}
          {yTicks.map((tick) => {
            const y = PY + innerH - (tick / maxVal) * innerH;
            return (
              <g key={tick}>
                <line x1={PX} y1={y} x2={W - PX} y2={y} stroke="#e5e7eb" strokeWidth="1" />
                <text x={PX - 6} y={y + 4} textAnchor="end" fontSize="10" fill="#9ca3af">{tick}</text>
              </g>
            );
          })}

          {/* Area fills */}
          <path d={area(brwPts)} fill="url(#brwGrad)" />
          <path d={area(semPts)} fill="url(#semGrad)" />

          {/* Lines */}
          <polyline points={polyline(brwPts)} fill="none" stroke="#9ca3af" strokeWidth="1.5" strokeDasharray="4 3" />
          <polyline points={polyline(semPts)} fill="none" stroke="#b08d2a" strokeWidth="2" />

          {/* Dots on semantic line */}
          {semPts.map(([x, y], i) => days[i].semantic > 0 && (
            <circle key={i} cx={x} cy={y} r="3" fill="#b08d2a" />
          ))}

          {/* X axis labels */}
          {xLabels.map(({ x, label }) => (
            <text key={label} x={x} y={H - 6} textAnchor="middle" fontSize="10" fill="#9ca3af">{label}</text>
          ))}
        </svg>
      </div>
    </div>
  );
}

function Badge({ value, variant = "default" }: { value: string; variant?: "default" | "green" | "amber" | "red" }) {
  const colors = {
    default: "bg-surface text-ink-muted border-line",
    green: "bg-green-50 text-green-700 border-green-200",
    amber: "bg-amber-50 text-amber-700 border-amber-200",
    red: "bg-red-50 text-red-700 border-red-200",
  };
  return (
    <span className={`inline-block rounded border px-2 py-0.5 text-xs font-medium ${colors[variant]}`}>
      {value}
    </span>
  );
}

// ---- Tab A: Overview ----
function TabOverview({ stats }: { stats: StatsResponse | null }) {
  if (!stats) return (
    <div className="rounded-xl border border-line bg-paper p-6 text-sm text-ink-muted">
      Stats are only available in local development — JSONL logging requires filesystem access.<br />
      On production, AI crawler requests are logged to Vercel console logs.
    </div>
  );
  const s = stats.stats;
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <StatCard label="Mode" value={(stats.mode ?? "").toUpperCase()} />
        <StatCard label="Enabled" value={stats.enabled ? "Yes" : "No"} />
        <StatCard label="Registered URLs" value={stats.totalRoutes} />
        <StatCard label="Active Mappings" value={stats.enabledRoutes} />
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <StatCard label="Total Requests" value={s.total} />
        <StatCard label="Semantic" value={s.byVariant["semantic"] ?? 0} />
        <StatCard label="Browser Views" value={s.byCategory["browser"] ?? 0} />
        <StatCard label="Fallbacks" value={s.fallbacks} />
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        <StatCard label="AI Search" value={s.byCategory["ai-search"] ?? 0} />
        <StatCard label="AI Retrieval" value={s.byCategory["ai-retrieval"] ?? 0} />
        <StatCard label="AI Training" value={s.byCategory["ai-training"] ?? 0} />
      </div>
      {Object.keys(s.byCrawler).length > 0 && (
        <div>
          <h3 className="mb-3 text-sm font-semibold text-ink">By Crawler</h3>
          <div className="rounded-xl border border-line bg-paper overflow-hidden">
            <table className="w-full text-sm">
              <tbody>
                {Object.entries(s.byCrawler).sort((a, b) => b[1] - a[1]).map(([name, count]) => (
                  <tr key={name} className="border-b border-line last:border-0">
                    <td className="px-4 py-2.5 text-ink">{name}</td>
                    <td className="px-4 py-2.5 text-right font-medium text-ink">{count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
      <TrafficChart days={s.byDay ?? []} />
    </div>
  );
}

// ---- Tab B: URL Registry ----
function TabRegistry({
  stats,
  onOpenLab,
}: {
  stats: StatsResponse | null;
  onOpenLab: (path: string) => void;
}) {
  const [previewContent, setPreviewContent] = useState<string | null>(null);
  const [previewOpen, setPreviewOpen] = useState(false);

  const previewSemantic = async (route: RouteMapping) => {
    try {
      const res = await fetch(`/api/ai-router/serve?path=${encodeURIComponent(route.path)}`, {
        headers: { "x-ai-router-decision": JSON.stringify({
          selectedVariant: "semantic",
          routingAction: "render",
          routingReason: "Admin preview",
          crawlerName: "Admin",
          crawlerCategory: "simulation",
          verification: "simulation",
          mappingId: route.id,
          mappingEnabled: true,
          contentFile: route.contentFile,
          routingLatencyMs: 0,
        })},
      });
      if (res.ok) {
        setPreviewContent(await res.text());
        setPreviewOpen(true);
      } else {
        alert("Could not load semantic content. File may not exist.");
      }
    } catch {
      alert("Preview failed.");
    }
  };

  if (!stats) return <p className="text-sm text-ink-muted">Loading…</p>;

  return (
    <div className="space-y-4">
      {stats.routes.map((route) => (
        <div key={route.id} className="rounded-xl border border-line bg-paper p-5 space-y-3">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-medium text-ink">{route.name}</p>
              <p className="mt-0.5 font-mono text-sm text-ink-soft">{route.path}</p>
            </div>
            <div className="flex gap-2 flex-wrap justify-end">
              <Badge value={route.enabled ? "Enabled" : "Disabled"} variant={route.enabled ? "green" : "amber"} />
              <Badge value={route.fileAvailable ? "File OK" : "File Missing"} variant={route.fileAvailable ? "green" : "red"} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-1 text-xs text-ink-muted sm:grid-cols-3">
            <span>ID: <span className="text-ink font-mono">{route.id}</span></span>
            <span>Content: <span className="text-ink font-mono">{route.contentFile}</span></span>
            <span>Categories: <span className="text-ink">{route.allowedCategories.join(", ")}</span></span>
          </div>
          <div className="flex flex-wrap gap-2 pt-1">
            <button
              onClick={() => window.open(route.path, "_blank")}
              className="rounded-lg border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink hover:bg-paper transition-colors"
            >
              Open Page
            </button>
            <button
              onClick={() => previewSemantic(route)}
              className="rounded-lg border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink hover:bg-paper transition-colors"
              disabled={!route.fileAvailable}
            >
              Preview Semantic
            </button>
            <button
              onClick={() => onOpenLab(route.path)}
              className="rounded-lg border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink hover:bg-paper transition-colors"
            >
              Open in Lab
            </button>
            <button
              onClick={() => navigator.clipboard.writeText(route.path)}
              className="rounded-lg border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink hover:bg-paper transition-colors"
            >
              Copy URL
            </button>
          </div>
        </div>
      ))}

      {previewOpen && (
        <div className="fixed inset-0 z-50 bg-ink/60 flex items-center justify-center p-4">
          <div className="bg-paper rounded-xl border border-line w-full max-w-3xl max-h-[80vh] flex flex-col">
            <div className="flex items-center justify-between border-b border-line px-5 py-3">
              <p className="font-medium text-ink text-sm">Semantic Content Preview</p>
              <button onClick={() => setPreviewOpen(false)} className="text-ink-muted hover:text-ink text-lg leading-none">×</button>
            </div>
            <pre className="flex-1 overflow-auto p-5 text-xs text-ink-soft font-mono whitespace-pre-wrap">
              {previewContent}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}

// ---- Tab C: Testing Lab ----
const ACCEPT_OPTIONS = ["text/html", "text/markdown", "application/xhtml+xml", "*/*"];

function TabLab({ initialPath }: { initialPath?: string }) {
  const routes = aiRouterConfig.routes;
  const allProfiles = [...CRAWLER_REGISTRY, CUSTOM_PROFILE];

  const [selectedPath, setSelectedPath] = useState(initialPath ?? routes[0]?.path ?? "");
  const [selectedProfileId, setSelectedProfileId] = useState(CRAWLER_REGISTRY[0].id);
  const [customUA, setCustomUA] = useState("");
  const [acceptHeader, setAcceptHeader] = useState("text/html");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<TestResult | null>(null);
  const [compareResult, setCompareResult] = useState<{ browser: TestResult; crawler: TestResult } | null>(null);
  const [allProfilesResult, setAllProfilesResult] = useState<{ profile: string; result: TestResult | null; error?: string }[]>([]);
  const [resultTab, setResultTab] = useState<"summary" | "raw" | "headers" | "text" | "comparison" | "log">("summary");
  const [logRecord, setLogRecord] = useState<RequestLog | null>(null);

  const selectedProfile = allProfiles.find((p) => p.id === selectedProfileId) ?? allProfiles[0];
  const isCustom = selectedProfile.isCustom;
  const userAgent = isCustom ? customUA : selectedProfile.uaIdentifier;

  const runTest = useCallback(async (ua?: string, path?: string) => {
    setLoading(true);
    setResult(null);
    setCompareResult(null);
    setResultTab("summary");
    try {
      const res = await fetch("/api/ai-router/test", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          path: path ?? selectedPath,
          userAgent: ua ?? userAgent,
          accept: acceptHeader,
          testRunId: crypto.randomUUID(),
        }),
      });
      const data = await res.json() as TestResult;
      setResult(data);
      // Try to find log record
      await new Promise((r) => setTimeout(r, 300));
      const logRes = await fetch(`/api/ai-router/logs?requestId=${data.testRunId}&limit=1`);
      if (logRes.ok) {
        const logData = await logRes.json() as { records: RequestLog[] };
        setLogRecord(logData.records[0] ?? null);
      }
    } catch (err) {
      alert(`Test failed: ${String(err)}`);
    } finally {
      setLoading(false);
    }
  }, [selectedPath, userAgent, acceptHeader]);

  const runCompare = async () => {
    setLoading(true);
    setCompareResult(null);
    setResultTab("comparison");
    try {
      const [browserRes, crawlerRes] = await Promise.all([
        fetch("/api/ai-router/test", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ path: selectedPath, userAgent: "Mozilla/5.0 (compatible; AdminBrowser)", accept: acceptHeader }),
        }),
        fetch("/api/ai-router/test", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ path: selectedPath, userAgent, accept: acceptHeader }),
        }),
      ]);
      const browser = await browserRes.json() as TestResult;
      const crawler = await crawlerRes.json() as TestResult;
      setCompareResult({ browser, crawler });
      setResult(crawler);
    } catch (err) {
      alert(`Compare failed: ${String(err)}`);
    } finally {
      setLoading(false);
    }
  };

  const runAllProfiles = async () => {
    setLoading(true);
    setAllProfilesResult([]);
    const results: typeof allProfilesResult = [];
    for (const profile of CRAWLER_REGISTRY) {
      try {
        const res = await fetch("/api/ai-router/test", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ path: selectedPath, userAgent: profile.uaIdentifier, accept: "text/html" }),
        });
        results.push({ profile: profile.name, result: await res.json() as TestResult });
      } catch (err) {
        results.push({ profile: profile.name, result: null, error: String(err) });
      }
    }
    setAllProfilesResult(results);
    setLoading(false);
  };

  useEffect(() => {
    if (initialPath) setSelectedPath(initialPath);
  }, [initialPath]);

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="rounded-xl border border-line bg-paper p-5 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-ink-muted mb-1.5">URL</label>
            <select
              value={selectedPath}
              onChange={(e) => setSelectedPath(e.target.value)}
              className="w-full rounded-lg border border-line bg-surface px-3 py-2 text-sm text-ink"
            >
              {routes.map((r) => (
                <option key={r.path} value={r.path}>{r.name} — {r.path}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-ink-muted mb-1.5">Crawler Profile</label>
            <select
              value={selectedProfileId}
              onChange={(e) => setSelectedProfileId(e.target.value)}
              className="w-full rounded-lg border border-line bg-surface px-3 py-2 text-sm text-ink"
            >
              {allProfiles.map((p) => (
                <option key={p.id} value={p.id}>{p.name} {p.isCustom ? "" : `— ${p.uaIdentifier}`}</option>
              ))}
            </select>
          </div>
          {isCustom && (
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-wide text-ink-muted mb-1.5">Custom User-Agent</label>
              <input
                type="text"
                value={customUA}
                onChange={(e) => setCustomUA(e.target.value)}
                placeholder="Enter custom User-Agent string"
                className="w-full rounded-lg border border-line bg-surface px-3 py-2 text-sm text-ink"
              />
            </div>
          )}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-ink-muted mb-1.5">Accept Header</label>
            <select
              value={acceptHeader}
              onChange={(e) => setAcceptHeader(e.target.value)}
              className="w-full rounded-lg border border-line bg-surface px-3 py-2 text-sm text-ink"
            >
              {ACCEPT_OPTIONS.map((a) => <option key={a} value={a}>{a}</option>)}
            </select>
          </div>
        </div>
        <div className="flex flex-wrap gap-3 pt-1">
          <button
            onClick={() => runTest()}
            disabled={loading}
            className="rounded-lg bg-gold-dark px-5 py-2 text-sm font-medium text-paper hover:opacity-90 disabled:opacity-50 transition-opacity"
          >
            {loading ? "Running…" : "Run Test"}
          </button>
          <button
            onClick={runCompare}
            disabled={loading}
            className="rounded-lg border border-line bg-surface px-5 py-2 text-sm font-medium text-ink hover:bg-paper disabled:opacity-50"
          >
            Compare with Human Browser
          </button>
          <button
            onClick={runAllProfiles}
            disabled={loading}
            className="rounded-lg border border-line bg-surface px-5 py-2 text-sm font-medium text-ink hover:bg-paper disabled:opacity-50"
          >
            Run All Profiles
          </button>
        </div>
      </div>

      {/* All Profiles Result */}
      {allProfilesResult.length > 0 && (
        <div className="rounded-xl border border-line bg-paper overflow-hidden">
          <table className="w-full text-xs">
            <thead className="bg-surface">
              <tr>
                {["Profile", "Status", "Variant", "Reason", "Duration", "Log"].map((h) => (
                  <th key={h} className="px-3 py-2 text-left font-semibold text-ink-muted">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {allProfilesResult.map(({ profile, result: r, error }) => (
                <tr key={profile} className="border-t border-line">
                  <td className="px-3 py-2 font-medium text-ink">{profile}</td>
                  <td className="px-3 py-2">{r ? <Badge value={String(r.httpStatus)} variant={r.httpStatus === 200 ? "green" : "red"} /> : <Badge value="Error" variant="red" />}</td>
                  <td className="px-3 py-2">{r ? <Badge value={r.selectedVariant} variant={r.selectedVariant === "semantic" ? "green" : "default"} /> : "—"}</td>
                  <td className="px-3 py-2 text-ink-muted truncate max-w-xs">{r?.routerDecisionReason ?? error ?? "—"}</td>
                  <td className="px-3 py-2 text-ink-muted">{r ? `${r.durationMs}ms` : "—"}</td>
                  <td className="px-3 py-2 text-ink-muted">{r?.testRunId?.slice(0, 8) ?? "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Result Tabs */}
      {result && (
        <div className="rounded-xl border border-line bg-paper overflow-hidden">
          <div className="flex border-b border-line overflow-x-auto">
            {(["summary", "raw", "headers", "text", "comparison", "log"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setResultTab(tab)}
                className={`px-4 py-2.5 text-xs font-medium whitespace-nowrap ${resultTab === tab ? "border-b-2 border-gold-dark text-gold-dark" : "text-ink-muted hover:text-ink"}`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
          <div className="p-5">
            {resultTab === "summary" && (
              <div className="grid gap-3 sm:grid-cols-2">
                <StatCard label="HTTP Status" value={result.httpStatus} />
                <StatCard label="Representation" value={result.selectedVariant} />
                <StatCard label="Duration" value={`${result.durationMs}ms`} />
                <StatCard label="Body Size" value={`${(result.bodySizeBytes / 1024).toFixed(1)} KB`} />
                <StatCard label="Redirected" value={result.redirected ? "Yes" : "No"} />
                <StatCard label="Scripts" value={result.scriptCount} />
                <StatCard label="Word Count" value={result.wordCount} />
                <StatCard label="Headings (H1–H3)" value={`${result.h1Count} / ${result.h2Count} / ${result.h3Count}`} />
                {result.routerDecisionReason && (
                  <div className="sm:col-span-2 rounded-lg border border-line bg-surface p-3 text-xs text-ink-soft">
                    <span className="font-semibold text-ink-muted">Router reason: </span>{result.routerDecisionReason}
                  </div>
                )}
              </div>
            )}
            {resultTab === "raw" && (
              <pre className="max-h-96 overflow-auto rounded-lg bg-surface p-4 text-xs text-ink-soft font-mono whitespace-pre-wrap">
                {result.rawBody}
              </pre>
            )}
            {resultTab === "headers" && (
              <div className="space-y-1">
                {Object.entries(result.responseHeaders).map(([k, v]) => (
                  <div key={k} className="flex gap-3 text-xs">
                    <span className="font-mono font-medium text-ink w-48 shrink-0">{k}</span>
                    <span className="text-ink-soft font-mono">{v}</span>
                  </div>
                ))}
              </div>
            )}
            {resultTab === "text" && (
              <div className="text-sm text-ink-soft leading-relaxed whitespace-pre-wrap max-h-96 overflow-auto">
                {result.rawBody.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim()}
              </div>
            )}
            {resultTab === "comparison" && compareResult && (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-line">
                      <th className="py-2 text-left text-xs font-semibold text-ink-muted pr-4">Metric</th>
                      <th className="py-2 text-left text-xs font-semibold text-ink-muted pr-4">Browser</th>
                      <th className="py-2 text-left text-xs font-semibold text-ink-muted">AI Crawler</th>
                    </tr>
                  </thead>
                  <tbody className="text-xs">
                    {[
                      ["Public URL", compareResult.browser.requestedUrl, compareResult.crawler.requestedUrl],
                      ["HTTP Status", compareResult.browser.httpStatus, compareResult.crawler.httpStatus],
                      ["Content-Type", compareResult.browser.contentType ?? "—", compareResult.crawler.contentType ?? "—"],
                      ["HTML Size", `${(compareResult.browser.bodySizeBytes / 1024).toFixed(1)} KB`, `${(compareResult.crawler.bodySizeBytes / 1024).toFixed(1)} KB`],
                      ["Word Count", compareResult.browser.wordCount, compareResult.crawler.wordCount],
                      ["Script Count", compareResult.browser.scriptCount, compareResult.crawler.scriptCount],
                      ["Response Time", `${compareResult.browser.durationMs}ms`, `${compareResult.crawler.durationMs}ms`],
                      ["Rendering Variant", compareResult.browser.selectedVariant, compareResult.crawler.selectedVariant],
                    ].map(([metric, b, c]) => (
                      <tr key={String(metric)} className="border-b border-line last:border-0">
                        <td className="py-2 pr-4 font-medium text-ink">{metric}</td>
                        <td className="py-2 pr-4 text-ink-soft font-mono">{String(b)}</td>
                        <td className="py-2 text-ink-soft font-mono">{String(c)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {resultTab === "log" && (
              <div>
                {logRecord ? (
                  <pre className="max-h-80 overflow-auto rounded-lg bg-surface p-4 text-xs text-ink-soft font-mono whitespace-pre-wrap">
                    {JSON.stringify(logRecord, null, 2)}
                  </pre>
                ) : (
                  <p className="text-sm text-ink-muted">Log record not found. It may appear after a moment — refresh the logs tab.</p>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ---- Tab D: Logs ----
const PAGE_SIZE = 50;

function TabLogs() {
  const [records, setRecords] = useState<RequestLog[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({ path: "", crawler: "", variant: "", simulated: "", requestId: "" });
  const [modalRecord, setModalRecord] = useState<RequestLog | null>(null);

  const fetchLogs = useCallback(async () => {
    setLoading(true);
    const sp = new URLSearchParams({
      limit: String(PAGE_SIZE),
      offset: String(page * PAGE_SIZE),
      ...(filters.path ? { path: filters.path } : {}),
      ...(filters.crawler ? { crawler: filters.crawler } : {}),
      ...(filters.variant ? { variant: filters.variant } : {}),
      ...(filters.simulated ? { simulated: filters.simulated } : {}),
      ...(filters.requestId ? { requestId: filters.requestId } : {}),
    });
    try {
      const res = await fetch(`/api/ai-router/logs?${sp}`);
      if (res.ok) {
        const data = await res.json() as { records: RequestLog[]; total: number };
        setRecords(data.records);
        setTotal(data.total);
      }
    } finally {
      setLoading(false);
    }
  }, [page, filters]);

  useEffect(() => { fetchLogs(); }, [fetchLogs]);

  const exportCsv = () => {
    const headers = ["requestId", "timestamp", "path", "crawlerName", "crawlerCategory", "selectedVariant", "routingAction", "verification", "durationMs"];
    const rows = records.map((r) =>
      headers.map((h) => JSON.stringify((r as unknown as Record<string, unknown>)[h] ?? "")).join(",")
    );
    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "ai-router-logs.csv"; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3 items-end">
        {[
          { key: "requestId", placeholder: "Request ID" },
          { key: "path", placeholder: "URL path" },
          { key: "crawler", placeholder: "Crawler name" },
        ].map(({ key, placeholder }) => (
          <input
            key={key}
            type="text"
            placeholder={placeholder}
            value={filters[key as keyof typeof filters]}
            onChange={(e) => { setFilters((f) => ({ ...f, [key]: e.target.value })); setPage(0); }}
            className="rounded-lg border border-line bg-surface px-3 py-2 text-sm text-ink w-40"
          />
        ))}
        <select
          value={filters.variant}
          onChange={(e) => { setFilters((f) => ({ ...f, variant: e.target.value })); setPage(0); }}
          className="rounded-lg border border-line bg-surface px-3 py-2 text-sm text-ink"
        >
          <option value="">All variants</option>
          <option value="semantic">Semantic</option>
          <option value="original">Original</option>
        </select>
        <select
          value={filters.simulated}
          onChange={(e) => { setFilters((f) => ({ ...f, simulated: e.target.value })); setPage(0); }}
          className="rounded-lg border border-line bg-surface px-3 py-2 text-sm text-ink"
        >
          <option value="">All traffic</option>
          <option value="true">Simulated only</option>
          <option value="false">Real only</option>
        </select>
        <button onClick={fetchLogs} className="rounded-lg border border-line bg-surface px-4 py-2 text-sm font-medium text-ink hover:bg-paper">Refresh</button>
        <button onClick={exportCsv} className="rounded-lg border border-line bg-surface px-4 py-2 text-sm font-medium text-ink hover:bg-paper">Export CSV</button>
      </div>

      <p className="text-xs text-ink-muted">{total} records total</p>

      {loading ? (
        <p className="text-sm text-ink-muted">Loading…</p>
      ) : records.length === 0 ? (
        <p className="text-sm text-ink-muted">No records found. Run a test in the Testing Lab to generate logs.</p>
      ) : (
        <div className="rounded-xl border border-line bg-paper overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead className="bg-surface">
                <tr>
                  {["Time", "Path", "Crawler", "Category", "Variant", "Action", "Latency"].map((h) => (
                    <th key={h} className="px-3 py-2.5 text-left font-semibold text-ink-muted">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {records.map((r) => (
                  <tr
                    key={r.requestId}
                    onClick={() => setModalRecord(r)}
                    className="border-t border-line hover:bg-surface cursor-pointer"
                  >
                    <td className="px-3 py-2 font-mono text-ink-muted">{new Date(r.timestamp).toLocaleTimeString()}</td>
                    <td className="px-3 py-2 font-mono text-ink">{r.path}</td>
                    <td className="px-3 py-2 text-ink">{r.crawlerName ?? "Unknown"}</td>
                    <td className="px-3 py-2"><Badge value={r.crawlerCategory} /></td>
                    <td className="px-3 py-2"><Badge value={r.selectedVariant} variant={r.selectedVariant === "semantic" ? "green" : "default"} /></td>
                    <td className="px-3 py-2 text-ink-muted">{r.routingAction}</td>
                    <td className="px-3 py-2 text-ink-muted">{r.routingLatencyMs}ms</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Pagination */}
      <div className="flex gap-2">
        <button
          onClick={() => setPage((p) => Math.max(0, p - 1))}
          disabled={page === 0}
          className="rounded-lg border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink disabled:opacity-40"
        >
          Previous
        </button>
        <span className="rounded-lg border border-line bg-surface px-3 py-1.5 text-xs text-ink-muted">
          Page {page + 1} of {Math.max(1, Math.ceil(total / PAGE_SIZE))}
        </span>
        <button
          onClick={() => setPage((p) => p + 1)}
          disabled={(page + 1) * PAGE_SIZE >= total}
          className="rounded-lg border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink disabled:opacity-40"
        >
          Next
        </button>
      </div>

      {modalRecord && (
        <div className="fixed inset-0 z-50 bg-ink/60 flex items-center justify-center p-4">
          <div className="bg-paper rounded-xl border border-line w-full max-w-2xl max-h-[80vh] flex flex-col">
            <div className="flex items-center justify-between border-b border-line px-5 py-3">
              <p className="font-medium text-ink text-sm">Request Log — {modalRecord.requestId}</p>
              <button onClick={() => setModalRecord(null)} className="text-ink-muted hover:text-ink text-lg">×</button>
            </div>
            <pre className="flex-1 overflow-auto p-5 text-xs text-ink-soft font-mono whitespace-pre-wrap">
              {JSON.stringify(modalRecord, null, 2)}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}

// ---- Main Page ----
type Tab = "overview" | "registry" | "lab" | "logs";

export default function AiRouterAdminPage() {
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const [stats, setStats] = useState<StatsResponse | null>(null);
  const [labPath, setLabPath] = useState<string | undefined>(undefined);

  useEffect(() => {
    fetch("/api/ai-router/stats")
      .then((r) => { if (!r.ok) throw new Error("unavailable"); return r.json(); })
      .then((d) => setStats(d as StatsResponse))
      .catch(() => setStats(null));
  }, []);

  const openLab = (path: string) => {
    setLabPath(path);
    setActiveTab("lab");
  };

  const tabs: { id: Tab; label: string }[] = [
    { id: "overview", label: "Overview" },
    { id: "registry", label: "URL Registry" },
    { id: "lab", label: "Testing Lab" },
    { id: "logs", label: "Request Logs" },
  ];

  return (
    <div className="min-h-screen bg-surface">
      <div className="container py-10">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark mb-2">Admin</p>
          <h1 className="text-3xl font-medium text-ink">AI Content Router</h1>
          <p className="mt-2 text-sm text-ink-soft">
            {stats && <>
              Mode: <span className="font-medium text-ink">{(stats.mode ?? "").toUpperCase()}</span>
              {" · "}
              Enabled: <span className="font-medium text-ink">{stats.enabled ? "Yes" : "No"}</span>
              {" · "}
            </>}
            <span className="text-ink-muted">Not indexed</span>
          </p>
        </div>

        {/* Tab nav */}
        <div className="flex gap-1 border-b border-line mb-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2.5 text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? "border-b-2 border-gold-dark text-gold-dark -mb-px"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        {activeTab === "overview" && <TabOverview stats={stats} />}
        {activeTab === "registry" && <TabRegistry stats={stats} onOpenLab={openLab} />}
        {activeTab === "lab" && <TabLab initialPath={labPath} />}
        {activeTab === "logs" && <TabLogs />}
      </div>
    </div>
  );
}
