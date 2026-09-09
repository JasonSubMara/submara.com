import type { APIContext } from 'astro';
import { buildRss } from '../../i18n/rss';

export function GET(context: APIContext) {
	return buildRss(context, 'en');
}
