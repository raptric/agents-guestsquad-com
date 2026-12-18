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
    datePublished: z.string(),
    dateModified: z.string(),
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
