import type { MetadataRoute } from "next";
import { SITE, SERVICES } from "@/lib/site-data";
import { RESOURCES } from "@/lib/resource-content";

const ASSET_ROUTES = [
  "/resources/missed-booking-calculator",
  "/services/ai-human-escalation",
  "/services/dedicated-staffing",
];

// Update these dates whenever meaningful content changes are made to a page
const LAST_MODIFIED: Record<string, string> = {
  // Static pages
  "": "2026-12-14",
  "/services": "2026-12-09",
  "/contact": "2026-11-14",
  "/resources": "2026-12-18",
  "/about": "2026-12-03",
  "/privacy-policy": "2026-11-17",
  "/terms-of-service": "2026-11-17",
  // Service pages
  "/services/hotel-answering-service": "2026-12-18",
  "/services/reservation-support": "2026-12-14",
  "/services/guest-messaging": "2026-12-14",
  "/services/central-reservations": "2026-12-14",
  "/services/ota-inbox-management": "2026-12-14",
  "/services/after-hours-support": "2026-12-13",
  "/services/back-office-operations": "2026-12-14",
  "/services/airbnb-guest-support": "2026-12-14",
  "/services/vacation-rental-answering-service": "2026-12-14",
  "/services/ai-human-escalation": "2026-12-14",
  "/services/dedicated-staffing": "2026-12-14",
  "/services/storage-operations": "2026-12-14",
  "/services/restaurant-operations": "2026-12-14",
  // Resource articles
  "/resources/hotel-answering-service-vs-ai-voice": "2026-11-18",
  "/resources/hotel-answering-service-vs-call-center": "2026-12-18",
  "/resources/hotel-answering-service-cost": "2026-12-18",
  "/resources/after-hours-hotel-support-checklist": "2026-11-14",
  "/resources/hotel-front-desk-overflow-support": "2026-12-18",
  "/resources/booking-com-message-support": "2026-11-14",
  "/resources/hotel-guest-messaging-sop-template": "2026-11-14",
  "/resources/missed-booking-calculator": "2026-11-14",
  "/resources/how-to-choose-hotel-answering-service": "2026-12-18",
};

const STATIC_ROUTES = ["", "/services", "/contact", "/resources", "/about", "/privacy-policy", "/terms-of-service"];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = STATIC_ROUTES;
  const serviceRoutes = SERVICES.map((s) => `/services/${s.slug}`);
  const resourceRoutes = RESOURCES.map((r) => `/resources/${r.slug}`);
  return [...staticRoutes, ...serviceRoutes, ...resourceRoutes, ...ASSET_ROUTES].map((route) => ({
    url: `${SITE.url}${route}`,
    lastModified: new Date(LAST_MODIFIED[route] ?? "2026-08-11"),
  }));
}
