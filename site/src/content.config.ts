import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

const link = z.object({ label: z.string(), url: z.string().url() });

// One entry, id "main": who I am and how to reach me.
const profile = defineCollection({
  loader: file('src/data/profile.json'),
  schema: z.object({
    name: z.string(),
    fullName: z.string(),
    title: z.string(),
    tagline: z.string(),
    summary: z.string(),
    location: z.string(),
    email: z.string().email(),
    links: z.array(link),
    education: z.array(
      z.object({ degree: z.string(), institution: z.string(), detail: z.string().optional() }),
    ),
    certifications: z.array(z.object({ name: z.string(), status: z.string() })),
    languages: z.array(z.object({ name: z.string(), level: z.string() })),
  }),
});

// One entry per skill group, in display order.
const skills = defineCollection({
  loader: file('src/data/skills.json'),
  schema: z.object({
    order: z.number(),
    group: z.string(),
    items: z.array(z.string()),
  }),
});

// One Markdown file per position; the body holds the bullet points.
const experience = defineCollection({
  loader: glob({ base: './src/content/experience', pattern: '**/*.md' }),
  schema: z.object({
    role: z.string(),
    company: z.string(),
    start: z.coerce.date(),
    end: z.coerce.date().nullable(),
    summary: z.string(),
    tags: z.array(z.string()).default([]),
  }),
});

// One Markdown file per project; the body is the project page.
const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    start: z.coerce.date(),
    end: z.coerce.date().nullable(),
    summary: z.string(),
    tags: z.array(z.string()).default([]),
    links: z.array(link).default([]),
    order: z.number(),
  }),
});

export const collections = { profile, skills, experience, projects };
