import { allChanges } from '#lib/changes.js';
import { loadProviders } from '#lib/data/load.js';
import { SITE } from '#lib/site.js';
import { xml } from '#lib/xml.js';

export const prerender = true;
export const trailingSlash = 'never';

/** @type {import('./$types').RequestHandler} */
export const GET = () => {
	const items = allChanges(loadProviders())
		.slice(0, 50)
		.map((c) => {
			const link = `${SITE.url}/provider/${c.id}/`;
			return `<item><title>${xml(`${c.name}: ${c.note}`)}</title><link>${link}</link><guid isPermaLink="false">${xml(`${c.id}:${c.date}:${c.note}`)}</guid><pubDate>${new Date(c.date).toUTCString()}</pubDate></item>`;
		});
	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${xml(SITE.name)}: what changed</title><link>${SITE.url}/changes/</link><description>${xml(SITE.description)}</description>${items.join('')}</channel></rss>`,
		{ headers: { 'content-type': 'application/xml' } }
	);
};
