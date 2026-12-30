import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    category: z.enum(['psychology', 'health', 'business', 'notes']),
    draft: z.boolean().default(false),
    featured: z.boolean().default(false),
    layout: z.enum(['default', 'apple']).default('default'),
    kicker: z.string().optional(),
    highlights: z.array(z.object({ label: z.string(), value: z.string(), note: z.string().optional() })).default([]),
    tags: z.array(z.string()).default([]),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    // ძველი მისამართი (მაგ. /rustavi-2-live/): თუ მითითებულია, ჩანაწერი ამ მისამართზე ქვეყნდება /posts/<id>/-ის ნაცვლად
    legacyPath: z.string().optional(),
    seoTitle: z.string().optional(),
    updated: z.coerce.date().optional(),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
  }),
});
const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({ title: z.string(), description: z.string().optional(), image: z.string().optional() }),
});
export const collections = { posts, pages };
