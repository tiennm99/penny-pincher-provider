/**
 * @typedef {import('#lib/data/schema.js').Provider} Provider
 * @typedef {import('#lib/data/schema.js').Plan} Plan
 * @typedef {import('#lib/data/schema.js').Tier} Tier
 * @typedef {import('#lib/data/schema.js').FreeOffer} FreeOffer
 */

/**
 * One thing a visitor can pick: a free offer, or a single tier of a plan. Filters and
 * compare work on offers, so facts from two offers of one provider never mix.
 * @typedef {object} Offer
 * @property {string} key stable within a data revision: `f0`, or `p0-1` for plan 0 tier 1
 * @property {'free' | 'plans'} view
 * @property {string} label
 * @property {string} url page about this offer, without a referral code
 * @property {'open' | 'limited' | 'ended'} status
 * @property {string} quota
 * @property {string} [limits]
 * @property {keyof typeof import('#lib/data/schema.js').ACCESS} access
 * @property {FreeOffer['models']} models
 * @property {Plan['tools']} tools
 * @property {{openai?: string | true, anthropic?: string | true}} api
 * @property {FreeOffer['training']} training
 * @property {string} [catch]
 * @property {boolean} mainlandChina
 * @property {number | null} price regular monthly price; 0 for free offers, null when unpublished
 * @property {'USD' | 'CNY'} currency
 * @property {boolean} perSeat
 * @property {Tier['promo']} [promo]
 * @property {FreeOffer['kind']} [kind]
 * @property {FreeOffer['requires']} [requires]
 * @property {string} [until]
 * @property {boolean} [unofficial]
 * @property {string} [modelId]
 */

/**
 * Whether a date-limited thing is still usable on `today` (both YYYY-MM-DD).
 * @param {string | null | undefined} until
 * @param {string} today
 */
export const notOver = (until, today) => !until || until >= today;

/**
 * Flatten a provider into its offers, free ones first.
 * @param {Provider} provider
 * @param {string} today
 * @returns {Offer[]}
 */
export function offersOf(provider, today) {
	/** @type {Offer[]} */
	const free = provider.free.map((f, i) => ({
		key: `f${i}`,
		view: 'free',
		label: f.name ?? 'Free offer',
		url: f.url ?? provider.url,
		status: notOver(f.until, today) ? f.status : 'ended',
		quota: f.quota,
		access: f.access,
		models: f.models,
		tools: [],
		api: f.api ?? provider.api ?? {},
		training: f.training,
		catch: f.catch,
		mainlandChina: f.mainlandChina,
		price: 0,
		currency: 'USD',
		perSeat: false,
		kind: f.kind,
		requires: f.requires,
		until: f.until,
		unofficial: f.unofficial,
		modelId: f.modelId
	}));
	const paid = provider.plans.flatMap((plan, i) =>
		plan.tiers.map((tier, j) => {
			const access = tier.access ?? plan.access;
			return /** @type {Offer} */ ({
				key: `p${i}-${j}`,
				view: 'plans',
				label: plan.name === provider.name ? tier.name : `${plan.name}: ${tier.name}`,
				url: plan.url ?? provider.url,
				status: plan.status,
				quota: tier.quota,
				limits: tier.limits,
				access,
				models: plan.models,
				// A tier that only works in the provider's own app cannot be used in named tools.
				tools: access === 'own-app' ? [] : plan.tools,
				api: access === 'own-app' ? {} : (plan.api ?? provider.api ?? {}),
				training: plan.training,
				catch: plan.catch,
				mainlandChina: plan.mainlandChina,
				price: tier.price,
				currency: tier.currency,
				perSeat: tier.perSeat,
				promo: tier.promo && notOver(tier.promo.until, today) ? tier.promo : undefined
			});
		})
	);
	return [...free, ...paid];
}

/**
 * Price as shown to visitors, in the provider's own currency.
 * @param {number | null} price
 * @param {'USD' | 'CNY'} currency
 */
export function formatPrice(price, currency) {
	if (price === null) return 'Price not published';
	return `${currency === 'CNY' ? '¥' : '$'}${price.toLocaleString('en-US')}`;
}

/**
 * Link for names and buttons: the referral link when one exists.
 * @param {Provider} provider
 * @param {Offer} [offer] used only when there is no referral link
 */
export const visitUrl = (provider, offer) => provider.referral?.url ?? offer?.url ?? provider.url;

/**
 * `sponsored` tells search engines the link is an affiliate link.
 * @param {Provider} provider
 */
export const visitRel = (provider) => (provider.referral ? 'sponsored noopener' : 'noopener');

/**
 * Quota text for display. Data files write a missing number as "not published".
 * @param {Offer} offer
 */
export const quotaText = (offer) =>
	(offer.quota === 'not published' ? 'Amount not published' : offer.quota) +
	(offer.unofficial ? ' (reported, not official)' : '');

const DAY = 86_400_000;

/**
 * How far a "checked" date can be trusted.
 * @param {string} checked
 * @param {string} today
 * @returns {{days: number, note: string}}
 */
export function freshness(checked, today) {
	const days = Math.max(0, Math.round((Date.parse(today) - Date.parse(checked)) / DAY));
	if (days > 90) return { days, note: 'Not re-checked recently' };
	if (days > 45) return { days, note: 'May be out of date' };
	return { days, note: '' };
}

/** @param {string} iso YYYY-MM-DD */
export const formatDate = (iso) =>
	new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', {
		month: 'short',
		day: 'numeric',
		year: 'numeric',
		timeZone: 'UTC'
	});

/** Current date as YYYY-MM-DD in UTC. */
export const todayUtc = () => new Date().toISOString().slice(0, 10);
