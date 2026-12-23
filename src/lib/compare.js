import { ACCESS, FAMILIES, FREE_KINDS, REQUIRES, TOOLS, TRAINING } from '#lib/data/labels.js';
import { formatDate, formatPrice, offersOf, quotaText } from '#lib/offers.js';

export const MAX_COMPARE = 4;

/**
 * @typedef {import('#lib/offers.js').Offer} Offer
 * @typedef {import('#lib/data/schema.js').Provider} Provider
 * @typedef {{provider: Provider, offer: Offer}} Column
 * @typedef {{label: string, values: string[], differs: boolean, mono?: boolean}} CompareRow
 */

/**
 * Parse `groq.free,z-ai.glm-coding-plan-lite` into columns. A bare id picks an offer
 * of the same kind (free or paid) as the first column. An offer that no longer exists falls back to the same provider and is
 * reported in `missing`, as is an unknown provider, so the page can say so.
 * @param {string} value
 * @param {Provider[]} providers
 * @param {string} today
 * @returns {{columns: Column[], missing: number}}
 */
export function parseCompare(value, providers, today) {
	/** @type {Column[]} */
	const columns = [];
	let missing = 0;
	for (const token of value.split(',').filter(Boolean)) {
		const [id, key] = token.split('.');
		const provider = providers.find((p) => p.id === id);
		if (!provider) {
			missing++;
			continue;
		}
		if (columns.some((c) => c.provider.id === id) || columns.length === MAX_COMPARE) continue;
		const offers = offersOf(provider, today);
		const exact = offers.find((o) => o.key === key);
		if (key && !exact) missing++;
		const wanted = key === 'free' || key?.startsWith('free-') ? 'free' : 'plans';
		const view = key ? wanted : (columns[0]?.offer.view ?? 'free');
		const live = offers.filter((o) => o.status !== 'ended');
		columns.push({ provider, offer: exact ?? live.find((o) => o.view === view) ?? live[0] ?? offers[0] });
	}
	return { columns, missing };
}

/** @param {{id: string, key: string}[]} picks */
export const compareParam = (picks) => picks.map((p) => `${p.id}.${p.key}`).join(',');

/** @param {string | true | undefined} v */
const endpoint = (v) => (v === true ? 'Yes, URL in its docs' : (v ?? 'Not listed'));

/**
 * Facts side by side. Quotas stay in each provider's own unit on purpose.
 * @param {Column[]} columns
 * @returns {CompareRow[]}
 */
export function compareRows(columns) {
	const offers = columns.map((c) => c.offer);
	/** @type {[string, (o: Offer, c: Column) => string, boolean?][]} */
	const spec = [
		['Price per month', (o) => (o.view === 'free' ? 'Free' : formatPrice(o.price, o.currency) + (o.perSeat ? ' per seat' : ''))],
		['Promo', (o) => o.promo ? `${formatPrice(o.promo.price, o.currency)}: ${o.promo.note}${o.promo.until ? ` (until ${formatDate(o.promo.until)})` : ', no end date given'}` : ''],
		['Status', (o) => ({ open: 'Open', limited: 'Limited availability', ended: 'Ended' })[o.status]],
		['What you get', quotaText],
		['Short-term limits', (o) => o.limits ?? 'None listed'],
		['Type', (o) => (o.kind ? FREE_KINDS[o.kind] + (o.until ? `, until ${formatDate(o.until)}` : '') : 'Paid plan')],
		['Needed to start', (o) => (o.requires ? o.requires.map((r) => REQUIRES[r]).join(', ') : 'Paid subscription')],
		['Where you can use it', (o) => ACCESS[o.access]],
		['Tools it names', (o) => (o.view === 'free' ? 'Not tracked for free offers' : o.tools.map((t) => TOOLS[t]).join(', ') || 'None named')],
		['Model families', (o) => o.models.map((m) => FAMILIES[m]).join(', ')],
		['OpenAI-format URL', (o) => endpoint(o.api.openai), true],
		['Anthropic-format URL', (o) => endpoint(o.api.anthropic), true],
		['Trains on your data', (o) => TRAINING[o.training]],
		['The catch', (o) => o.catch ?? 'Nothing noted'],
		['Perk through our link', (_, c) => c.provider.referral?.perk ?? ''],
		['Last checked', (_, c) => formatDate(c.provider.checked)]
	];
	return spec
		.map(([label, get, mono]) => {
			const values = columns.map((c, i) => get(offers[i], c));
			return { label, values, differs: new Set(values).size > 1, mono };
		})
		.filter((r) => r.values.some(Boolean))
		.filter((r) => r.label !== 'Status' || r.values.some((v) => v !== 'Open'));
}
