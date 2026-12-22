import type { APIRoute, GetStaticPaths } from "astro";
import { llmsFullTxt, liveCollections } from "../../lib/files";

export const getStaticPaths: GetStaticPaths = async () =>
  (await liveCollections()).industries.map((i) => ({ params: { industry: i.slug } }));
export const GET: APIRoute = async ({ params }) =>
  new Response(await llmsFullTxt(params.industry!), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
