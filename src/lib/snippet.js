/**
 * A copy-paste first request, built only when the data names a free model, an OpenAI
 * base URL without placeholders, and an offer usable from your own code.
 * @param {import('./offers.js').Offer[]} offers
 * @returns {{curl: string, needsKey: boolean} | null}
 */
export function firstRequest(offers) {
	const offer = offers.find(
		(o) => o.view === 'free' && o.status === 'open' && o.access === 'any' && o.modelId && typeof o.api.openai === 'string'
	);
	if (!offer || typeof offer.api.openai !== 'string') return null;
	const needsKey = !offer.requires?.includes('none');
	const body = JSON.stringify({ model: offer.modelId, messages: [{ role: 'user', content: 'Say hello' }] });
	const lines = [
		`curl "${offer.api.openai.replace(/\/$/, '')}/chat/completions"`,
		'  -H "Content-Type: application/json"',
		...(needsKey ? ['  -H "Authorization: Bearer $API_KEY"'] : []),
		`  -d '${body.replaceAll("'", "'\\''")}'`
	];
	return { curl: lines.join(' \\\n'), needsKey };
}
