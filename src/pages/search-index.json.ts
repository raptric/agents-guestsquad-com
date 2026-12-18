import { searchIndex } from "../lib/files";
export const GET = async () => new Response(JSON.stringify(await searchIndex(), null, 2), { headers: { "Content-Type": "application/json; charset=utf-8" } });
