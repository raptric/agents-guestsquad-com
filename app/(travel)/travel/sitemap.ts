import type { MetadataRoute } from "next";
import { TRAVEL_SERVICES, TRAVEL_SITE } from "@/lib/travel-data";

const BASE = TRAVEL_SITE.url;

// Update when meaningful content changes are made
const LAST_MODIFIED: Record<string, string> = {
  "/travel":                                        "2026-12-16",
  "/travel/services":                               "2026-12-16",
  "/travel/about":                                  "2026-12-16",
  "/travel/contact":                                "2026-12-16",
  "/travel/services/airline-operations":            "2026-12-16",
  "/travel/services/ground-transportation":         "2026-12-16",
  "/travel/services/marine-cruise":                 "2026-12-16",
  "/travel/services/rail-operations":               "2026-12-16",
  "/travel/services/tours-activities":              "2026-12-16",
  "/travel/services/travel-agencies":               "2026-12-16",
};

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${BASE}/travel`,
      lastModified: new Date(LAST_MODIFIED["/travel"]),
      changeFrequency: "monthly",
      priority: 1.0,
    },
    {
      url: `${BASE}/travel/services`,
      lastModified: new Date(LAST_MODIFIED["/travel/services"]),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE}/travel/about`,
      lastModified: new Date(LAST_MODIFIED["/travel/about"]),
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${BASE}/travel/contact`,
      lastModified: new Date(LAST_MODIFIED["/travel/contact"]),
      changeFrequency: "yearly",
      priority: 0.6,
    },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = TRAVEL_SERVICES.map((s) => {
    const path = `/travel/services/${s.slug}`;
    return {
      url: `${BASE}${path}`,
      lastModified: new Date(LAST_MODIFIED[path] ?? "2026-12-16"),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    };
  });

  return [...staticRoutes, ...serviceRoutes];
}
