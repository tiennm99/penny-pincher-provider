import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { parse } from 'yaml';
import { z } from 'zod';
import { providerSchema, toolSchema } from './schema.js';

/**
 * Parse one provider file: YAML frontmatter, then markdown notes.
 * @param {string} id
 * @param {string} text
 * @returns {import('./schema.js').Provider}
 */
export function parseProvider(id, text) {
	const match = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/.exec(text.replaceAll('\r\n', '\n'));
	if (!match) throw new Error(`${id}: missing YAML frontmatter`);
	// The core schema keeps dates such as 2026-12-23 as strings.
	const result = providerSchema.safeParse(parse(match[1], { schema: 'core' }));
	if (!result.success) throw new Error(`${id}:\n${z.prettifyError(result.error)}`);
	return { id, ...result.data, notes: match[2].trim(), rank: { plans: 0, free: 0 } };
}

/**
 * The maintainer's order per tab. Providers it does not list come after it, by name.
 * @param {string} [root] repository root
 * @returns {{plans: string[], free: string[]}}
 */
export const loadOrder = (root = process.cwd()) =>
	z
		.strictObject({ plans: z.array(z.string()), free: z.array(z.string()) })
		.parse(JSON.parse(readFileSync(path.join(root, 'data/order.json'), 'utf8')));

/**
 * Load every provider, sorted by name, each with its place in the maintainer's order.
 * Collects all file errors before throwing, so one run reports everything.
 * @param {string} [root] repository root
 */
export function loadProviders(root = process.cwd()) {
	const dir = path.join(root, 'data/providers');
	const order = loadOrder(root);
	const place = (/** @type {string[]} */ list, /** @type {string} */ id) => {
		const i = list.indexOf(id);
		return i === -1 ? list.length : i;
	};
	/** @type {import('./schema.js').Provider[]} */
	const providers = [];
	/** @type {string[]} */
	const errors = [];
	for (const file of readdirSync(dir)) {
		if (!file.endsWith('.md')) continue;
		const id = file.slice(0, -3);
		try {
			if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)) throw new Error(`${id}: filename must be kebab-case`);
			const provider = parseProvider(id, readFileSync(path.join(dir, file), 'utf8'));
			provider.rank = { plans: place(order.plans, id), free: place(order.free, id) };
			providers.push(provider);
		} catch (error) {
			errors.push(error instanceof Error ? error.message : String(error));
		}
	}
	if (errors.length) throw new Error(errors.join('\n\n'));
	return providers.sort((a, b) => a.name.localeCompare(b.name));
}

/** @param {string} [root] repository root */
export function loadTools(root = process.cwd()) {
	return z.array(toolSchema).parse(JSON.parse(readFileSync(path.join(root, 'data/tools.json'), 'utf8')));
}
