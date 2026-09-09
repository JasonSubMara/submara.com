// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://submara.com',
	integrations: [
		mdx(),
		sitemap({
			i18n: {
				defaultLocale: 'zh',
				locales: {
					zh: 'zh-CN',
					en: 'en',
				},
			},
		}),
	],
	i18n: {
		defaultLocale: 'zh',
		locales: ['zh', 'en'],
		routing: {
			prefixDefaultLocale: false,
		},
	},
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
		'/en/friends': '/en/links',
		'/en/notes': '/en/blog',
		'/en/contact': '/en/about',
		'/en/resume': '/en/about',
	},
});
