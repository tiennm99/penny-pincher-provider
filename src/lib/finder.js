import { FAMILIES, TOOLS } from '#lib/data/labels.js';
import { offersOf } from '#lib/offers.js';

/**
 * @typedef {import('#lib/offers.js').Offer} Offer
 * @typedef {import('#lib/data/schema.js').Provider} Provider
 *
 * @typedef {object} Filters
 * @property {'free' | 'plans'} view
 * @property {string} q
 * @property {string} sort key of SORTS for the open tab; empty is that tab's default
 * @property {'' | 'no-card' | 'no-card-or-unknown' | 'no-id' | 'none'} needs signup friction, free offers only
 * @property {string[]} kind free offer kinds
 * @property {'' | 'any' | 'tools'} access
 * @property {string[]} models model family slugs, any of
 * @property {'' | 'openai' | 'anthropic'} api
 * @property {string[]} tools tool slugs, any of; plans only
 * @property {number} max highest monthly USD price, 0 for no cap; plans only
 * @property {'' | 'never' | 'opt-out'} training
 * @property {boolean} noCn hide offers sold on mainland-China sites
 *
 * @typedef {object} Row
 * @property {Provider} provider
 * @property {Offer} offer best matching offer
 * @property {number} more other matching offers from the same provider
 */

/** @type {Filters} */
export const DEFAULTS = {
	view: 'free',
	q: '',
	sort: '',
	needs: '',
	kind: [],
	access: '',
	models: [],
	api: '',
	tools: [],
	max: 0,
	training: '',
	noCn: false
};

/** Price caps offered in the plans tab, USD per month. */
export const PRICE_CAPS = [5, 10, 20, 50, 100];

export const SORTS = /** @type {const} */ ({
	free: { '': 'Easiest to start', name: 'Name', checked: 'Recently checked' },
	plans: { '': 'Our order', price: 'Lowest price', name: 'Name', checked: 'Recently checked' }
});

/**
 * Saved filters. Each is a rule the visitor can see and change, not a recommendation.
 * @type {{id: string, label: string, filters: Partial<Filters>}[]}
 */
export const QUICK_PICKS = [
	{ id: 'no-card', label: 'Free API, no card', filters: { view: 'free', needs: 'no-card', kind: ['ongoing'], access: 'any' } },
	{ id: 'no-signup', label: 'No signup at all', filters: { view: 'free', needs: 'none' } },
	{ id: 'under-10', label: 'Plans up to $10', filters: { view: 'plans', max: 10, sort: 'price' } },
	{ id: 'claude-code', label: 'Plans for Claude Code', filters: { view: 'plans', tools: ['claude-code'] } },
	{ id: 'private', label: 'Free, says no training', filters: { view: 'free', training: 'never' } }
];

/**
 * @param {Offer} o
 * @param {Filters} f
 */
function matches(o, f) {
	if (o.view !== f.view || o.status === 'ended') return false;
	if (f.access === 'any' && o.access !== 'any') return false;
	if (f.access === 'tools' && o.access !== 'any' && o.access !== 'ai-tools') return false;
	if (f.models.length && !f.models.some((m) => o.models.some((x) => x === m))) return false;
	if (f.api && !o.api[f.api]) return false;
	if (f.training === 'never' && o.training !== 'never') return false;
	if (f.training === 'opt-out' && o.training !== 'never' && o.training !== 'opt-out') return false;
	if (f.noCn && o.mainlandChina) return false;
	if (f.view === 'free') {
		const needs = o.requires ?? [];
		if (f.kind.length && !f.kind.includes(o.kind ?? '')) return false;
		if (f.needs === 'none' && !needs.includes('none')) return false;
		if (f.needs === 'no-card' && needs.some((n) => n === 'card' || n === 'deposit' || n === 'unknown')) return false;
		if (f.needs === 'no-card-or-unknown' && needs.some((n) => n === 'card' || n === 'deposit')) return false;
		if (f.needs === 'no-id' && needs.some((n) => n === 'phone' || n === 'real-name-id')) return false;
		return true;
	}
	if (f.tools.length && !f.tools.some((t) => o.tools.some((x) => x === t))) return false;
	// Only solo USD tiers with a published price can honestly pass a price cap.
	if (f.max && (o.price === null || o.currency !== 'USD' || o.perSeat || o.price > f.max)) return false;
	return true;
}

/**
 * Test one offer against the search box. Only facts of this offer count, so a search for
 * a model never shows an offer without it.
 * @param {string} q
 * @returns {(p: Provider, o: Offer) => boolean}
 */
function searcher(q) {
	const query = q.trim().toLowerCase();
	const words = query.split(/\s+/).filter(Boolean);
	const tool = Object.entries(TOOLS).find(([, label]) => label.toLowerCase() === query)?.[0];
	return (p, o) => {
		// "claude code" means the tool, not the Claude models plus the word "code".
		if (tool && o.view === 'plans') return o.tools.some((t) => t === tool);
		const text = [
			p.name,
			p.summary,
			o.label,
			o.quota,
			o.catch,
			o.modelId,
			...o.models.map((m) => FAMILIES[m]),
			...o.tools.map((t) => TOOLS[t])
		]
			.join(' ')
			.toLowerCase();
		return words.every((w) => text.includes(w));
	};
}

/**
 * Lower is cheaper: solo before per-seat, USD before CNY, unpublished prices last.
 * @param {Offer} o
 */
const priceRank = (o) => [
	o.status === 'limited' ? 1 : 0,
	o.price === null ? 1 : 0,
	o.perSeat ? 1 : 0,
	o.currency === 'CNY' ? 1 : 0,
	o.price ?? 0
];

const KIND_RANK = ['ongoing', 'trial', 'promo'];
const GATE_RANK = ['none', 'account', 'phone', 'linked-account', 'real-name-id', 'unknown', 'card', 'deposit'];
/**
 * Lower is easier: ongoing before one-time, then the hardest signup gate.
 * @param {Offer} o
 */
const easeRank = (o) => [
	o.status === 'limited' ? 1 : 0,
	KIND_RANK.indexOf(o.kind ?? ''),
	Math.max(...(o.requires ?? ['unknown']).map((r) => GATE_RANK.indexOf(r))),
	o.quota === 'not published' ? 1 : 0
];

/**
 * @param {number[]} a
 * @param {number[]} b
 */
function compareRanks(a, b) {
	for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return a[i] - b[i];
	return 0;
}

/**
 * Filter and sort providers into one row each.
 * @param {Provider[]} providers
 * @param {Filters} f
 * @param {string} today
 * @returns {Row[]}
 */
export function findRows(providers, f, today) {
	const found = searcher(f.q);
	const rank = f.view === 'free' ? easeRank : priceRank;
	/** @type {Row[]} */
	const rows = [];
	for (const provider of providers) {
		const offers = offersOf(provider, today).filter((o) => matches(o, f) && found(provider, o));
		if (!offers.length) continue;
		const [offer] = offers.toSorted((a, b) => compareRanks(rank(a), rank(b)));
		rows.push({ provider, offer, more: offers.length - 1 });
	}
	const byName = (/** @type {Row} */ a, /** @type {Row} */ b) =>
		a.provider.name.localeCompare(b.provider.name);
	switch (f.sort) {
		case 'price':
			return rows.sort((a, b) => compareRanks(rank(a.offer), rank(b.offer)) || byName(a, b));
		case 'name':
			return rows.sort(byName);
		case 'checked':
			return rows.sort((a, b) => b.provider.checked.localeCompare(a.provider.checked) || byName(a, b));
		default:
			// Free offers sort by how little they ask for; the maintainer's order breaks ties.
			return rows.sort(
				(a, b) =>
					(f.view === 'free' ? compareRanks(rank(a.offer), rank(b.offer)) : 0) ||
					a.provider.rank[f.view] - b.provider.rank[f.view]
			);
	}
}

/**
 * How many more providers appear once a silent card rule is accepted, so the strict
 * "no card" filter does not hide them without saying so.
 * @param {Provider[]} providers
 * @param {Filters} f
 * @param {string} today
 */
export const hiddenByUnknownCard = (providers, f, today) =>
	f.view === 'free' && f.needs === 'no-card'
		? findRows(providers, { ...f, needs: 'no-card-or-unknown' }, today).length - findRows(providers, f, today).length
		: 0;

/**
 * Providers whose notes mention the search but whose offers in the open tab do not match.
 * Notes hold exact model versions, so these are worth a look, not a result.
 * @param {Provider[]} providers
 * @param {Filters} f
 * @param {string} today
 */
export function noteMentions(providers, f, today) {
	const words = f.q.toLowerCase().split(/\s+/).filter(Boolean);
	if (!words.length) return [];
	const shown = new Set(findRows(providers, f, today).map((r) => r.provider.id));
	return providers.filter((p) => !shown.has(p.id) && words.every((w) => p.notes.toLowerCase().includes(w)));
}

/**
 * Serialise only what differs from the defaults, so shared links stay short.
 * @param {Filters} f
 */
export function toParams(f) {
	const params = new URLSearchParams();
	for (const key of /** @type {(keyof Filters)[]} */ (Object.keys(DEFAULTS))) {
		const value = f[key];
		if (Array.isArray(value)) {
			if (value.length) params.set(key, value.join(','));
		} else if (value !== DEFAULTS[key]) params.set(key, String(value === true ? 1 : value));
	}
	return params;
}

/**
 * Read filters from a URL, ignoring values this version does not know.
 * @param {Pick<URLSearchParams, 'get'>} params
 * @returns {Filters}
 */
export function fromParams(params) {
	const list = (/** @type {string} */ k, /** @type {Record<string, string> | string[]} */ allowed) =>
		(params.get(k) ?? '')
			.split(',')
			.filter((v) => (Array.isArray(allowed) ? allowed.includes(v) : Object.hasOwn(allowed, v)))
			// Each control picks one value; keeping more would filter by something not shown.
			.slice(0, 1);
	/**
	 * @template {string} T
	 * @param {string} k
	 * @param {readonly T[]} allowed
	 * @param {T} fallback
	 */
	const one = (k, allowed, fallback) => allowed.find((v) => v === params.get(k)) ?? fallback;
	const view = one('view', ['free', 'plans'], DEFAULTS.view);
	const free = view === 'free';
	return {
		view,
		q: params.get('q') ?? '',
		sort: one('sort', Object.keys(SORTS[view]), ''),
		needs: free ? one('needs', ['', 'no-card', 'no-card-or-unknown', 'no-id', 'none'], '') : '',
		kind: free ? list('kind', KIND_RANK) : [],
		access: one('access', ['', 'any', 'tools'], ''),
		models: list('models', FAMILIES),
		api: one('api', ['', 'openai', 'anthropic'], ''),
		tools: free ? [] : list('tools', TOOLS),
		max: free ? 0 : (PRICE_CAPS.find((n) => String(n) === params.get('max')) ?? 0),
		training: one('training', ['', 'never', 'opt-out'], ''),
		noCn: params.get('noCn') === '1'
	};
}

/**
 * Number of active filters beyond view, search and sort.
 * @param {Filters} f
 */
export function activeCount(f) {
	const params = toParams(f);
	return [...params.keys()].filter((k) => !['view', 'q', 'sort'].includes(k)).length;
}
