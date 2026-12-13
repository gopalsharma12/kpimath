import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { CATEGORIES, AUTHORS } from './config';

const blog = defineCollection({
  // Files starting with "_" are ignored (use them for templates).
  loader: glob({ pattern: ['**/*.{md,mdx}', '!**/_*'], base: './src/content/blog' }),
  schema: z.object({
    title: z.string().max(70),
    /** Shorter <title> when the headline is long. Keep it under 50 characters (the site name is added). */
    seoTitle: z.string().max(50).optional(),
    /** Answer-first summary shown at the top of the post and quoted by search and AI answers. 1 to 3 sentences. */
    answer: z.string().min(60).max(360),
    /** Sources used for facts and numbers. Shown as a list and added to the page schema. */
    sources: z.array(z.object({ title: z.string(), url: z.string().url() })).default([]),
    description: z.string().min(70).max(160),
    slug: z.string().optional(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    category: z.enum(Object.keys(CATEGORIES) as [keyof typeof CATEGORIES, ...(keyof typeof CATEGORIES)[]]),
    tool: z.string().optional(), // slug from src/data/tools.ts
    tags: z.array(z.string()).default([]),
    author: z.enum(Object.keys(AUTHORS) as [keyof typeof AUTHORS]).default('gopal'),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
