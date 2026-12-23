/**
 * Every recorded change, newest first.
 * @param {import('#lib/data/schema.js').Provider[]} providers
 */
export const allChanges = (providers) =>
	providers
		.flatMap((p) => p.changes.map((c) => ({ ...c, id: p.id, name: p.name })))
		.sort((a, b) => b.date.localeCompare(a.date) || a.name.localeCompare(b.name));

/**
 * Free offers and promo prices with a last day still ahead, soonest first.
 * @param {import('#lib/data/schema.js').Provider[]} providers
 */
export const deadlines = (providers) =>
	providers
		.flatMap((p) => [
			...p.free
				.filter((f) => f.until && f.status !== 'ended')
				.map((f) => ({ id: p.id, name: p.name, what: f.name ?? 'Free offer', until: String(f.until) })),
			...p.plans.flatMap((plan) =>
				plan.tiers
					.filter((t) => t.promo?.until)
					.map((t) => ({ id: p.id, name: p.name, what: `${t.name} at ${t.currency === 'CNY' ? '¥' : '$'}${t.promo?.price}`, until: String(t.promo?.until) }))
			)
		])
		.sort((a, b) => a.until.localeCompare(b.until) || a.name.localeCompare(b.name));
