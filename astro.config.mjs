// @ts-check

import { readFileSync } from 'node:fs';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://heejun.net',
	prefetch: false,
	integrations: [
		mdx(),
		sitemap({
			// Posts already carry their dates as JSON-LD in the built HTML.
			// Pages without a date (listings, About) get no lastmod.
			serialize(item) {
				const html = readFileSync(`dist${new URL(item.url).pathname}index.html`, 'utf8');
				const date =
					html.match(/"dateModified":"([^"]+)"/) ?? html.match(/"datePublished":"([^"]+)"/);
				return date ? { ...item, lastmod: date[1] } : item;
			},
		}),
	],
	markdown: {
		shikiConfig: {
			themes: { light: 'github-light', dark: 'dracula' },
		},
	},
	i18n: {
		defaultLocale: 'en',
		// Keep in sync with LOCALES in src/i18n/utils.ts
		locales: ['en', 'ko', 'zh', 'th', 'vi'],
		routing: {
			prefixDefaultLocale: false,
		},
	},
});
