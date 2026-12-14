import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const cards = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/cards' }),
  schema: z.object({
    title: z.string(),
    type: z.enum(['now', 'note', 'toy', 'find', 'photo']),
    date: z.coerce.date(),
  }),
});

export const collections = { cards };
