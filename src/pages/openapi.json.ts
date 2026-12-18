import { openapi } from "../lib/openapi";
export const GET = () => new Response(JSON.stringify(openapi(), null, 2), { headers: { "Content-Type": "application/json; charset=utf-8" } });
