import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({pattern: '**/*.md', base: './src/content/posts'}),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    url: z.url().refine(url=>['http:','https:'].includes(new URL(url).protocol), '仅允许 HTTP 或 HTTPS 来源链接').optional(),
    category: z.string().min(1),
    tags: z.array(z.string()).default([]),
    publication: z.enum(['draft','published','archived']).optional(),
    draft: z.boolean().default(true),
  }),
});
export const collections = {posts};
