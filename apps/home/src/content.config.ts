import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Read only the metadata needed by the landing page. The blog remains the owner
// of the posts and their URLs; no articles are rendered on the home site.
const blogPosts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: '../blog/src/content/posts' }),
  schema: z.object({
    title: z.string().min(1),
    date: z.coerce.date(),
    description: z.string().min(1),
    updated: z.coerce.date().optional(),
    draft: z.boolean().default(true),
    publication: z.enum(['draft', 'published', 'archived']).optional(),
  }),
});
export const collections = { blogPosts };
