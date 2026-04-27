import { defineCollection, z } from 'astro:content';

const ebooks = defineCollection({
	type: 'data',
	schema: z.object({
		title: z.string(),
		description: z.string(),
		price: z.string(),
		image: z.string(),
		ctaLink: z.string(),
		badge: z.string().optional(),
	}),
});

export const collections = { ebooks };
