import { robotsTxt } from "../lib/files";
export const GET = () => new Response(robotsTxt(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
