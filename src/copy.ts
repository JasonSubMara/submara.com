import { SITE_DESCRIPTION, SITE_TAGLINE, SITE_TITLE } from './consts';

export const copy = {
	description: SITE_DESCRIPTION,
	tagline: SITE_TAGLINE,
	skipToContent: '跳到主要内容',
	nav: {
		home: '主页',
		blog: '博客',
		notes: '随笔',
		projects: '项目',
		about: '关于',
		links: '友链',
	},
	navAria: {
		home: 'JasonSubmara 主页',
		menu: '菜单',
	},
	home: {
		kicker: '前端开发工程师 / 创意技术工作者',
		viewProjects: '看看做过的项目',
		readBlog: '读最近的文章',
		latestPosts: '最近写下的',
		selectedProjects: '我做出来的',
		aboutTitle: '把设计和代码放在同一张桌上。',
		friendsTitle: '朋友们的站点，也值得打开看看。',
		viewAll: '全部 →',
		metricPosts: '篇公开文章',
		metricProjects: '个做过的项目',
		metricFriends: '个往来站点',
		catalogBlog: '博客',
		catalogProjects: '项目',
	},
	blog: {
		title: '博客',
		pageDescription: '技术笔记与思考记录',
		year: 'Year',
		related: '相关文章',
		viewAll: '全部 →',
		toc: '目录',
		tocAria: '文章目录',
		empty: '还没有文章。',
		imagePreview: '查看大图',
		imageClose: '关闭预览',
	},
	projects: {
		title: '项目',
		pageDescription: '做过的产品、平台和工具',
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
	notes: {
		title: '随笔',
		kicker: '手记',
		pageDescription: '日常记录与随想',
		empty: '还没有随笔。',
		related: '其他随笔',
		back: '← 返回随笔',
	},
	links: {
		title: '友链',
		pageDescription: '推荐的朋友与资源',
		open: '打开',
	},
	notFound: {
		title: '页面未找到',
		message: '这个页面不存在，或已经搬家了。',
		backHome: '返回主页',
	},
	footer: '个人博客、随笔与简历',
} as const;

export function pageTitle(page: string) {
	return `${page} — ${SITE_TITLE}`;
}

export function homeTitle() {
	return `${SITE_TITLE} — ${copy.description}`;
}
