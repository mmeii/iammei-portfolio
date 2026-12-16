import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const cards = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/cards' }),
  schema: z.object({
    title: z.string(),
    type: z.enum(['now', 'note', 'toy', 'find', 'photo']),
    date: z.coerce.date(),
    // A card with a url is an app: it shows as a tile on the shelf, not on the board.
    url: z.url().optional(),
    icon: z.string().optional(),
    color: z.string().optional(),
    blurb: z.string().optional(),
    tag: z.string().optional(),
  }),
});

export const collections = { cards };
