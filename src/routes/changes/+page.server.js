import { allChanges, deadlines } from '#lib/changes.js';
import { loadProviders } from '#lib/data/load.js';
import { todayUtc } from '#lib/offers.js';

/** @type {import('./$types').PageServerLoad} */
export const load = () => {
	const providers = loadProviders();
	return { changes: allChanges(providers), deadlines: deadlines(providers), builtOn: todayUtc() };
};
