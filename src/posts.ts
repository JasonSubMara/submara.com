import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;
export type Note = CollectionEntry<'notes'>;

function byDateDesc<T extends { data: { pubDate: Date } }>(items: T[]) {
	return items.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export async function getPosts() {
	return byDateDesc(await getCollection('blog'));
}

export async function getNotes() {
	return byDateDesc(await getCollection('notes'));
}
