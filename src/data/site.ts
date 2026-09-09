export const navLinks = [
	{ href: '/', label: '主页' },
	{ href: '/blog', label: '博客' },
	{ href: '/projects', label: '项目' },
	{ href: '/about', label: '关于' },
	{ href: '/links', label: '友链' },
];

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

export const projects = [
	{
		title: '数据洞察平台',
		description: '占位项目：一个企业级数据可视化仪表盘，支持实时数据监控与自定义报表。',
		tags: ['React', 'D3.js', 'TypeScript'],
		image: '/projects/insight.webp',
		placeholder: true,
	},
	{
		title: '内容创作工具',
		description: '占位项目：面向创作者的内容管理与发布平台，注重编辑体验与协作流程。',
		tags: ['Next.js', 'Prisma', 'Tailwind CSS'],
		image: '/projects/creator.webp',
		placeholder: true,
	},
	{
		title: '效率工具套件',
		description: '占位项目：一套提升团队效率的轻量级工具应用，聚焦交互细节与可访问性。',
		tags: ['Vue 3', 'Vite', 'Pinia'],
		image: '/projects/toolkit.webp',
		placeholder: true,
	},
];

export const featuredProjects = projects.slice(0, 3);

export const friends = [
	{
		name: '张洪Heo',
		url: 'https://blog.zhheo.com/',
		description: '分享设计与科技生活',
	},
	{
		name: 'Kai',
		url: 'https://kaiyi.cool/',
		description: 'A host of a tech podcast Web Worker',
	},
	{
		name: 'Riri',
		url: 'https://daydreamer-riri.me/',
		description: 'Stay gold, pony boy.',
	},
	{
		name: 'liruifengv',
		url: 'https://liruifengv.com/',
		description: 'Web 开发者，Astro 项目成员，开源爱好者',
	},
	{
		name: '戴兜@DaiDR',
		url: 'https://im.daidr.me',
		description: 'Coding the world.',
	},
	{
		name: '冰冻大西瓜',
		url: 'https://bddxg.top/',
		description: '清凉世界，激荡人生',
	},
	{
		name: 'R·ex / Zeng',
		url: 'https://blog.rexskz.info/',
		description: '音游狗、安全狗、攻城狮、业余设计师、段子手、苦学日语的少年',
	},
	{
		name: '若川视野',
		url: 'https://ruochuan12.github.io/',
		description: '若川的博客',
	},
	{
		name: '妙才的博客',
		url: 'https://i5lin.top/#blog',
		description: '独自开发者+莆田鞋贩子 VX: Pls-recovery',
	},
];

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
