// Validate every provider file, or with --stale list what needs a re-check.
import { offersOf } from '../src/lib/offers.js';
import { loadOrder, loadProviders, loadTools } from '../src/lib/data/load.js';

const DAY = 86_400_000;
const today = new Date().toISOString().slice(0, 10);
const daysFromNow = (/** @type {string} */ date) =>
	Math.round((Date.parse(date) - Date.parse(today)) / DAY);

try {
	const providers = loadProviders();
	loadTools();
	const problems = [];
	for (const p of providers) {
		// Checks may be dated one day ahead of UTC by maintainers east of it.
		if (daysFromNow(p.checked) > 1) problems.push(`${p.id}: checked date is in the future`);
		const keys = offersOf(p, today).map((o) => o.key);
		const repeated = keys.find((k, i) => keys.indexOf(k) !== i);
		if (repeated) problems.push(`${p.id}: two offers share the name "${repeated}"; compare links need them to differ`);
	}
	for (const [list, ids] of Object.entries(loadOrder())) {
		for (const id of ids)
			if (!providers.some((p) => p.id === id)) problems.push(`data/order.json: ${list} names "${id}", which has no file`);
		if (new Set(ids).size !== ids.length) problems.push(`data/order.json: ${list} has a duplicate id`);
	}
	if (problems.length) throw new Error(problems.join('\n'));
	console.log(`${providers.length} provider files are valid.`);

	if (process.argv.includes('--stale')) {
		const ending = providers.flatMap((p) => [
			...p.free.filter((f) => f.until).map((f) => ({ id: p.id, what: f.name ?? 'free offer', until: f.until })),
			...p.plans.flatMap((plan) =>
				plan.tiers
					.filter((t) => t.promo?.until)
					.map((t) => ({ id: p.id, what: `${plan.name} ${t.name} promo`, until: t.promo?.until }))
			)
		]);
		console.log('\nEnding within 14 days, or already over:');
		for (const e of ending) {
			const left = daysFromNow(String(e.until));
			if (left <= 14) console.log(`  ${e.until}  ${e.id}: ${e.what}${left < 0 ? ' (EXPIRED)' : ''}`);
		}
		console.log('\nOldest checks first:');
		for (const p of [...providers].sort((a, b) => a.checked.localeCompare(b.checked)))
			console.log(`  ${p.checked}  ${String(-daysFromNow(p.checked)).padStart(3)}d  ${p.id}  ${p.sources[0]}`);
	}
} catch (error) {
	console.error(error instanceof Error ? error.message : error);
	process.exitCode = 1;
}
