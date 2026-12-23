import { z } from 'zod';
import { ACCESS, CHANGE_KINDS, FAMILIES, FREE_KINDS, REQUIRES, TOOLS, TRAINING } from './labels.js';

/**
 * @template {Record<string, string>} T
 * @param {T} labels
 */
const keys = (labels) =>
	z.enum(/** @type {[keyof T & string, ...(keyof T & string)[]]} */ (Object.keys(labels)));

const httpsUrl = z.string().regex(/^https:\/\/\S+$/, 'must be an https URL');
const day = z.iso.date('must be a real date, YYYY-MM-DD');
const api = z.strictObject({
	openai: z.union([httpsUrl, z.literal(true)]).optional(),
	anthropic: z.union([httpsUrl, z.literal(true)]).optional()
});
const status = z.enum(['open', 'limited', 'ended']).default('open');
const families = z.array(keys(FAMILIES)).min(1);

const tier = z.strictObject({
	name: z.string().min(1),
	price: z.number().min(0).nullable(),
	currency: z.enum(['USD', 'CNY']),
	perSeat: z.boolean().default(false),
	quota: z.string().min(1).max(80),
	limits: z.string().max(80).optional(),
	access: keys(ACCESS).optional(),
	promo: z
		.strictObject({ price: z.number().min(0), until: day.nullable(), note: z.string().max(100) })
		.optional()
});

const plan = z.strictObject({
	name: z.string().min(1),
	url: httpsUrl.optional(),
	status,
	access: keys(ACCESS),
	tools: z.array(keys(TOOLS)).default([]),
	models: families,
	api: api.optional(),
	training: keys(TRAINING).default('unknown'),
	catch: z.string().max(160).optional(),
	mainlandChina: z.boolean().default(false),
	tiers: z.array(tier).min(1)
});

const free = z.strictObject({
	name: z.string().max(40).optional(),
	url: httpsUrl.optional(),
	kind: keys(FREE_KINDS),
	status,
	quota: z.string().min(1).max(100),
	unofficial: z.boolean().default(false),
	requires: z
		.array(keys(REQUIRES))
		.min(1)
		.refine((r) => !r.includes('none') || r.length === 1, '"none" must stand alone'),
	access: keys(ACCESS),
	models: families,
	modelId: z.string().optional(),
	api: api.optional(),
	training: keys(TRAINING).default('unknown'),
	until: day.optional(),
	catch: z.string().max(160).optional(),
	mainlandChina: z.boolean().default(false)
});

export const providerSchema = z
	.strictObject({
		name: z.string().min(1),
		url: httpsUrl,
		referral: z.strictObject({ url: httpsUrl, perk: z.string().max(120).optional() }).optional(),
		summary: z.string().min(1).max(120),
		plans: z.array(plan).default([]),
		free: z.array(free).default([]),
		api: api.optional(),
		sources: z.array(httpsUrl).min(1).max(6),
		checked: day,
		changes: z
			.array(z.strictObject({ date: day, kind: keys(CHANGE_KINDS), note: z.string().max(140) }))
			.default([])
	})
	.refine((p) => p.plans.length + p.free.length > 0, 'needs at least one plan or free offer')
	.refine(
		(p) => p.free.length < 2 || p.free.every((f) => f.name),
		'name every free offer when there is more than one'
	);

/** A non-provider link shown in its own small block. */
export const toolSchema = z.strictObject({
	name: z.string(),
	url: httpsUrl,
	referral: z.strictObject({ url: httpsUrl, perk: z.string().max(120).optional() }).optional(),
	summary: z.string().max(200),
	price: z.string().max(120),
	checked: day
});

/**
 * @typedef {z.infer<typeof providerSchema>} ProviderFacts
 * @typedef {{plans: number, free: number}} Rank position in the maintainer's order
 * @typedef {ProviderFacts & {id: string, notes: string, rank: Rank}} Provider
 * @typedef {ProviderFacts['plans'][number]} Plan
 * @typedef {Plan['tiers'][number]} Tier
 * @typedef {ProviderFacts['free'][number]} FreeOffer
 * @typedef {z.infer<typeof toolSchema>} Tool
 */
