import { getCollection, type CollectionEntry } from 'astro:content';
import type { Locale } from './config';

export type LocalizedPost = CollectionEntry<'blog'> | CollectionEntry<'blogEn'>;

function byDateDesc(a: LocalizedPost, b: LocalizedPost) {
	return b.data.pubDate.valueOf() - a.data.pubDate.valueOf();
}

export async function getEnglishPosts() {
	try {
		return (await getCollection('blogEn')).filter((post) => post.id !== '_placeholder');
	} catch {
		return [];
	}
}

export async function getLocalizedPosts(locale: Locale): Promise<LocalizedPost[]> {
	const zhPosts = await getCollection('blog');
	if (locale !== 'en') return [...zhPosts].sort(byDateDesc);

	const enMap = new Map((await getEnglishPosts()).map((post) => [post.id, post]));
	return zhPosts.map((post) => enMap.get(post.id) ?? post).sort(byDateDesc);
}

export async function hasMissingEnglishPosts() {
	const zhPosts = await getCollection('blog');
	const enPosts = await getEnglishPosts();
	return enPosts.length < zhPosts.length;
}
