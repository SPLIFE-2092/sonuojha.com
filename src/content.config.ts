import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const writing = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date().optional(),
    category: z.enum(['economic', 'ideas', 'markets', 'culture']),
    categoryLabel: z.string(),
    topic: z.string().optional(),
    primaryKeyword: z.string().optional(),
    aeoAnswer: z.string().optional(),
    faqs: z
      .array(
        z.object({
          q: z.string(),
          a: z.string(),
        })
      )
      .optional(),
    backLinkLabel: z.string().default('Explore Economic'),
    backLinkHref: z.string().default('/economic'),
  }),
});

export const collections = { writing };
