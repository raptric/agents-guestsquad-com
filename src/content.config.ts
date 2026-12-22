import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import topics from "./data/topics.json";

const topicSlugs = topics.map((t) => t.slug) as [string, ...string[]];

// An article whose `topic` is not listed in src/data/topics.json fails the build.
const articles = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/articles" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    topic: z.enum(topicSlugs),
    tags: z.array(z.string()).default([]),
    datePublished: z.string().optional(), // required to publish
    dateModified: z.string().optional(), // required to publish
    uid: z.string(),
    status: z.enum(["draft", "review", "published", "retired"]),
    author: z.string().optional(), // required to publish
    seoTitle: z.string().optional(),
    reviewer: z.string().optional(),
    sources: z.array(z.object({ title: z.string(), url: z.url() })).default([]),
    relatedArticles: z.array(z.string()).default([]),
    relatedServices: z.array(z.url()).default([]),
    relatedIndustries: z.array(z.string()).default([]),
    takeaways: z.array(z.string()).default([]),
    faqs: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
  }),
});

// Standalone pages (About, Privacy, ...). Add a file to add a page.
const pages = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/pages" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    updated: z.string(),
    footer: z.boolean().default(false),
    order: z.number().default(100),
  }),
});

export const collections = { articles, pages };
