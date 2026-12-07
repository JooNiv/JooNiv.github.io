import { defineCollection, reference } from 'astro:content'
import { file, glob } from 'astro/loaders'
import { z } from 'astro/zod'
import { parse } from 'yaml'

const generateId = ({ entry }) => entry.replace(/\.mdx$/, '')

const baseSchema = image => z.object({
  title: z.string(),
  date: z.coerce.date(),
  published: z.boolean().default(true),
  description: z.string().optional(),
  tags: z.array(z.string()).default([]),
  header: z.object({ teaser: image().optional() }).default({}),
  filters: z.record(z.string(), z.string().nullable()).default({}),
}).loose()

const publications = defineCollection({
  loader: glob({ pattern: '*.mdx', base: './src/content/publications', generateId }),
  schema: ({ image }) => baseSchema(image).extend({
    header: z.object({ teaser: image(), alt: z.string() }),
    author: reference('authors').optional(),
    hidden: z.boolean().optional(),
    lead: z.string().optional(),
  }),
})

const events = defineCollection({
  loader: glob({ pattern: '*.mdx', base: './src/content/events', generateId }),
  schema: ({ image }) => baseSchema(image).extend({
    link: z.string(),
    when: z.string(),
    summary: z.string(),
  }),
})

const authors = defineCollection({
  loader: file('./src/data/authors.yml'),
  schema: ({ image }) => z.object({
    name: z.string(),
    bio: z.string(),
    avatar: image(),
  }),
})

const link = z.object({ title: z.string(), href: z.string() })

// getCollection() does not keep file order, so record each entry's position in the file
const inFileOrder = text => parse(text).map((entry, order) => ({ ...entry, order }))

const accessCards = defineCollection({
  loader: file('./src/data/access-cards.yml', { parser: inFileOrder }),
  schema: ({ image }) => z.object({
    order: z.number(),
    title: z.string(),
    href: z.string(),
    teaser: image(),
    description: z.string(),
    links: z.array(link),
  }),
})

const accessResources = defineCollection({
  loader: file('./src/data/access-resources.yml', { parser: inFileOrder }),
  schema: ({ image }) => z.object({
    order: z.number(),
    category: z.enum(['quantum', 'supercomputer', 'emulation']),
    name: z.string(),
    retired: z.boolean().optional(),
    desc: z.string(),
    image: image(),
    links: z.array(z.object({ link: z.string(), teaser: z.string(), icon: z.string().optional() })),
  }),
})

export const collections = { publications, events, authors, accessCards, accessResources }
