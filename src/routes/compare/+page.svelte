<script>
	import { tick } from 'svelte';
	import { finderHref, providerHref } from '#lib/links.js';
	import { MAX_COMPARE, compareParam, compareRows, parseCompare } from '#lib/compare.js';
	import { formatPrice, offersOf, todayUtc, visitRel, visitUrl } from '#lib/offers.js';
	import { syncQuery } from '#lib/url-state.svelte.js';
	import Copy from '#lib/components/Copy.svelte';
	import Seo from '#lib/components/Seo.svelte';

	let { data } = $props();
	/** @type {{id: string, key: string}[]} */
	let picks = $state([]);
	let onlyDiffs = $state(false);
	let clientToday = $state('');
	const today = $derived(clientToday || data.builtOn);
	let missing = $state(0);
	let changed = $state(false);
	const columns = $derived(parseCompare(compareParam(picks), data.providers, today).columns);
	const rows = $derived(compareRows(columns).filter((r) => !onlyDiffs || columns.length < 2 || r.differs));
	const free = $derived(data.providers.filter((p) => !picks.some((x) => x.id === p.id)).toSorted((a, b) => a.name.localeCompare(b.name)));

	const query = $derived(picks.length ? `c=${compareParam(picks)}` : '');
	syncQuery(
		(params) => {
			clientToday = todayUtc();
			const parsed = parseCompare(params.get('c') ?? '', data.providers, clientToday);
			missing = parsed.missing;
			picks = parsed.columns.map((c) => ({ id: c.provider.id, key: c.offer.key }));
		},
		() => query
	);

	/** @param {string} id */
	async function add(id) {
		const token = picks.length ? `${compareParam(picks)},${id}` : id;
		const column = parseCompare(token, data.providers, today).columns.at(-1);
		if (!column || column.provider.id !== id) return;
		picks = [...picks, { id, key: column.offer.key }];
		changed = true;
		await tick();
		// The "add" list disappears once the table is full.
		if (picks.length === MAX_COMPARE) document.getElementById(`offer-${id}`)?.focus();
	}

	/** @param {string} id */
	async function remove(id) {
		const at = picks.findIndex((p) => p.id === id);
		picks = picks.filter((p) => p.id !== id);
		changed = true;
		await tick();
		const next = picks[Math.min(at, picks.length - 1)];
		document.getElementById(next ? `remove-${next.id}` : 'add-provider')?.focus();
	}
	const selectClass = 'min-h-11 w-full rounded-lg border border-line-strong bg-surface px-3 text-base text-ink hover:border-ink-2 md:text-[0.9375rem]';
</script>

<Seo path="/compare/" title="Compare LLM providers side by side" description="Put up to four free LLM APIs or cheap coding plans side by side: price, quota, limits, signup needs, models and data policy." />

<div class="wrap pt-8 md:pt-12">
	<h1 class="text-3xl font-semibold tracking-tight md:text-4xl">Compare side by side</h1>
	<p class="mt-2 max-w-2xl text-lg text-ink-2">Pick 2 to {MAX_COMPARE} providers, then choose the exact plan or free offer for each.</p>

	<div class="mt-6 flex flex-wrap items-end gap-3">
		{#if picks.length < MAX_COMPARE}
			<label class="block w-full text-sm text-ink-2 sm:w-72"
				>Add a provider
				<select
					id="add-provider"
					class={selectClass}
					value=""
					onchange={(e) => {
						add(e.currentTarget.value);
						e.currentTarget.value = '';
					}}
				>
					<option value="" disabled>Choose…</option>
					{#each free as p (p.id)}<option value={p.id}>{p.name}</option>{/each}
				</select>
			</label>
		{/if}
		{#if columns.length > 1}
			<label class="flex min-h-11 items-center gap-2 text-[0.9375rem]">
				<input type="checkbox" class="size-5 accent-copper" bind:checked={onlyDiffs} /> Show only differences
			</label>
			<Copy text={() => `${location.origin}${location.pathname}?${query}`} label="Copy link" />
		{/if}
	</div>

	{#if missing}
		<p class="mt-4 rounded-lg bg-warn-soft px-3 py-2 text-warn">
			{missing === 1 ? 'One shared offer is' : `${missing} shared offers are`} no longer listed under that name. Check the offers picked below.
		</p>
	{/if}
	<p class="sr-only" role="status">
		{changed ? `Comparing ${columns.map((c) => c.provider.name).join(', ') || 'nothing'}, ${rows.length} rows shown` : ''}
	</p>

	{#if columns.length}
		<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
		<div class="relative mt-6 overflow-x-auto" role="region" aria-label="Comparison" tabindex="0">
			<table class="w-full table-fixed border-collapse text-[0.9375rem]" style:min-width="{columns.length * 10.5}rem">
				<caption class="sr-only">Facts for {columns.map((c) => c.provider.name).join(', ')}</caption>
				<colgroup>
					<col class="hidden w-44 md:table-column" />
					{#each columns as c (c.provider.id)}<col />{/each}
				</colgroup>
				<thead>
					<tr class="align-bottom">
						<td class="hidden md:table-cell"></td>
						{#each columns as c (c.provider.id)}
							<th scope="col" class="px-2 pt-2 text-start text-lg leading-tight font-semibold">
								<a class="underline-offset-4 hover:underline" href={providerHref(c.provider.id)}>{c.provider.name}</a>
							</th>
						{/each}
					</tr>
					<tr class="border-b border-line-strong align-top">
						<td class="hidden md:table-cell"></td>
						{#each columns as c, i (c.provider.id)}
							<td class="p-2">
								<label class="block"
									><span class="sr-only">Offer from {c.provider.name}</span>
									<select id="offer-{c.provider.id}" class={selectClass} value={c.offer.key} onchange={(e) => (picks[i].key = e.currentTarget.value)}>
										{#each offersOf(c.provider, today) as o (o.key)}
											<option value={o.key}>{o.view === 'free' ? `Free: ${o.label === 'Free offer' ? 'offer' : o.label}` : `${o.label}, ${formatPrice(o.price, o.currency)}`}{o.status === 'ended' ? ' (ended)' : ''}</option>
										{/each}
									</select>
								</label>
								<a class="btn btn-primary mt-2 w-full" href={visitUrl(c.provider, c.offer)} rel={visitRel(c.provider)} target="_blank">Try it<span class="sr-only">: {c.provider.name} (opens in a new tab)</span></a>
								<button id="remove-{c.provider.id}" type="button" class="mt-1 min-h-11 w-full text-sm text-ink-2 underline underline-offset-2 hover:text-ink" onclick={() => remove(c.provider.id)}>
									Remove<span class="sr-only"> {c.provider.name}</span>
								</button>
							</td>
						{/each}
					</tr>
				</thead>
				{#each rows as r (r.label)}
					<tbody class="border-b border-line">
						<tr class="md:hidden"><th scope="rowgroup" colspan={columns.length} class="px-2 pt-3 text-start text-sm font-medium text-ink-2">{r.label}</th></tr>
						<tr class="align-top">
							<th scope="row" class="hidden py-3 pe-3 text-start font-medium text-ink-2 md:table-cell">
								{r.label}
							</th>
							{#each r.values as value, i (i)}
								<td class="px-2 pt-1 pb-3 wrap-anywhere md:pt-3 {r.mono && value.startsWith('https') ? 'font-mono text-sm' : ''} {r.differs || columns.length < 2 ? '' : 'text-ink-2'}">{value || 'None'}</td>
							{/each}
						</tr>
					</tbody>
				{/each}
			</table>
		</div>
		{#if columns.length === 1}
			<p class="mt-4 text-ink-2">Add one more provider to see them side by side.</p>
		{:else if !rows.length}
			<p class="mt-4 text-ink-2">These offers do not differ on any tracked fact.</p>
		{/if}
		<p class="mt-4 max-w-3xl text-sm text-ink-2">
			Quotas use different units and cannot be ranked against each other. One agent prompt can cause ten or more requests. Rows that are the same for everyone are greyed.
		</p>
	{:else}
		<div class="mt-8 max-w-2xl rounded-lg border border-line bg-surface p-6">
			<p class="font-medium">Nothing picked yet.</p>
			<p class="mt-1 text-ink-2">Choose a provider above, or tick the boxes in the full list.</p>
			<a class="btn mt-4" href={finderHref()}>Browse all providers</a>
		</div>
	{/if}
</div>
