import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const roamer = defineCollection({
	loader: glob({ base: './src/content/roamer', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: image().optional(),
			inProgress: z.boolean().default(false),
			// Ordered post slugs for a travel collection; keep individual URLs unchanged.
			children: z.array(z.string()).optional(),
			// Extra section listings this post also appears in; its URL stays under roamer.
			alsoIn: z.array(z.string()).optional(),
		}),
});

const foodie = defineCollection({
	loader: glob({ base: './src/content/foodie', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: image().optional(),
			inProgress: z.boolean().default(false),
		}),
});

const developer = defineCollection({
	loader: glob({ base: './src/content/developer', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: image().optional(),
			inProgress: z.boolean().default(false),
		}),
});

const melophile = defineCollection({
	loader: glob({ base: './src/content/melophile', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: image().optional(),
			inProgress: z.boolean().default(false),
		}),
});

const wonderer = defineCollection({
	loader: glob({ base: './src/content/wonderer', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: image().optional(),
			inProgress: z.boolean().default(false),
		}),
});

export const collections = { wonderer, roamer, foodie, developer, melophile };
