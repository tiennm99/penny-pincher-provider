// Report official and source links that look dead. Report only: many sites block bots,
// so a 403 or a timeout is not proof. Referral links are skipped on purpose, so this
// never adds fake clicks to them.
import { loadProviders } from '../src/lib/data/load.js';

const links = new Map();
for (const p of loadProviders())
	for (const url of new Set([p.url, ...p.sources, ...p.plans.map((x) => x.url), ...p.free.map((x) => x.url)]))
		if (url) links.set(url, [...(links.get(url) ?? []), p.id]);

const queue = [...links];
let dead = 0;
async function worker() {
	for (let item = queue.shift(); item; item = queue.shift()) {
		const [url, ids] = item;
		try {
			const res = await fetch(url, {
				signal: AbortSignal.timeout(15_000),
				headers: { 'user-agent': 'Mozilla/5.0 (compatible; link-check)' }
			});
			await res.body?.cancel();
			if (res.ok) continue;
			if (res.status === 404 || res.status === 410) dead++;
			console.log(`${res.status}  ${url}  (${ids.join(', ')})`);
		} catch (error) {
			console.log(`ERR  ${url}  (${ids.join(', ')})  ${error instanceof Error ? error.name : error}`);
		}
	}
}
await Promise.all(Array.from({ length: 12 }, worker));
console.log(`${links.size} links checked, ${dead} dead (404 or 410).`);
if (dead) process.exitCode = 1;
