import { error } from '@sveltejs/kit';
import { loadProviders } from '#lib/data/load.js';
import { renderNotes } from '#lib/markdown.js';
import { todayUtc } from '#lib/offers.js';

/** @type {import('./$types').EntryGenerator} */
export const entries = () => loadProviders().map(({ id }) => ({ id }));

/** @type {import('./$types').PageServerLoad} */
export const load = ({ params }) => {
	const provider = loadProviders().find((p) => p.id === params.id);
	if (!provider) error(404, 'Unknown provider');
	return { provider, notesHtml: renderNotes(provider.notes), builtOn: todayUtc() };
};
