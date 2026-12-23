import { describe, expect, it } from 'vitest';
import { parseProvider } from './data/load.js';
import { compareParam, compareRows, parseCompare } from './compare.js';
import { DEFAULTS, QUICK_PICKS, findRows, fromParams, hiddenByUnknownCard, toParams } from './finder.js';
import { freshness, offersOf, visitRel, visitUrl } from './offers.js';

const TODAY = '2026-12-23';
const make = (/** @type {string} */ id, /** @type {string} */ body) =>
	parseProvider(id, `---\nname: ${id}\nurl: https://${id}.example\nsummary: s\nsources: [https://${id}.example]\nchecked: 2026-12-01\n${body}\n---\nNotes about ${id}.`);

const freeOffer = (/** @type {string} */ extra) =>
	`  - { kind: ongoing, quota: q, access: any, models: [glm], ${extra} }`;
const plan = (/** @type {string} */ tiers, extra = '') =>
	`plans:\n  - { name: Plan, access: any, tools: [claude-code], models: [glm], ${extra} tiers: [${tiers}] }`;

const keyless = make('keyless', `free:\n${freeOffer('requires: [none]')}`);
const silent = make('silent', `free:\n${freeOffer('requires: [account, unknown]')}`);
const mixed = make(
	'mixed',
	`free:\n  - { name: Trial, kind: trial, quota: q, access: any, models: [glm], requires: [account] }\n  - { name: Daily, kind: ongoing, quota: q, access: any, models: [kimi], requires: [account, card] }`
);
const paid = make(
	'paid',
	plan('{ name: Go, price: 1, currency: USD, quota: q, access: own-app }, { name: Pro, price: 10, currency: USD, quota: q }')
);
const yuan = make('yuan', plan('{ name: A, price: 9, currency: CNY, quota: q }'));
const secret = make('secret', plan('{ name: A, price: null, currency: USD, quota: not published }'));
const seat = make('seat', plan('{ name: A, price: 5, currency: USD, perSeat: true, quota: q }'));
const all = [keyless, silent, mixed, paid, yuan, secret, seat];

const ids = (/** @type {Partial<import('./finder.js').Filters>} */ f) =>
	findRows(all, { ...DEFAULTS, ...f }, TODAY).map((r) => r.provider.id);

describe('findRows', () => {
	it('opens plans in maintainer order and free offers easiest first', () => {
		const ranked = all.map((p, i) => ({ ...p, rank: { free: -i, plans: -i } }));
		const order = (/** @type {'free' | 'plans'} */ view) =>
			findRows(ranked, { ...DEFAULTS, view }, TODAY).map((r) => r.provider.id);
		expect(order('free')).toEqual(['keyless', 'silent', 'mixed']);
		expect(order('plans')).toEqual(['seat', 'secret', 'yuan', 'paid']);
	});

	it('uses the maintainer order between equally easy free offers', () => {
		const twins = ['one', 'two'].map((id, i) => ({
			...make(id, `free:\n${freeOffer('requires: [account]')}`),
			rank: { free: -i, plans: 0 }
		}));
		expect(findRows(twins, DEFAULTS, TODAY).map((r) => r.provider.id)).toEqual(['two', 'one']);
	});

	it('shows only providers with an offer in the open view', () => {
		expect(ids({})).toEqual(['keyless', 'silent', 'mixed']);
		expect(ids({ view: 'plans' })).toEqual(['paid', 'yuan', 'secret', 'seat']);
	});

	it('requires one offer to satisfy every filter together', () => {
		// "mixed" has a no-card trial and a card-gated ongoing offer, but no ongoing no-card one.
		expect(ids({ needs: 'no-card' })).toEqual(['keyless', 'mixed']);
		expect(ids({ needs: 'no-card', kind: ['ongoing'] })).toEqual(['keyless']);
		expect(ids({ needs: 'no-card', models: ['kimi'] })).toEqual([]);
	});

	it('does not treat a silent page as "no card", and reports it instead', () => {
		const f = { ...DEFAULTS, needs: /** @type {const} */ ('no-card') };
		expect(hiddenByUnknownCard(all, f, TODAY).map((p) => p.id)).toEqual(['silent']);
	});

	it('does not offer an own-app tier for outside coding tools', () => {
		const [row] = findRows([paid], { ...DEFAULTS, view: 'plans', tools: ['claude-code'] }, TODAY);
		expect(row.offer.label).toBe('Plan: Pro');
	});

	it('caps price on published solo USD tiers only', () => {
		expect(ids({ view: 'plans', max: 10 })).toEqual(['paid']);
	});

	it('sorts by price with per-seat, yuan and unpublished prices after solo USD', () => {
		expect(ids({ view: 'plans', sort: 'price' })).toEqual(['paid', 'yuan', 'seat', 'secret']);
	});

	it('drops offers after their last day', () => {
		const ending = make('ending', `free:\n${freeOffer("requires: [account], until: '2026-12-31'")}`);
		expect(findRows([ending], DEFAULTS, '2026-12-31')).toHaveLength(1);
		expect(findRows([ending], DEFAULTS, '2027-01-01')).toHaveLength(0);
	});

	it('searches notes and family labels', () => {
		expect(ids({ q: 'about keyless' })).toEqual(['keyless']);
		expect(ids({ q: 'kimi' })).toEqual(['mixed']);
	});

	it('never lets a referral link change the order', () => {
		const withRef = all.map((p) => (p.id === 'silent' ? { ...p, referral: { url: 'https://r.example' } } : p));
		for (const sort of ['', 'name', 'checked']) {
			const order = (/** @type {typeof all} */ list) =>
				findRows(list, { ...DEFAULTS, sort }, TODAY).map((r) => r.provider.id);
			expect(order(withRef)).toEqual(order(all));
		}
	});
});

describe('URL state', () => {
	it('round-trips every quick pick', () => {
		for (const pick of QUICK_PICKS) {
			const f = { ...DEFAULTS, ...pick.filters };
			expect(fromParams(toParams(f))).toEqual(f);
		}
	});

	it('keeps default links clean and ignores bad values', () => {
		expect(toParams(DEFAULTS).toString()).toBe('');
		expect(fromParams(new URLSearchParams('view=x&needs=zzz&max=abc&models=nope,glm&sort=price'))).toEqual({
			...DEFAULTS,
			models: ['glm']
		});
	});
});

describe('compare', () => {
	it('round-trips picks, skips unknown and repeated ids, and caps the count', () => {
		const param = compareParam([{ id: 'paid', key: 'p0-1' }, { id: 'keyless', key: 'f0' }]);
		const cols = parseCompare(`${param},nope.f0,paid.p0-0`, all, TODAY);
		expect(cols.map((c) => `${c.provider.id}.${c.offer.key}`)).toEqual(['paid.p0-1', 'keyless.f0']);
		expect(parseCompare('keyless,silent,mixed,paid,yuan', all, TODAY)).toHaveLength(4);
	});

	it('marks differing rows and hides rows nobody fills', () => {
		const rows = compareRows(parseCompare('keyless,silent', all, TODAY));
		expect(rows.find((r) => r.label === 'Needed to start')?.differs).toBe(true);
		expect(rows.find((r) => r.label === 'Price per month')?.differs).toBe(false);
		expect(rows.some((r) => r.label === 'Promo')).toBe(false);
	});
});

describe('offers', () => {
	it('hides a promo price once it is over', () => {
		const p = make('promo', plan("{ name: A, price: 6, currency: USD, quota: q, promo: { price: 3, until: '2026-12-31', note: New users } }"));
		expect(offersOf(p, '2026-12-31')[0].promo?.price).toBe(3);
		expect(offersOf(p, '2027-01-01')[0].promo).toBeUndefined();
	});

	it('links through the referral when there is one', () => {
		const p = { ...keyless, referral: { url: 'https://r.example/?ref=1' } };
		expect([visitUrl(p), visitRel(p)]).toEqual(['https://r.example/?ref=1', 'sponsored noopener']);
		expect([visitUrl(keyless), visitRel(keyless)]).toEqual(['https://keyless.example', 'noopener']);
	});

	it('flags old checks', () => {
		expect(freshness('2026-11-20', TODAY).note).toBe('');
		expect(freshness('2026-11-01', TODAY).note).toBe('May be out of date');
		expect(freshness('2026-09-01', TODAY).note).toBe('Not re-checked recently');
	});
});
