import type { APIRoute, GetStaticPaths } from "astro";
import { getArticles, articleMarkdown } from "../lib/site";

export const getStaticPaths: GetStaticPaths = async () =>
  (await getArticles()).map((a) => ({ params: { slug: a.id }, props: { article: a } }));

export const GET: APIRoute = ({ props }) =>
  new Response(articleMarkdown(props.article), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
