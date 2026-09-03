export const SITE_TITLE = 'submara';
export const SITE_DESCRIPTION =
	'Full-stack developer. Builder. Problem solver. I build scalable web apps and share what I learn.';

export const IMAGES = {
	featured: 'https://a.lovart.ai/artifacts/agent/DSLvboJg2AKzTrNP.png',
	saas: 'https://a.lovart.ai/artifacts/agent/OTSLmqllNjO3v1Zf.png',
	site: 'https://a.lovart.ai/artifacts/agent/2SMR4lS8SFEaBSMn.png',
	avatar: 'https://a.lovart.ai/artifacts/agent/XGXFaLUzWo4Ffcom.png',
};

export const navLinks = [
	{ href: '/', label: 'HOME' },
	{ href: '/blog', label: 'BLOG' },
	{ href: '/projects', label: 'PROJECTS' },
	{ href: '/notes', label: 'NOTES' },
	{ href: '/about', label: 'ABOUT' },
	{ href: '/about#contact', label: 'CONTACT' },
];

export function formatPostDate(date: Date) {
	return date
		.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })
		.toUpperCase();
}

export const notes = [
	{
		num: '01',
		date: 'MAY 15, 2024',
		title: 'Thoughts on React Server Components',
		body: "RSC changes how we think about server code. It's not just a performance win—it's a mental model shift. The lines between client and server are blurring.",
	},
	{
		num: '02',
		date: 'MAY 12, 2024',
		title: 'Why I Prefer TypeScript Over JavaScript',
		body: 'Type safety makes large codebases manageable. Better DX, fewer refactors, and self-documenting code.',
	},
	{
		num: '03',
		date: 'MAY 08, 2024',
		title: 'Useful VS Code Extensions in 2024',
		body: 'My current stack: Next.js, ESLint, Prettier, GitLens, Tailwind CSS IntelliSense, and Zed. The right extensions reduce friction.',
	},
	{
		num: '04',
		date: 'MAY 01, 2024',
		title: 'Learning Rust: My Journey So Far',
		body: 'Memory safety without GC is a steep learning curve. Ownership makes sense now, but I still struggle with lifetimes.',
	},
	{
		num: '05',
		date: 'APR 28, 2024',
		title: 'Building in Public: Wins & Lessons',
		body: 'Sharing work in public can also teach humility. Not every post hits.',
	},
	{
		num: '06',
		date: 'APR 20, 2024',
		title: 'Docker Tips 2: Keep Re-learning',
		body: "Docker is simple until it isn't. Multi-stage builds, health checks, and compose profiles.",
	},
];

export const shortNotes = notes.slice(0, 4).map((note) => ({
	title: note.title,
	date: note.date.replace(/, \d{4}$/, ''),
	href: `/notes#note-${note.num}`,
}));

export const featuredProjects = [
	{
		title: 'nextauth-starter',
		description: 'A production-ready Next.js starter template with authentication.',
		stack: ['Next.js', 'Prisma', 'Tailwind CSS'],
		image: IMAGES.featured,
		href: '/projects',
	},
	{
		title: 'saas-kit',
		description: 'SaaS boilerplate with billing, teams, roles, and permissions.',
		stack: ['Next.js', 'Stripe', 'Tailwind CSS'],
		image: IMAGES.saas,
		href: '/projects',
	},
	{
		title: 'personal-website',
		description: 'My personal website and blog built with Next.js.',
		stack: ['Next.js', 'MDX', 'Tailwind CSS'],
		image: IMAGES.site,
		href: '/projects',
	},
	{
		title: 'devlink',
		description: 'A platform for developers to connect, share, and collaborate.',
		stack: ['Next.js', 'Socket.IO', 'Prisma'],
		image: IMAGES.featured,
		href: '/projects',
	},
];

export const allProjects = [
	{
		title: 'nextauth-starter',
		description: 'A production-ready Next.js starter template with authentication, RBAC, and email verification.',
		stack: ['Next.js', 'Prisma', 'Tailwind CSS'],
		image: IMAGES.featured,
		href: '/projects',
	},
	{
		title: 'saas-kit',
		description: 'SaaS boilerplate with billing, teams, roles, and analytics.',
		stack: ['Next.js', 'Stripe', 'Tailwind CSS'],
		image: IMAGES.saas,
		href: '/projects',
	},
	{
		title: 'personal-website',
		description: 'My personal website and blog built with Next.js and MDX.',
		stack: ['Next.js', 'MDX', 'Tailwind CSS'],
		image: IMAGES.site,
		href: '/projects',
	},
	{
		title: 'devlink',
		description: 'A platform for developers to connect, share, and collaborate.',
		stack: ['Next.js', 'Socket.IO', 'Prisma'],
		image: IMAGES.featured,
		href: '/projects',
	},
	{
		title: 'ai-chat',
		description: 'Real-time AI chat application with conversation history and streaming responses.',
		stack: ['Next.js', 'OpenAI', 'Prisma'],
		image: IMAGES.saas,
		href: '/projects',
	},
	{
		title: 'code-snippets',
		description: 'A collection of useful code snippets for full-stack developers.',
		stack: ['TypeScript', 'Node.js', 'SQL'],
		image: IMAGES.site,
		href: '/projects',
	},
];

export const friends = [
	{
		name: 'Lee Robinson',
		bio: 'Engineering leader and founder. Building Next.js and sharing learnings.',
		url: 'https://leerob.com',
		host: 'leerob.com',
	},
	{
		name: 'Fadhil Hazmi',
		bio: 'Indie maker and engineering student. Sharing projects and learnings.',
		url: 'https://fadhilhazmi.com',
		host: 'fadhilhazmi.com',
	},
	{
		name: 'Rizky Kurniawan',
		bio: 'Software engineer and tech writer. Passionate about backend and DevOps.',
		url: 'https://rizkycodes.com',
		host: 'rizkycodes.com',
	},
	{
		name: 'Ammar Faizi',
		bio: 'Full-stack developer. Exploring web, mobile, and design.',
		url: 'https://ammarfaizi.com',
		host: 'ammarfaizi.com',
	},
	{
		name: 'Kirisna Adi',
		bio: 'Indie hacker and product builder. Building in public and sharing.',
		url: 'https://kirisnaadi.com',
		host: 'kirisnaadi.com',
	},
	{
		name: 'Said Muhammad',
		bio: 'Developer and open source enthusiast. Sharing knowledge.',
		url: 'https://saidmuhammad.dev',
		host: 'saidmuhammad.dev',
	},
	{
		name: 'Hilman Ramadhan',
		bio: 'Tech enthusiast and student. Documenting journey and ideas.',
		url: 'https://hilmanramadhan.com',
		host: 'hilmanramadhan.com',
	},
	{
		name: 'Dimas Maulana',
		bio: 'Frontend developer. Building clean and intuitive UI.',
		url: 'https://dimasmlna.com',
		host: 'dimasmlna.com',
	},
];
