export const locales = ['zh', 'en'] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'zh';

export const localeHtmlLang: Record<Locale, string> = {
	zh: 'zh-CN',
	en: 'en',
};

export const localeOg: Record<Locale, string> = {
	zh: 'zh_CN',
	en: 'en_US',
};
