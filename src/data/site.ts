import { contentEn, contentZh } from '../i18n/content';
import type { Locale } from '../i18n/config';
import lzdxeduCover from '../assets/lzdxedu.png';
import qingfuCover from '../assets/2026/青蚨守舍-首页.png';
import vppAiCover from '../assets/vpp-ai-bot.png';
import vppCover from '../assets/vpp.png';

export const techStack = [
	'React',
	'Vue',
	'TypeScript',
	'Node.js',
	'Next.js',
	'Tailwind CSS',
	'Git',
	'Docker',
];

export const contact = {
	email: 'jasonsubmara@gmail.com',
	x: { href: 'https://x.com/submaraG', label: '@submaraG' },
	wechat: 'jasonsubmara',
};

export type Project = {
	slug: string;
	title: string;
	role: string;
	period: string;
	summary: string;
	links?: { label: string; url: string }[];
	image?: string;
	tags: string[];
	sections: { title: string; items: string[] }[];
};

export const projects: Project[] = [
	{
		slug: 'qing-fu-shou-she',
		...contentZh.projects['qing-fu-shou-she'],
		image: qingfuCover.src,
		tags: ['iOS', 'iCloud', 'AirBuild'],
	},
	{
		slug: 'vpp-ai-assistant',
		...contentZh.projects['vpp-ai-assistant'],
		image: vppAiCover.src,
		tags: ['Vue 3', 'Ant Design X', 'Qwen3.8', '百炼 WebSearch'],
	},
	{
		slug: 'vpp-trading-platform',
		...contentZh.projects['vpp-trading-platform'],
		image: vppCover.src,
		tags: ['Vue 3', 'TypeScript', 'Pinia', 'Ant Design Vue', 'ECharts'],
	},
	{
		slug: 'lzdxedu-classroom',
		...contentZh.projects['lzdxedu-classroom'],
		image: lzdxeduCover.src,
		tags: ['React', 'Tailwind CSS', 'Ant Design', 'Uni-App', 'xgplayer'],
	},
];

export const featuredProjects = projects.slice(0, 3);

export function getProject(slug: string) {
	return projects.find((project) => project.slug === slug);
}

export const friends = [
	{ name: '张洪Heo', url: 'https://blog.zhheo.com/' },
	{ name: 'Kai', url: 'https://kaiyi.cool/' },
	{ name: 'Riri', url: 'https://daydreamer-riri.me/' },
	{ name: 'liruifengv', url: 'https://liruifengv.com/' },
	{ name: '戴兜@DaiDR', url: 'https://im.daidr.me' },
	{ name: '冰冻大西瓜', url: 'https://bddxg.top/' },
	{ name: 'R·ex / Zeng', url: 'https://blog.rexskz.info/' },
	{ name: '若川视野', url: 'https://ruochuan12.github.io/' },
	{ name: '妙才的博客', url: 'https://i5lin.top/#blog' },
];

export function friendDescription(friend: (typeof friends)[number], locale: Locale) {
	const dict = locale === 'en' ? contentEn.friends : contentZh.friends;
	return dict[friend.name as keyof typeof dict] ?? '';
}

export function friendHost(url: string) {
	try {
		return new URL(url).host.replace(/^www\./, '');
	} catch {
		return url;
	}
}

export function formatPostDate(date: Date) {
	return date.toLocaleDateString('en-CA', { timeZone: 'Asia/Shanghai' });
}
