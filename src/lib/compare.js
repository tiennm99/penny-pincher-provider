import { ACCESS, FAMILIES, FREE_KINDS, REQUIRES, TOOLS, TRAINING } from '#lib/data/schema.js';
import { formatDate, formatPrice, offersOf, quotaText } from '#lib/offers.js';

export const MAX_COMPARE = 4;

/**
 * @typedef {import('#lib/offers.js').Offer} Offer
 * @typedef {import('#lib/data/schema.js').Provider} Provider
 * @typedef {{provider: Provider, offer: Offer}} Column
 * @typedef {{label: string, values: string[], differs: boolean, mono?: boolean}} CompareRow
 */

/**
 * Parse `groq.f0,nanogpt.p0-0` into columns. Unknown providers are skipped; an unknown
 * or missing offer falls back to the provider's first offer that has not ended.
 * @param {string} value
 * @param {Provider[]} providers
 * @param {string} today
 * @returns {Column[]}
 */
export function parseCompare(value, providers, today) {
	/** @type {Column[]} */
	const columns = [];
	for (const token of value.split(',')) {
		const [id, key] = token.split('.');
		const provider = providers.find((p) => p.id === id);
		if (!provider || columns.some((c) => c.provider.id === id) || columns.length === MAX_COMPARE) continue;
		const offers = offersOf(provider, today);
		const offer =
			offers.find((o) => o.key === key) ?? offers.find((o) => o.status !== 'ended') ?? offers[0];
		columns.push({ provider, offer });
	}
	return columns;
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
