import type { APIRoute, GetStaticPaths } from "astro";
import { ACTIVE_INDUSTRIES, getArticles, getPages, articleMarkdown, pageMarkdown, industryMarkdown, industrySlugOf } from "../lib/site";

export const getStaticPaths: GetStaticPaths = async () => {
  const articles = await getArticles();
  return [
    ...articles.map((a) => ({ params: { slug: a.id }, props: { md: articleMarkdown(a) } })),
    ...(await getPages()).map((p) => ({ params: { slug: p.id }, props: { md: pageMarkdown(p) } })),
    ...ACTIVE_INDUSTRIES.map((i) => ({ params: { slug: i.slug }, props: { md: industryMarkdown(i, articles.filter((a) => industrySlugOf(a) === i.slug)) } })),
  ];
};

export const GET: APIRoute = ({ props }) =>
  new Response(props.md, { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
