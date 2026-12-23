export const SITE = {
	name: 'Penny-Pincher Provider',
	/** Canonical home. The Cloudflare copy points here too, so search engines see one site. */
	url: 'https://tiennm99.github.io/penny-pincher-provider',
	repo: 'https://github.com/tiennm99/penny-pincher-provider',
	description:
		'Find and compare free LLM APIs and cheap AI coding plans. Filter by card, price, model and tool, with every fact dated and sourced.'
};

/**
 * Prefilled GitHub issue for a wrong or outdated fact.
 * @param {{id: string, name: string, checked: string}} provider
 */
export function reportUrl({ id, name, checked }) {
	const params = new URLSearchParams({
		title: `${name}: wrong or outdated fact`,
		body: `Provider file: data/providers/${id}.md (checked ${checked})\n\nWhat is wrong:\n\nOfficial page that shows it:\n`
	});
	return `${SITE.repo}/issues/new?${params}`;
}
