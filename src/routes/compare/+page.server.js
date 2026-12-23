import { loadProviders } from '#lib/data/load.js';
import { todayUtc } from '#lib/offers.js';

/** @type {import('./$types').PageServerLoad} */
export const load = () => ({
	// Notes are not shown here; leaving them out keeps the page light.
	providers: loadProviders().map((p) => ({ ...p, notes: '' })),
	builtOn: todayUtc()
});
