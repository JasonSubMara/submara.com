// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://submara.com',
	integrations: [mdx(), sitemap()],
	markdown: {
		shikiConfig: {
			theme: 'min-light',
		},
	},
	redirects: {
		'/friends': '/links',
		'/notes': '/blog',
		'/contact': '/about',
		'/resume': '/about',
	},
});
