import { indexMd } from "../lib/files";
export const GET = async () => new Response(await indexMd(), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
