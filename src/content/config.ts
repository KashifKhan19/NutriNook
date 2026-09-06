import { defineCollection, z } from 'astro:content';

const posts = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.string(),
    author: z.string().default('Editor Team'),
    category: z.string(),
    // ✅ add this line:
    categorySlug: z.string().optional(),
    tags: z.array(z.string()).default([]),
    slug: z.string().optional(),
    hero: z.string().optional(),
    alt: z.string().optional(),
    readingTime: z.string().optional(),
  }),
});

export const collections = { posts };
