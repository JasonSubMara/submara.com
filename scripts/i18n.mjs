#!/usr/bin/env node
/**
 * Translate Chinese source content into English.
 *
 * Source of truth (always edit these in Chinese):
 *   - src/content/blog/*.md
 *   - src/i18n/source/content.json
 *
 * Generated English (do not treat as source):
 *   - src/content/en/blog/*.md
 *   - src/i18n/generated/en.json
 *
 * Usage:
 *   npm run i18n            translate Chinese that changed since last run
 *   npm run i18n -- --force retranslate everything, including existing posts
 *   npm run i18n -- --check fail if English is stale (no API calls)
 *   npm run build           runs i18n first, then astro build
 *
 * Needs either:
 *   ALIBABA_CLOUD_ACCESS_KEY_ID + ALIBABA_CLOUD_ACCESS_KEY_SECRET  (阿里云机器翻译)
 *   or OPENAI_API_KEY (OpenAI-compatible)
 */

import { createHash, createHmac, randomUUID } from 'node:crypto';
import {
	existsSync,
	mkdirSync,
	readdirSync,
	readFileSync,
	writeFileSync,
} from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const BLOG_ZH = join(ROOT, 'src/content/blog');
const BLOG_EN = join(ROOT, 'src/content/en/blog');
const SOURCE_JSON = join(ROOT, 'src/i18n/source/content.json');
const GENERATED_JSON = join(ROOT, 'src/i18n/generated/en.json');
const CACHE_JSON = join(ROOT, 'src/i18n/generated/cache.json');

const args = new Set(process.argv.slice(2));
const CHECK = args.has('--check');
const FORCE = args.has('--force');

loadEnv(join(ROOT, '.env'));

const ALIMT_ID = process.env.ALIBABA_CLOUD_ACCESS_KEY_ID ?? '';
const ALIMT_SECRET = process.env.ALIBABA_CLOUD_ACCESS_KEY_SECRET ?? '';
const ALIMT_ENDPOINT = (process.env.ALIMT_ENDPOINT ?? 'mt.cn-hangzhou.aliyuncs.com').replace(
	/^https?:\/\//,
	'',
);
const ALIMT_SCENE = process.env.ALIMT_SCENE ?? 'general';
const OPENAI_KEY = process.env.OPENAI_API_KEY ?? '';
const OPENAI_BASE = (process.env.OPENAI_BASE_URL ?? 'https://api.openai.com/v1').replace(/\/$/, '');
const OPENAI_MODEL = process.env.OPENAI_MODEL ?? 'gpt-4o-mini';
const PROVIDER = ALIMT_ID && ALIMT_SECRET ? 'alimt' : OPENAI_KEY ? 'openai' : '';
const CHUNK_SIZE = PROVIDER === 'alimt' ? 4500 : 7000;

function loadEnv(path) {
	if (!existsSync(path)) return;
	for (const line of readFileSync(path, 'utf8').split('\n')) {
		const trimmed = line.trim();
		if (!trimmed || trimmed.startsWith('#')) continue;
		const eq = trimmed.indexOf('=');
		if (eq < 1) continue;
		const key = trimmed.slice(0, eq).trim();
		let value = trimmed.slice(eq + 1).trim();
		if (
			(value.startsWith('"') && value.endsWith('"')) ||
			(value.startsWith("'") && value.endsWith("'"))
		) {
			value = value.slice(1, -1);
		}
		if (!(key in process.env)) process.env[key] = value;
	}
}

function hash(text) {
	return createHash('sha256').update(text).digest('hex');
}

function readJson(path, fallback) {
	if (!existsSync(path)) return fallback;
	return JSON.parse(readFileSync(path, 'utf8'));
}

function writeJson(path, data) {
	mkdirSync(dirname(path), { recursive: true });
	writeFileSync(path, `${JSON.stringify(data, null, '\t')}\n`);
}

function splitFrontmatter(raw) {
	if (!raw.startsWith('---\n') && !raw.startsWith('---\r\n')) {
		return { fmRaw: '', body: raw };
	}
	const end = raw.indexOf('\n---', 3);
	if (end === -1) return { fmRaw: '', body: raw };
	return {
		fmRaw: raw.slice(4, end).replace(/\r$/, ''),
		body: raw.slice(end + 4).replace(/^\r?\n/, ''),
	};
}

function getFmValue(fmRaw, key) {
	const match = fmRaw.match(new RegExp(`^${key}:\\s*(.*)$`, 'm'));
	if (!match) return '';
	const raw = match[1].trim();
	if ((raw.startsWith('"') && raw.endsWith('"')) || (raw.startsWith("'") && raw.endsWith("'"))) {
		return raw.slice(1, -1);
	}
	return raw;
}

function setFmValue(fmRaw, key, value) {
	const line = `${key}: ${JSON.stringify(value)}`;
	const re = new RegExp(`^${key}:\\s*.*$`, 'm');
	if (re.test(fmRaw)) return fmRaw.replace(re, line);
	return `${fmRaw.trimEnd()}\n${line}`;
}

function extractFences(markdown) {
	const fences = [];
	const stripped = markdown.replace(/```[\s\S]*?```/g, (block) => {
		const token = `%%CODE_${fences.length}%%`;
		fences.push(block);
		return token;
	});
	return { stripped, fences };
}

function restoreFences(markdown, fences) {
	return markdown.replace(/%%CODE_(\d+)%%/g, (_, index) => fences[Number(index)] ?? '');
}

function rewriteLocalizedLinks(markdown) {
	return markdown.replace(/\]\((\/(?:blog|projects|about|links)[^)]*)\)/g, (full, path) => {
		if (path.startsWith('/en/')) return full;
		return `](/en${path})`;
	});
}

function splitChunks(text, max = CHUNK_SIZE) {
	if (text.length <= max) return [text];
	const parts = text.split(/(?=\n## )/);
	const chunks = [];
	let current = '';
	for (const part of parts) {
		if (part.length > max) {
			if (current) {
				chunks.push(current);
				current = '';
			}
			for (let i = 0; i < part.length; i += max) chunks.push(part.slice(i, i + max));
			continue;
		}
		if (current && current.length + part.length > max) {
			chunks.push(current);
			current = part;
		} else {
			current += part;
		}
	}
	if (current) chunks.push(current);
	return chunks;
}

function percentEncode(value) {
	return encodeURIComponent(value)
		.replace(/!/g, '%21')
		.replace(/'/g, '%27')
		.replace(/\(/g, '%28')
		.replace(/\)/g, '%29')
		.replace(/\*/g, '%2A');
}

async function alimtTranslate(text) {
	const params = {
		AccessKeyId: ALIMT_ID,
		Action: 'TranslateGeneral',
		Format: 'JSON',
		FormatType: 'text',
		RegionId: 'cn-hangzhou',
		Scene: ALIMT_SCENE,
		SignatureMethod: 'HMAC-SHA1',
		SignatureNonce: randomUUID(),
		SignatureVersion: '1.0',
		SourceLanguage: 'zh',
		SourceText: text,
		TargetLanguage: 'en',
		Timestamp: new Date().toISOString().replace(/\.\d{3}Z$/, 'Z'),
		Version: '2018-10-12',
	};
	const canonical = Object.keys(params)
		.sort()
		.map((key) => `${percentEncode(key)}=${percentEncode(String(params[key]))}`)
		.join('&');
	const stringToSign = `POST&${percentEncode('/')}&${percentEncode(canonical)}`;
	const signature = createHmac('sha1', `${ALIMT_SECRET}&`).update(stringToSign).digest('base64');
	const body = `${canonical}&Signature=${percentEncode(signature)}`;
	const response = await fetch(`https://${ALIMT_ENDPOINT}/`, {
		method: 'POST',
		headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
		body,
	});
	const data = await response.json();
	if (!response.ok || Number(data.Code) !== 200) {
		throw new Error(`Aliyun MT ${data.Code ?? response.status}: ${data.Message ?? JSON.stringify(data).slice(0, 400)}`);
	}
	const translated = data.Data?.Translated;
	if (typeof translated !== 'string') throw new Error('Empty Aliyun MT response');
	return translated;
}

async function chat(user, system) {
	const response = await fetch(`${OPENAI_BASE}/chat/completions`, {
		method: 'POST',
		headers: {
			Authorization: `Bearer ${OPENAI_KEY}`,
			'Content-Type': 'application/json',
		},
		body: JSON.stringify({
			model: OPENAI_MODEL,
			temperature: 0.2,
			messages: [
				{ role: 'system', content: system },
				{ role: 'user', content: user },
			],
		}),
	});
	if (!response.ok) {
		const detail = await response.text();
		throw new Error(`Translate API ${response.status}: ${detail.slice(0, 400)}`);
	}
	const data = await response.json();
	const content = data.choices?.[0]?.message?.content?.trim();
	if (!content) throw new Error('Empty translation response');
	return content;
}

function unwrapMarkdown(text) {
	return text.replace(/^```(?:json|markdown|md)?\n([\s\S]*?)\n```$/, '$1').trim();
}

const MARKDOWN_SYSTEM = `You translate Chinese technical blog posts into natural, precise English.
Rules:
- Keep markdown structure, headings, lists, tables, blockquotes, and image paths.
- Keep %%CODE_N%% placeholders exactly as they are. Never translate them.
- Do not translate code, file names, URLs, npm packages, API names, or inline backticks unless they are full Chinese sentences.
- Keep the author's technical meaning; do not add or remove sections.
- Translate image alt text.
- Return only the translated markdown, no commentary.`;

const JSON_SYSTEM = `You translate a JSON object from Chinese to English for a personal site.
Rules:
- Return valid JSON only, same shape as the input.
- Translate string values written in Chinese.
- Keep URLs, names that are already English, brand names, and keys unchanged.
- Keep person names (keys in "friends") unchanged; translate their bios.
- Role titles like 前端开发工程师 become Frontend Engineer.
- Dates like 2025.10 – 至今 become Oct 2025 – Present.`;

function hasChinese(text) {
	return /[\u4e00-\u9fff]/.test(text);
}

async function translateText(text, system) {
	if (!text || !hasChinese(text)) return text;
	if (PROVIDER === 'alimt') return alimtTranslate(text);
	return unwrapMarkdown(await chat(text, system));
}

async function translateJsonValue(value, key = '') {
	if (key === 'url' || /url$/i.test(key)) return value;
	if (typeof value === 'string') return translateText(value, JSON_SYSTEM);
	if (Array.isArray(value)) {
		const next = [];
		for (const item of value) next.push(await translateJsonValue(item));
		return next;
	}
	if (value && typeof value === 'object') {
		const next = {};
		for (const [childKey, childValue] of Object.entries(value)) {
			next[childKey] = await translateJsonValue(childValue, childKey);
		}
		return next;
	}
	return value;
}

async function translateMarkdownBody(body) {
	const chunks = splitChunks(body);
	const out = [];
	for (const chunk of chunks) {
		out.push(await translateText(chunk, MARKDOWN_SYSTEM));
	}
	return out.join('').replace(/^\n/, '');
}

async function translateBlog(fileName, raw, cacheKey, cache) {
	const { fmRaw, body } = splitFrontmatter(raw);
	const { stripped, fences } = extractFences(body);
	const title = getFmValue(fmRaw, 'title');
	const description = getFmValue(fmRaw, 'description');
	const nextTitle = await translateText(title, MARKDOWN_SYSTEM);
	const nextDescription = await translateText(description, MARKDOWN_SYSTEM);
	const translatedBody = restoreFences(await translateMarkdownBody(stripped), fences);
	let nextFm = setFmValue(fmRaw, 'title', nextTitle);
	nextFm = setFmValue(nextFm, 'description', nextDescription);
	const markdown = `---\n${nextFm}\n---\n${rewriteLocalizedLinks(translatedBody)}\n`;
	mkdirSync(BLOG_EN, { recursive: true });
	writeFileSync(join(BLOG_EN, fileName), markdown);
	cache[cacheKey] = hash(raw);
}

async function translateContent(source, cache) {
	const parsed =
		PROVIDER === 'alimt'
			? await translateJsonValue(source)
			: JSON.parse(unwrapMarkdown(await chat(JSON.stringify(source, null, 2), JSON_SYSTEM)));
	writeJson(GENERATED_JSON, parsed);
	cache['source/content.json'] = hash(JSON.stringify(source));
}

function listBlogFiles() {
	return readdirSync(BLOG_ZH).filter(
		(name) => (name.endsWith('.md') || name.endsWith('.mdx')) && !name.startsWith('_'),
	);
}

async function main() {
	const cache = readJson(CACHE_JSON, {});
	const source = readJson(SOURCE_JSON, null);
	if (!source) throw new Error(`Missing ${relative(ROOT, SOURCE_JSON)}`);

	const stale = [];
	const sourceHash = hash(JSON.stringify(source));
	if (FORCE || cache['source/content.json'] !== sourceHash) {
		stale.push('source/content.json');
	}

	const blogs = listBlogFiles().map((fileName) => {
		const raw = readFileSync(join(BLOG_ZH, fileName), 'utf8');
		const cacheKey = `blog/${fileName}`;
		return { fileName, raw, cacheKey, stale: FORCE || cache[cacheKey] !== hash(raw) };
	});
	stale.push(...blogs.filter((post) => post.stale).map((post) => post.cacheKey));

	if (CHECK) {
		if (stale.length) {
			console.error('English is stale. Run npm run i18n\n' + stale.map((item) => `  - ${item}`).join('\n'));
			process.exit(1);
		}
		console.log('English translations are up to date.');
		return;
	}

	if (!stale.length) {
		console.log('Nothing to translate.');
		return;
	}

	if (!PROVIDER) {
		console.error(
			`Need Aliyun Machine Translation credentials to translate:\n${stale.map((item) => `  - ${item}`).join('\n')}
Copy .env.example to .env and set:
  ALIBABA_CLOUD_ACCESS_KEY_ID
  ALIBABA_CLOUD_ACCESS_KEY_SECRET`,
		);
		process.exit(1);
	}

	console.log(
		PROVIDER === 'alimt'
			? `Using Aliyun Machine Translation via ${ALIMT_ENDPOINT}`
			: `Using ${OPENAI_MODEL} via ${OPENAI_BASE}`,
	);

	if (stale.includes('source/content.json')) {
		console.log('Translating site content…');
		await translateContent(source, cache);
		writeJson(CACHE_JSON, cache);
	}

	for (const post of blogs.filter((item) => item.stale)) {
		console.log(`Translating blog/${post.fileName}…`);
		await translateBlog(post.fileName, post.raw, post.cacheKey, cache);
		writeJson(CACHE_JSON, cache);
	}

	console.log('Done.');
}

main().catch((error) => {
	console.error(error.message ?? error);
	process.exit(1);
});
