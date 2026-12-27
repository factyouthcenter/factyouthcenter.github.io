import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Mirrors docs/content-model.md. Each collection has one folder per language
// (el/, en/) and the same file name in both links the two versions together.
const base = (name: string) => glob({ pattern: '**/*.md', base: `./src/content/${name}` });

const projects = defineCollection({
  loader: base('projects'),
  schema: ({ image }) =>
    z.object({
      title: z.string().max(80),
      summary: z.string().max(200),
      type: z.enum(['erasmus-plus', 'mobility', 'local', 'other']),
      status: z.enum(['upcoming', 'ongoing', 'completed']),
      startDate: z.coerce.date(),
      endDate: z.coerce.date().optional(),
      location: z.string().optional(),
      partners: z.array(z.string()).default([]),
      cover: image(),
      coverAlt: z.string().min(5),
      gallery: z.array(z.object({ image: image(), alt: z.string().min(5) })).default([]),
      youtubeUrl: z.url().optional(),
      applyUrl: z.url().optional(),
      erasmusFunded: z.boolean().default(false),
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),
    }),
});

const workshops = defineCollection({
  loader: base('workshops'),
  schema: ({ image }) =>
    z.object({
      title: z.string().max(80),
      summary: z.string().max(200),
      category: z.enum(['art', 'theater', 'discussion', 'other']),
      schedule: z.string().max(120),
      startDate: z.coerce.date().optional(),
      endDate: z.coerce.date().optional(),
      location: z.string().optional(),
      facilitator: z.string().optional(),
      audience: z.string().optional(),
      howToJoin: z.string().optional(),
      cover: image(),
      coverAlt: z.string().min(5),
      active: z.boolean().default(true),
      draft: z.boolean().default(false),
    }),
});

const news = defineCollection({
  loader: base('news'),
  schema: ({ image }) =>
    z
      .object({
        title: z.string().max(80),
        date: z.coerce.date(),
        summary: z.string().max(200),
        cover: image().optional(),
        coverAlt: z.string().optional(),
        tags: z.array(z.string()).default([]),
        draft: z.boolean().default(false),
      })
      .refine((d) => !d.cover || (d.coverAlt && d.coverAlt.length >= 5), {
        message: 'Add alt text for the cover image',
        path: ['coverAlt'],
      }),
});

const pages = defineCollection({
  loader: base('pages'),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string().max(160),
      heroImage: image().optional(),
      heroAlt: z.string().optional(),
    }),
});

const team = defineCollection({
  loader: base('team'),
  schema: ({ image }) =>
    z
      .object({
        name: z.string().max(60),
        role: z.string().max(60),
        order: z.number().int(),
        /** The shape and colours behind the person (1 to 6). */
        shape: z.number().int().min(1).max(6).default(1),
        /** A cut-out: a PNG or WebP with a transparent background, about 850 x 800. */
        photo: image().optional(),
        photoAlt: z.string().optional(),
        draft: z.boolean().default(false),
      })
      .refine((d) => !d.photo || (d.photoAlt && d.photoAlt.length >= 5), { message: 'Add alt text for the photo', path: ['photoAlt'] }),
});

export const collections = { projects, workshops, news, pages, team };
