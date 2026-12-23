/**
 * A copy-paste first request, built only when the data names a free model, an OpenAI
 * base URL, and an offer usable from your own code. A placeholder such as <ACCOUNT_ID>
 * in the URL becomes a shell variable.
 * @param {import('./offers.js').Offer[]} offers
 * @returns {{curl: string, variables: string[]} | null}
 */
export function firstRequest(offers) {
	const offer = offers.find(
		(o) => o.view === 'free' && o.status === 'open' && o.access === 'any' && o.modelId && typeof o.api.openai === 'string'
	);
	if (!offer || typeof offer.api.openai !== 'string') return null;
	const needsKey = !offer.requires?.includes('none');
	const url = offer.api.openai.replace(/\/$/, '').replace(/<([A-Z_]+)>/g, '$$$1');
	const variables = [...url.matchAll(/\$([A-Z_]+)/g)].map((m) => m[1]);
	if (needsKey) variables.push('API_KEY');
	const body = JSON.stringify({ model: offer.modelId, messages: [{ role: 'user', content: 'Say hello' }] });
	const lines = [
		`curl "${url}/chat/completions"`,
		'  -H "Content-Type: application/json"',
		...(needsKey ? ['  -H "Authorization: Bearer $API_KEY"'] : []),
		`  -d '${body.replaceAll("'", "'\\''")}'`
	];
	return { curl: lines.join(' \\\n'), variables };
}
