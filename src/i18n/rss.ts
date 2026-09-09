import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE_TITLE } from '../consts';
import { getLocalizedPosts } from './posts';
import { useTranslations } from './ui';
import { localizePath, type Locale } from './utils';

export async function buildRss(context: APIContext, locale: Locale) {
	const posts = await getLocalizedPosts(locale);
	const t = useTranslations(locale);
	return rss({
		title: SITE_TITLE,
		description: t.description,
		site: context.site!,
		items: posts.map((post) => ({
			title: post.data.title,
			description: post.data.description,
			pubDate: post.data.pubDate,
			link: localizePath(locale, `/blog/${post.id}/`),
		})),
	});
}
