import type { APIRoute, GetStaticPaths } from "astro";
import { getTags, tagDescription, tagMarkdown } from "../../lib/site";

export const getStaticPaths: GetStaticPaths = async () =>
  (await getTags()).map((t) => ({ params: { tag: t.slug }, props: { md: tagMarkdown(t, tagDescription(t)) } }));
export const GET: APIRoute = ({ props }) => new Response(props.md, { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
