import { loadProviders, loadTools } from '#lib/data/load.js';
import { todayUtc } from '#lib/offers.js';

/** @type {import('./$types').PageServerLoad} */
export const load = () => ({ providers: loadProviders(), tools: loadTools(), builtOn: todayUtc() });
