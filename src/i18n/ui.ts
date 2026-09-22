import { contentEn, contentZh } from './content';
import type { Locale } from './config';

export const ui = {
	zh: {
		description: '前端开发工程师 / 创意技术工作者',
		tagline: '用代码构建有温度的数字体验',
		nav: {
			home: '主页',
			blog: '博客',
			projects: '项目',
			about: '关于',
			links: '友链',
		},
		navAria: {
			home: 'JasonSubmara 主页',
			menu: '菜单',
		},
		lang: {
			zh: '中',
			en: 'EN',
			switchToZh: '切换到中文',
			switchToEn: 'Switch to English',
		},
		home: {
			logoAlt:
				'JasonSubmara 签名 Logo — 花押字母 J，草书 Jasonsubmara，底部标语 CREATIVE · DESIGN · STORY',
			viewProjects: '查看项目',
			readBlog: '阅读博客',
			latestPosts: '最新文章',
			selectedProjects: '过往项目',
			viewAll: '查看全部 →',
		},
		blog: {
			title: '博客',
			pageDescription: '技术笔记与思考记录',
			year: 'Year',
			related: '相关文章',
			viewAll: '查看全部 →',
			toc: '目录',
			tocAria: '文章目录',
			langNote: '',
			filterAria: '文章分类',
			filterAll: '全部',
			filterTech: '技术',
			filterLife: '生活',
			empty: '这个分类还没有文章。',
			imagePreview: '查看大图',
			imageClose: '关闭预览',
		},
		projects: {
			title: '项目',
			pageDescription: '过往开发作品',
			overview: '项目概述',
			highlights: '核心工作与成果',
			back: '← 返回项目',
		},
		about: {
			title: '关于',
			bioLabel: '个人简介',
			stackLabel: '技术栈',
			contactLabel: '联系方式',
			email: '邮箱',
			wechat: '微信',
			bio: [
				'你好，我是 JasonSubmara，一名前端开发工程师。我热衷于将设计与技术结合，打造既美观又易用的数字产品。',
				'过去几年，我参与了多个 Web 应用与创意项目的开发，专注于组件化架构、性能优化和无障碍体验。',
			],
		},
		links: {
			title: '友链',
			pageDescription: '推荐的朋友与资源',
			visit: '访问 →',
		},
		notFound: {
			title: '页面未找到',
			message: '这个页面不存在，或已经搬家了。',
			backHome: '返回主页',
		},
		footer: '本站为个人博客/随笔/简历',
	},
	en: {
		description: 'Frontend engineer / creative technologist',
		tagline: 'Building digital experiences with warmth',
		nav: {
			home: 'Home',
			blog: 'Blog',
			projects: 'Projects',
			about: 'About',
			links: 'Friends',
		},
		navAria: {
			home: 'JasonSubmara home',
			menu: 'Menu',
		},
		lang: {
			zh: '中',
			en: 'EN',
			switchToZh: '切换到中文',
			switchToEn: 'Switch to English',
		},
		home: {
			logoAlt:
				'JasonSubmara signature logo — monogram J, cursive Jasonsubmara, tagline CREATIVE · DESIGN · STORY',
			viewProjects: 'View projects',
			readBlog: 'Read the blog',
			latestPosts: 'Latest posts',
			selectedProjects: 'Selected projects',
			viewAll: 'View all →',
		},
		blog: {
			title: 'Blog',
			pageDescription: 'Notes and writing on frontend engineering',
			year: 'Year',
			related: 'Related posts',
			viewAll: 'View all →',
			toc: 'Contents',
			tocAria: 'Table of contents',
			langNote: 'These posts are currently written in Chinese.',
			filterAria: 'Post sections',
			filterAll: 'All',
			filterTech: 'Tech',
			filterLife: 'Life',
			empty: 'No posts in this section yet.',
			imagePreview: 'View larger image',
			imageClose: 'Close preview',
		},
		projects: {
			title: 'Projects',
			pageDescription: 'Selected work',
			overview: 'Overview',
			highlights: 'Highlights',
			back: '← Back to projects',
		},
		about: {
			title: 'About',
			bioLabel: 'Bio',
			stackLabel: 'Stack',
			contactLabel: 'Contact',
			email: 'Email',
			wechat: 'WeChat',
			bio: [
				'Hi, I am JasonSubmara, a frontend engineer. I enjoy combining design and technology to build digital products that are both beautiful and easy to use.',
				'Over the past few years I have worked on web apps and creative projects, with a focus on component architecture, performance, and accessibility.',
			],
		},
		links: {
			title: 'Friends',
			pageDescription: 'Friends and sites I recommend',
			visit: 'Visit →',
		},
		notFound: {
			title: 'Page not found',
			message: 'This page does not exist, or it has moved.',
			backHome: 'Back to home',
		},
		footer: 'Personal blog, notes, and résumé',
	},
} as const;

export type UiDict = (typeof ui)[Locale];

export function useTranslations(locale: Locale) {
	const base = ui[locale];
	const content = locale === 'en' ? contentEn : contentZh;
	return {
		...base,
		description: content.site.description,
		tagline: content.site.tagline,
		about: {
			...base.about,
			bio: [...content.about.bio],
		},
	};
}
