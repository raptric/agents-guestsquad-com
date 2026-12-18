import { sitemapXml } from "../lib/files";
export const GET = async () => new Response(await sitemapXml(), { headers: { "Content-Type": "application/xml; charset=utf-8" } });
