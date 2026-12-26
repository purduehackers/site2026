import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { topics } from './lib/guides';

const link = z.object({
  label: z.string().min(1),
  href: z.string().regex(/^(https:\/\/|\/[^/]|#|mailto:)/),
});

export const collections = {
  guides: defineCollection({
    loader: glob({ pattern: '*.md', base: './src/guides' }),
    schema: z.object({
      topic: z.enum(topics),
      title: z.string().min(1),
      heading: z.string().min(1),
      description: z.string().min(1),
      lead: z.string().min(1),
      photo: z.number().int(),
      choices: z.array(link.extend({ goal: z.string().min(1) })).min(2),
      action: link,
      related: z.array(z.string()).min(1),
    }),
  }),
};
