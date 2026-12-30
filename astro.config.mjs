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
		'/contact': '/about',
		'/resume': '/about',
		'/qingfushoushe/privacy.html': '/qingfushoushe/privacy/',
		'/qingfushoushe/support.html': '/qingfushoushe/support/',
		'/en': '/',
		'/en/blog': '/blog',
		'/en/projects': '/projects',
		'/en/about': '/about',
		'/en/links': '/links',
		'/en/friends': '/links',
		'/en/notes': '/notes',
		'/en/contact': '/about',
		'/en/resume': '/about',
		'/en/rss.xml': '/rss.xml',
		'/en/qingfushoushe/privacy': '/qingfushoushe/privacy/',
		'/en/qingfushoushe/support': '/qingfushoushe/support/',
		'/en/blog/[...slug]': '/blog/[...slug]',
		'/en/projects/[slug]': '/projects/[slug]',
		'/blog/summary-2026-middle': '/notes/summary-2026-middle',
		'/en/notes/[...slug]': '/notes/[...slug]',
	},
});
