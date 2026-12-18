import { agentsMd } from "../lib/files";
export const GET = async () => new Response(await agentsMd(), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
