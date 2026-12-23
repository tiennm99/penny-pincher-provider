<script>
	import { resolve } from '$app/paths';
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
	const columns = $derived(parseCompare(compareParam(picks), data.providers, today));
	const rows = $derived(compareRows(columns).filter((r) => !onlyDiffs || r.differs));
	const free = $derived(data.providers.filter((p) => !picks.some((x) => x.id === p.id)).toSorted((a, b) => a.name.localeCompare(b.name)));

	const query = $derived(picks.length ? `c=${compareParam(picks)}` : '');
	syncQuery(
		(params) => {
			clientToday = todayUtc();
			picks = parseCompare(params.get('c') ?? '', data.providers, clientToday).map((c) => ({
				id: c.provider.id,
				key: c.offer.key
			}));
		},
		() => query
	);

	/** @param {string} id */
	function add(id) {
		const [column] = parseCompare(id, data.providers, today);
		if (column) picks = [...picks, { id, key: column.offer.key }];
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

	{#if columns.length}
		<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
		<div class="mt-6 overflow-x-auto" role="region" aria-label="Comparison" tabindex="0">
			<table class="w-full table-fixed border-collapse text-[0.9375rem]" style:min-width="{columns.length * 10.5}rem">
				<caption class="sr-only">Facts for {columns.map((c) => c.provider.name).join(', ')}</caption>
				<colgroup>
					<col class="hidden w-44 md:table-column" />
					{#each columns as c (c.provider.id)}<col />{/each}
				</colgroup>
				<thead>
					<tr class="border-b border-line-strong align-top">
						<td class="hidden md:table-cell"></td>
						{#each columns as c, i (c.provider.id)}
							<th scope="col" class="p-2 text-start font-normal">
								<div class="flex items-start justify-between gap-1">
									<a class="pt-2 text-lg leading-tight font-semibold underline-offset-4 hover:underline" href={resolve('/provider/[id]', { id: c.provider.id })}>{c.provider.name}</a>
									<button type="button" class="grid size-11 shrink-0 place-items-center rounded-lg text-xl text-ink-2 hover:bg-sunken hover:text-ink" onclick={() => (picks = picks.filter((x) => x.id !== c.provider.id))}>
										<span aria-hidden="true">×</span><span class="sr-only">Remove {c.provider.name}</span>
									</button>
								</div>
								<label class="mt-1 block text-sm text-ink-2"
									><span class="sr-only">Offer from {c.provider.name}</span>
									<select class={selectClass} value={c.offer.key} onchange={(e) => (picks[i].key = e.currentTarget.value)}>
										{#each offersOf(c.provider, today) as o (o.key)}
											<option value={o.key}>{o.view === 'free' ? `Free: ${o.label === 'Free offer' ? 'offer' : o.label}` : `${o.label}, ${formatPrice(o.price, o.currency)}`}{o.status === 'ended' ? ' (ended)' : ''}</option>
										{/each}
									</select>
								</label>
								<a class="btn btn-primary mt-2 w-full" href={visitUrl(c.provider, c.offer)} rel={visitRel(c.provider)} target="_blank">Try it<span class="sr-only">: {c.provider.name} (opens in a new tab)</span></a>
							</th>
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
			<a class="btn mt-4" href={resolve('/')}>Browse all providers</a>
		</div>
	{/if}
</div>
