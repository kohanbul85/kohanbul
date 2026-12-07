import { defineCollection, z } from 'astro:content';

const creditItemSchema = z.object({
  role: z.string(),
  names: z.array(z.string()),
});

const awardItemSchema = z.object({
  year: z.number(),
  festival: z.string(),
  award: z.string().optional(),
  type: z.enum(['award', 'screening']).default('award'),
});

const worksCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title_ko: z.string(),
    title_en: z.string(),
    slug: z.string().optional(),
    year: z.number(),
    type: z.string(),
    country: z.string().default('대한민국'),
    runtime_min: z.number().optional(),
    thumbnail: z.string(),
    gallery: z.array(z.string()).default([]),
    is_featured: z.boolean().default(false),
    order: z.number().default(99),
    draft: z.boolean().default(false),
    credits: z.array(creditItemSchema).default([]),
    awards: z.array(awardItemSchema).default([]),
    cast: z.array(z.string()).default([]),
    genre_tags: z.array(z.string()).default([]),
    synopsis_en: z.string().optional(),
    trailer_youtube_id: z.string().optional(),
    inquiry_distributor: z.string().optional(),
    inquiry_community: z.string().optional(),
  }),
});

const directorCollection = defineCollection({
  type: 'content',
  schema: z.object({
    name_ko: z.string(),
    name_en: z.string(),
    birth_year_display: z.string().optional(),
    primary_role: z.string().optional(),
    profile_image: z.string(),
    email: z.string().optional(),
    bio_en: z.string().optional(),
    education: z.array(z.object({
      school: z.string(),
      department: z.string().optional(),
      degree: z.string().optional(),
    })).default([]),
    sns: z.object({
      instagram: z.string().optional(),
      vimeo: z.string().optional(),
      youtube: z.string().optional(),
    }).optional(),
  }),
});

const filmographyCollection = defineCollection({
  type: 'content',
  schema: z.object({
    year: z.number(),
    title_ko: z.string(),
    title_en: z.string().optional().default(''),
    roles: z.array(z.string()),
    role_detail: z.string().optional(),
    type: z.string().optional().default(''),
    work_slug: z.string().optional().default(''),
    link: z.string().optional(),
    order: z.number().default(99),
  }),
});

const dateString = z.coerce.date().transform(d => d.toISOString().split('T')[0]);

const notesCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    date: dateString,
    excerpt: z.string().optional(),
  }),
});

const criticismCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    author: z.string(),
    source: z.string().optional(),
    date: dateString,
    film: z.string().optional(),
    excerpt: z.string().optional(),
  }),
});

export const collections = {
  works: worksCollection,
  director: directorCollection,
  filmography: filmographyCollection,
  notes: notesCollection,
  criticism: criticismCollection,
};
