import type { Locale } from './config';
import { defaultLocale } from './config';
import { contentEn } from './content';
import { useTranslations } from './ui';
import type { Project } from '../data/site';

export type { Locale };

export function getLocaleFromUrl(url: URL | string): Locale {
	const pathname = typeof url === 'string' ? url : url.pathname;
	const [, maybeLocale] = pathname.split('/');
	return maybeLocale === 'en' ? 'en' : defaultLocale;
}

export function stripLocalePrefix(pathname: string): string {
	if (pathname === '/en' || pathname === '/en/') return '/';
	if (pathname.startsWith('/en/')) {
		const rest = pathname.slice(3);
		return rest.startsWith('/') ? rest : `/${rest}`;
	}
	return pathname || '/';
}

export function localizePath(locale: Locale, path: string): string {
	const normalized = path.startsWith('/') ? path : `/${path}`;
	if (locale === defaultLocale) return normalized;
	if (normalized === '/') return '/en/';
	return `/en${normalized}`;
}

export function switchLocalePath(pathname: string, target: Locale): string {
	return localizePath(target, stripLocalePrefix(pathname));
}

export function navItems(locale: Locale) {
	const t = useTranslations(locale);
	return [
		{ href: localizePath(locale, '/'), label: t.nav.home },
		{ href: localizePath(locale, '/blog'), label: t.nav.blog },
		{ href: localizePath(locale, '/projects'), label: t.nav.projects },
		{ href: localizePath(locale, '/about'), label: t.nav.about },
		{ href: localizePath(locale, '/links'), label: t.nav.links },
	];
}

export function localizeProject(project: Project, locale: Locale): Project {
	if (locale !== 'en') return project;
	const copy = contentEn.projects[project.slug as keyof typeof contentEn.projects];
	if (!copy) return project;
	return {
		...project,
		...copy,
		links: copy.links ?? project.links,
	};
}

export function pageTitle(locale: Locale, page: string) {
	const t = useTranslations(locale);
	return `${page} — JasonSubmara`;
}

export function homeTitle(locale: Locale) {
	const t = useTranslations(locale);
	return `JasonSubmara — ${t.description}`;
}
