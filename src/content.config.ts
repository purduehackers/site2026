import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const text = z.string().trim().min(1);
const link = z.object({
  label: text,
  href: text.regex(/^(?:https:\/\/|\/[a-z0-9]|#[a-z])/),
});

// The folder and filename are the URL. Only reviewed Markdown files create pages.
const topics = defineCollection({
  loader: glob({ base: './src/data/topics', pattern: '**/*.md' }),
  schema: ({ image }) =>
    z
      .object({
        question: text,
        title: text,
        description: text,
        heading: z.tuple([text, text]),
        lead: text,
        action: link,
        photo: image(),
        alt: text,
        place: z.enum(['270/280', '280N']).optional(),
        jump: text,
        section: text,
        summary: text,
        inset: z.union([
          z.object({ label: text, text }),
          z.enum(['artwork', 'budget', 'fit', 'test', 'pitch']),
        ]),
        next: z.tuple([link, link]),
      })
      .strict(),
});

export const collections = { topics };
