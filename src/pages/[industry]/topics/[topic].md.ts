import type { APIRoute, GetStaticPaths } from "astro";
import { TOPICS, getArticles, topicMarkdown } from "../../../lib/site";

export const getStaticPaths: GetStaticPaths = async () => {
  const all = await getArticles();
  return TOPICS.map((t) => ({ params: { industry: t.industry, topic: t.slug }, props: { md: topicMarkdown(t, all.filter((a) => a.data.topic === t.slug)) } }));
};
export const GET: APIRoute = ({ props }) => new Response(props.md, { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
