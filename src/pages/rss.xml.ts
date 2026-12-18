import { rssXml } from "../lib/files";
export const GET = async () => new Response(await rssXml(), { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
