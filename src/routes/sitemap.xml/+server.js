import { loadProviders } from '#lib/data/load.js';
import { SITE } from '#lib/site.js';

export const prerender = true;
export const trailingSlash = 'never';

/** @type {import('./$types').RequestHandler} */
export const GET = () => {
	const urls = [
		...['/', '/compare/', '/changes/'].map((path) => `<url><loc>${SITE.url}${path}</loc></url>`),
		...loadProviders().map(
			(p) => `<url><loc>${SITE.url}/provider/${p.id}/</loc><lastmod>${p.checked}</lastmod></url>`
		)
	];
	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join('')}</urlset>`,
		{ headers: { 'content-type': 'application/xml' } }
	);
};
