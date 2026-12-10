// The fields each text file may have. Astro reports an error if one is missing or misspelled.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const item = z.strictObject({ name: z.string(), url: z.url(), about: z.string() });

const home = defineCollection({
  loader: glob({ pattern: 'home.md', base: 'src/content' }),
  schema: z.strictObject({
    name: z.string(),
    statement: z.string(),
    description: z.string(),
    affiliation: z.array(z.string()),
    footer: z.string(),
    links: z.array(z.strictObject({ name: z.string(), url: z.string() })),
    software: z.array(item),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: 'src/content/projects' }),
  schema: z.strictObject({
    title: z.string(),
    order: z.number(),
    note: z.string().optional(),
    url: z.url().optional(),
    article: z.string().optional(), // may name a draft; the link appears once it is published
  }),
});

// Drafts are read only while you work on the site (npm run dev), never when it is built.
const folders = import.meta.env.DEV ? ['writing/*.md', 'drafts/*.md'] : ['writing/*.md'];

const writing = defineCollection({
  loader: glob({
    pattern: folders,
    base: 'src/content',
    generateId: ({ entry }) => entry.replace(/^.*\//, '').replace(/\.md$/, ''),
  }),
  schema: z.strictObject({
    title: z.string(),
    summary: z.string(),
    date: z.date(),
    status: z.string().optional(),
  }),
});

export const collections = { home, projects, writing };
