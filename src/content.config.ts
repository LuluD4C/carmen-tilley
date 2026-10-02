import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per artwork in src/content/work/.
const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      year: z.number(),
      series: z.string().optional(),
      medium: z.string(),
      dimensions: z.string().optional(),
      image: image(),
      alt: z.string(),
      // Extra photos: installation views, details, stills
      views: z
        .array(z.object({ image: image(), alt: z.string(), caption: z.string().optional() }))
        .default([]),
      featured: z.boolean().default(false),
      order: z.number().default(0), // higher shows first
    }),
});

// All shows in one list, newest first is handled on the page.
const exhibitions = defineCollection({
  loader: file('src/data/exhibitions.json'),
  schema: z.object({
    title: z.string(),
    venue: z.string(),
    city: z.string(),
    start: z.coerce.date(),
    end: z.coerce.date().optional(),
    kind: z.enum(['solo', 'group', 'degree show', 'screening', 'residency']),
    link: z.string().url().optional(),
  }),
});

export const collections = { work, exhibitions };
