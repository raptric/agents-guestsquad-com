import type { APIRoute, GetStaticPaths } from "astro";
import { liveCollections, topicLlmsTxt } from "../../../../lib/files";

export const getStaticPaths: GetStaticPaths = async () =>
  (await liveCollections()).topics.map((t) => ({ params: { industry: t.industry, topic: t.slug } }));
export const GET: APIRoute = async ({ params }) =>
  new Response(await topicLlmsTxt(params.topic!), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
