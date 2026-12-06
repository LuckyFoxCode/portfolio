import { defineCollection, defineContentConfig, z } from '@nuxt/content';

const projectSchema = z.object({
  title: z.string(),
  description: z.string(),
  date: z.string(),
  featured: z.boolean().default(false),
  image: z.string().optional(),
  stack: z.array(z.string()).default([]),
  repoUrl: z.string().url().optional(),
  liveUrl: z.string().url().optional(),
});

export default defineContentConfig({
  collections: {
    projects_en: defineCollection({
      type: 'page',
      source: 'en/projects/*.md',
      schema: projectSchema,
    }),
    projects_uk: defineCollection({
      type: 'page',
      source: 'uk/projects/*.md',
      schema: projectSchema,
    }),
  },
});
