import type { APIRoute, GetStaticPaths } from "astro";
import { getArticles, getPages, articleMarkdown, pageMarkdown } from "../lib/site";

export const getStaticPaths: GetStaticPaths = async () => [
  ...(await getArticles()).map((a) => ({ params: { slug: a.id }, props: { md: articleMarkdown(a) } })),
  ...(await getPages()).map((p) => ({ params: { slug: p.id }, props: { md: pageMarkdown(p) } })),
];

export const GET: APIRoute = ({ props }) =>
  new Response(props.md, { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
