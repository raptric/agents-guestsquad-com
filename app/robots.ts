import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site-data";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: [`${SITE.url}/sitemap.xml`, `${SITE.url}/travel/sitemap.xml`],
  };
}
