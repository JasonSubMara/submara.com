import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const blogSections = ['tech', 'life'] as const;
export type BlogSection = (typeof blogSections)[number];

const blogSchema = z.object({
	title: z.string(),
	description: z.string(),
	pubDate: z.coerce.date(),
	updatedDate: z.coerce.date().optional(),
	category: z.string().optional(),
	section: z.enum(blogSections).default('tech'),
	featured: z.boolean().optional(),
});

const blog = defineCollection({
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	schema: blogSchema,
});

const blogEn = defineCollection({
	loader: glob({ base: './src/content/en/blog', pattern: '**/*.{md,mdx}' }),
	schema: blogSchema,
});

export const collections = { blog, blogEn };
