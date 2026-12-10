import { defineCollection, defineContentConfig } from '@nuxt/content';
import { defineSitemapSchema } from '@nuxtjs/seo/content';
import { z } from 'zod';

function createProjectSchema(name: string) {
  return z.object({
    title: z.string(),
    description: z.string(),
    date: z.string(),
    featured: z.boolean().default(false),
    image: z.string().optional(),
    stack: z.array(z.string()).default([]),
    metrics: z
      .array(
        z.object({
          value: z.string(),
          label: z.string(),
          detail: z.string().optional(),
        }),
      )
      .default([]),
    repoUrl: z.string().url().optional(),
    liveUrl: z.string().url().optional(),
    sitemap: defineSitemapSchema({
      name,
      onUrl(url, entry) {
        url.loc = url.loc.replace(/^\/en(?=\/|$)/, '') || '/';
        if (typeof entry.date === 'string' && entry.date) {
          url.lastmod = entry.date;
        }
      },
    }),
  });
}

export default defineContentConfig({
  collections: {
    projects_en: defineCollection({
      type: 'page',
      source: 'en/projects/*.md',
      schema: createProjectSchema('projects_en'),
    }),
    projects_uk: defineCollection({
      type: 'page',
      source: 'uk/projects/*.md',
      schema: createProjectSchema('projects_uk'),
    }),
  },
});
