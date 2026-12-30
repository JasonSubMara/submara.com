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
		title: '青蚨守舍',
		role: '独立开发',
		period: '2026.11 – 至今',
		summary: '我的第一款 iOS 记账应用。记收支、管账户，账本默认留在本机，需要时经 iCloud 在自己的设备之间同步。',
		links: [
			{ label: 'App Store', url: 'https://apps.apple.com/app/id6825598474' },
			{ label: 'TestFlight', url: 'https://testflight.apple.com/join/zWd6UxkE' },
			{ label: '隐私政策', url: '/qingfushoushe/privacy/' },
			{ label: '支持', url: '/qingfushoushe/support/' },
		],
		image: qingfuCover.src,
		tags: ['iOS', 'iCloud', 'AirBuild'],
		sections: [
			{
				title: '产品',
				items: [
					'面向个人的中文记账：收入、支出、转账，以及存款、钱包、理财、固定资产、信用卡和贷款等账户。',
					'首页看净资产与预算执行，账单、分析和「我的」页覆盖日常记账到数据导出。',
				],
			},
			{
				title: '数据与隐私',
				items: [
					'账本默认只保存在本机。打开 iCloud 后，只在同一 Apple 账号下的设备之间同步，不上传到应用方服务器。',
					'没有埋点、广告和第三方 SDK。隐私政策与支持页放在本站。',
				],
			},
			{
				title: '怎么做出来的',
				items: [
					'用 Lovart 做品牌与页面，再用 AirBuild 完成 iOS 开发、真机测试和上架。',
					'已上架美国、香港、台湾、日本、新加坡、澳门的 App Store。',
				],
			},
		],
	},
	{
		slug: 'vpp-ai-assistant',
		title: '电力交易智能助手',
		role: '前端开发工程师',
		period: '2025.10 – 至今',
		summary:
			'面向电力交易场景的智能助手。接入多种大模型，通过 Function Calling 与 MCP 打通本地业务与外部数据，并用向量化知识库与角色化会话提升回答准确性。',
		links: [
			{
				label: '访问项目',
				url: 'https://www.yunchuangenergy.com/ai-chat/agent',
			},
		],
		image: vppAiCover.src,
		tags: ['Vue 3', 'Ant Design X', 'Qwen3.8', '百炼 WebSearch'],
		sections: [
			{
				title: '模型接入与本地 Tool',
				items: [
					'接入多种大模型，按业务场景灵活切换模型能力。',
					'使用 Function Calling 将本地数据接口包装为 Tool，供大模型按需调用业务数据。',
				],
			},
			{
				title: 'MCP 与知识库扩展',
				items: [
					'引入 MCP，让大模型能够调用外部数据源，突破本地接口边界。',
					'通过向量化模型处理业务文档，扩展整体知识库，支撑问答检索。',
				],
			},
			{
				title: '角色化协作与交叉验证',
				items: [
					'在会话中将大模型角色化，分别处理特定类型的数据任务。',
					'多角色互相验证输出结果，提高电力交易相关数据的准确性。',
				],
			},
		],
	},
	{
		slug: 'vpp-trading-platform',
		title: '电力交易辅助-虚拟电厂融合平台',
		role: '前端开发工程师',
		period: '2025.10 – 至今',
		summary:
			'主导平台从单体架构到现代化前端架构的全面升级，完成 1.0 版本重构与 2.0 版本融合开发，构建了统一、高效、可扩展的电力行业前端解决方案。',
		links: [
			{
				label: '访问项目',
				url: 'https://www.yunchuangenergy.com/admin2.0/market-information/spot-price-trend',
			},
		],
		image: vppCover.src,
		tags: ['Vue 3', 'TypeScript', 'Pinia', 'Ant Design Vue', 'ECharts'],
		sections: [
			{
				title: '1.0 前端架构重构',
				items: [
					'主导将原基于 RuoYi Vue 的遗留前端项目，全面重构至 Vue 3 + TypeScript + Pinia + Ant Design Vue 技术栈。',
					'重构项目结构，实现模块化、组件化，使代码组织更清晰，可维护性显著提升。',
					'引入 Pinia 进行统一状态管理，替换原有混乱的 Vuex 使用模式，状态流转更清晰，开发体验更良好。',
					'基于 Ant Design Vue 组件库进行 UI 全面升级，优化界面交互与视觉一致性，提升用户操作体验。',
				],
			},
			{
				title: '2.0 业务融合与功能增强',
				items: [
					'负责将原有独立的电力交易辅助系统与虚拟电厂平台业务进行深度融合，打造统一业务中台。',
					'针对海量、多维的电力交易与虚拟电厂运行数据，优化数据图表展示逻辑与性能。',
					'封装高复用、可配置的图表插件（基于 ECharts），统一数据映射、主题样式与交互行为，提升团队开发效率 50% 以上。',
					'开发融合后的核心功能模块，包括资源聚合监控看板、交易策略模拟、实时负荷预测与调度指令下发等。',
				],
			},
			{
				title: '权限体系与工程化改造',
				items: [
					'设计并实现平台级权限改造方案，支持多租户、多角色与复杂的代操盘业务场景。',
					'封装统一的权限校验 Hooks 与工具函数，特别是针对代操盘账户的无感切换功能，保障业务连续性与数据隔离安全。',
				],
			},
		],
	},
	{
		slug: 'lzdxedu-classroom',
		title: '量云云课堂-学习端',
		role: '前端开发工程师',
		period: '2021.05 – 2025.07',
		summary: '聚焦企业员工培训数字化需求，搭建覆盖 PC 和 H5 端的企业内部线上学习系统。',
		links: [
			{ label: 'PC 端', url: 'https://pc.lzdxedu.com' },
			{ label: 'H5 端', url: 'https://h5.lzdxedu.com' },
		],
		image: lzdxeduCover.src,
		tags: ['React', 'Tailwind CSS', 'Ant Design', 'Uni-App', 'xgplayer'],
		sections: [
			{
				title: '项目职责',
				items: [
					'负责个性化登录页、学习页面等核心业务板块定制化开发与插件工具开发，完成 React、Tailwind CSS、Ant Design、Uni-App 等技术栈选型。',
					'参考北森、云学堂、魔学院等同类竞品功能，编码实现 OMO 培训项目、训练营、学习进度上报、积分体系、订单支付等多个模块。',
					'开发排行榜、订单展示等公用组件库，重构 PC 端 Class 类架构，优化 Function 组件状态管理。',
					'在 H5 端完成 UniApp 从 HBuilderX 到 CLI 部署的迁移，结合云端流水线提升部署效率，推动整体架构升级。',
					'开发西瓜播放器自定义插件工具，实现打点测试、防盗水印、自定义 Logo 等功能。',
					'基于网易云信 IM 搭建 AI 学习助手，实现打字机效果实时聊天与个性化学习推荐。',
					'联调客户端内嵌页面，确保用户交互与数据展示正常呈现。',
				],
			},
			{
				title: '项目成果',
				items: ['完成技术架构升级，大幅提升项目可维护性与开发效率，支撑多版本迭代稳定交付。'],
			},
		],
	},
];

export const featuredProjects = projects.slice(0, 3);

export function getProject(slug: string) {
	return projects.find((project) => project.slug === slug);
}

export const friends = [
	{ name: 'SkyWT', url: 'https://skywt.cn/' },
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
