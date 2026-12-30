import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE_TITLE } from '../consts';
import { copy } from '../copy';
import { getNotes, getPosts } from '../posts';

export async function GET(context: APIContext) {
	const [posts, notes] = await Promise.all([getPosts(), getNotes()]);
	const items = [
		...posts.map((post) => ({
			title: post.data.title,
			description: post.data.description,
			pubDate: post.data.pubDate,
			link: `/blog/${post.id}/`,
		})),
		...notes.map((note) => ({
			title: note.data.title,
			description: note.data.description,
			pubDate: note.data.pubDate,
			link: `/notes/${note.id}/`,
		})),
	].sort((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf());

	return rss({
		title: SITE_TITLE,
		description: copy.description,
		site: context.site!,
		items,
	});
}
