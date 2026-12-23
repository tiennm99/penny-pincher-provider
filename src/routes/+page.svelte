<script>
	import { tick } from 'svelte';
	import { ACCESS, FAMILIES, FREE_KINDS, TOOLS, TRAINING } from '#lib/data/labels.js';
	import {
		DEFAULTS,
		PRICE_CAPS,
		QUICK_PICKS,
		SORTS,
		activeCount,
		findRows,
		fromParams,
		hiddenByUnknownCard,
		noteMentions,
		toParams
	} from '#lib/finder.js';
	import { compareHref, lastView, providerHref } from '#lib/links.js';
	import { formatDate, freshness, todayUtc, visitRel, visitUrl } from '#lib/offers.js';
	import { MAX_COMPARE, compareParam, parseCompare } from '#lib/compare.js';
	import { syncQuery } from '#lib/url-state.svelte.js';
	import OfferFacts from '#lib/components/OfferFacts.svelte';
	import Seo from '#lib/components/Seo.svelte';

	let { data } = $props();

	let f = $state(structuredClone(DEFAULTS));
	/** @type {{id: string, key: string}[]} */
	let picks = $state([]);
	let showFilters = $state(false);
	let clientToday = $state('');
	const today = $derived(clientToday || data.builtOn);

	const rows = $derived(findRows(data.providers, f, today));
	const unsure = $derived(hiddenByUnknownCard(data.providers, f, today));
	const mentions = $derived(noteMentions(data.providers, f, today));
	const active = $derived(activeCount(f));
	const counts = $derived({
		free: findRows(data.providers, { ...DEFAULTS, view: 'free' }, today).length,
		plans: findRows(data.providers, { ...DEFAULTS, view: 'plans' }, today).length
	});
	const latest = $derived(data.providers.map((p) => p.checked).toSorted().at(-1) ?? data.builtOn);
	const quick = $derived(
		QUICK_PICKS.map((q) => {
			const filters = { ...DEFAULTS, ...q.filters };
			return { ...q, filters, count: findRows(data.providers, filters, today).length };
		})
	);
	const currentParams = $derived(toParams({ ...f, q: '' }).toString());

	const picked = $derived(parseCompare(compareParam(picks), data.providers, today).columns);
	const full = $derived(picks.length >= MAX_COMPARE);
	let status = $state('');
	/** @type {HTMLElement | undefined} */
	let resultCount = $state();
	let barHeight = $state(0);

	// Keep focused controls clear of the sticky compare bar.
	$effect(() => {
		document.documentElement.style.scrollPaddingBottom = picks.length ? `${barHeight + 16}px` : '';
		return () => (document.documentElement.style.scrollPaddingBottom = '');
	});

	syncQuery(
		(params) => {
			clientToday = todayUtc();
			f = fromParams(params);
			picks = parseCompare(params.get('pick') ?? '', data.providers, clientToday).columns.map((c) => ({
				id: c.provider.id,
				key: c.offer.key
			}));
		},
		() => {
			const params = toParams(f);
			if (picks.length) params.set('pick', compareParam(picks));
			return (lastView.query = params.toString());
		}
	);

	/** @param {'free' | 'plans'} view */
	function setView(view) {
		// Keep filters that mean the same thing on both tabs.
		f = { ...DEFAULTS, view, q: f.q, models: f.models, access: f.access, api: f.api, training: f.training, noCn: f.noCn };
	}

	/**
	 * @param {string} id
	 * @param {string} key
	 */
	const isPicked = (id, key) => picks.some((p) => p.id === id && p.key === key);

	/**
	 * @param {import('#lib/finder.js').Row} row
	 * @param {HTMLInputElement} box
	 */
	function togglePick({ provider: { id }, offer: { key } }, box) {
		const others = picks.filter((p) => p.id !== id);
		if (isPicked(id, key)) picks = others;
		else if (others.length >= MAX_COMPARE) {
			box.checked = false;
			status = `You can compare ${MAX_COMPARE} at most. Remove one to add another.`;
			return;
		} else picks = [...others, { id, key }];
		status = `${picks.length} of ${MAX_COMPARE} picked for comparison`;
	}

	/** @param {string} id */
	async function removePick(id) {
		const at = picks.findIndex((p) => p.id === id);
		picks = picks.filter((p) => p.id !== id);
		status = `${picks.length} of ${MAX_COMPARE} picked for comparison`;
		await tick();
		const next = /** @type {NodeListOf<HTMLElement>} */ (document.querySelectorAll('[data-pick]'));
		(next[Math.min(at, next.length - 1)] ?? resultCount)?.focus();
	}

	/**
	 * Change filters from a control that may vanish, and move focus to the new count.
	 * @param {Partial<import('#lib/finder.js').Filters>} change
	 */
	async function refilter(change) {
		f = { ...f, ...change };
		await tick();
		resultCount?.focus();
	}
	const clearFilters = () => refilter({ ...DEFAULTS, view: f.view });

	/** @param {string[]} values */
	const familyList = (values) =>
		values
			.slice(0, 4)
			.map((m) => FAMILIES[/** @type {keyof typeof FAMILIES} */ (m)])
			.join(', ') + (values.length > 4 ? ` +${values.length - 4}` : '');

	/** @type {{view: 'free' | 'plans', label: string}[]} */
	const VIEWS = [
		{ view: 'free', label: 'Free offers' },
		{ view: 'plans', label: 'Paid plans' }
	];

	const selectClass =
		'min-h-11 w-full rounded-lg border border-line-strong bg-surface px-3 text-base text-ink hover:border-ink-2 md:text-[0.9375rem]';
</script>

<Seo path="/" />

<div class="wrap pt-8 md:pt-12">
	<h1 class="max-w-3xl text-3xl font-semibold tracking-tight md:text-5xl">Find a free or cheap LLM API</h1>
	<p class="mt-3 max-w-2xl text-lg text-ink-2">
		{data.providers.length} providers, checked against their own pages. Last update {formatDate(latest)}.
	</p>

	<div class="relative -mx-4 mt-6 flex gap-2 overflow-x-auto px-4 py-1 md:mx-0 md:flex-wrap md:px-0" role="group" aria-label="Quick picks">
		{#each quick as q (q.id)}
			<button
				type="button"
				class="btn shrink-0 text-[0.9375rem] aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-bg"
				aria-pressed={currentParams === toParams(q.filters).toString()}
				onclick={() => (f = currentParams === toParams(q.filters).toString() ? { ...DEFAULTS, view: f.view } : { ...q.filters })}
			>
				{q.label} <span class="tabular-nums opacity-75">{q.count}</span>
			</button>
		{/each}
	</div>
</div>

<section class="wrap mt-8" aria-label="Providers">
	<div class="flex flex-wrap items-end justify-between gap-x-6 gap-y-3 border-b border-line-strong">
		<div class="flex" role="group" aria-label="Type of offer">
			{#each VIEWS as { view, label } (view)}
				<button
					type="button"
					aria-pressed={f.view === view}
					onclick={() => setView(view)}
					class="-mb-px min-h-12 border-b-3 border-transparent px-4 text-lg text-ink-2 hover:text-ink aria-pressed:font-semibold aria-pressed:text-ink {view ===
					'free'
						? 'aria-pressed:border-patina'
						: 'aria-pressed:border-copper'}"
				>
					{label} <span class="text-base font-normal tabular-nums">{counts[view]}</span>
				</button>
			{/each}
		</div>
	</div>

	<div class="mt-4 grid grid-cols-[1fr_auto] gap-2 md:grid-cols-[1fr_14rem]">
		<label class="block">
			<span class="sr-only">Search providers, models and notes</span>
			<input type="search" bind:value={f.q} placeholder="Search a provider or model, e.g. kimi" class="{selectClass} placeholder:text-ink-2" />
		</label>
		<button
			type="button"
			class="btn md:hidden"
			aria-expanded={showFilters}
			aria-controls="filters"
			onclick={() => (showFilters = !showFilters)}
		>
			Filters{active ? ` (${active})` : ''}
		</button>
		<label class="col-span-2 grid grid-cols-[auto_1fr] items-center gap-2 md:col-span-1">
			<span class="text-sm text-ink-2">Sort</span>
			<select bind:value={f.sort} class={selectClass}>
				{#each Object.entries(SORTS[f.view]) as [value, label] (value)}
					<option {value}>{label}</option>
				{/each}
			</select>
		</label>
	</div>

	<div id="filters" class="mt-3 gap-x-3 gap-y-2 sm:grid-cols-2 md:grid md:grid-cols-3 lg:grid-cols-6 {showFilters ? 'grid' : 'hidden'}">
		{#if f.view === 'free'}
			<label class="block text-sm text-ink-2"
				>Needed to start
				<select bind:value={f.needs} class={selectClass}>
					<option value="">Anything</option>
					<option value="none">No signup</option>
					<option value="no-card">No card or deposit</option>
					<option value="no-card-or-unknown">No card, or not stated</option>
					<option value="no-id">No phone or ID</option>
				</select>
			</label>
			<label class="block text-sm text-ink-2"
				>Type
				<select value={f.kind[0] ?? ''} onchange={(e) => (f.kind = e.currentTarget.value ? [e.currentTarget.value] : [])} class={selectClass}>
					<option value="">Any</option>
					{#each Object.entries(FREE_KINDS) as [value, label] (value)}<option {value}>{label}</option>{/each}
				</select>
			</label>
		{:else}
			<label class="block text-sm text-ink-2"
				>Price per month
				<select bind:value={f.max} class={selectClass}>
					<option value={0}>Any</option>
					{#each PRICE_CAPS as n (n)}<option value={n}>Up to ${n}</option>{/each}
				</select>
			</label>
			<label class="block text-sm text-ink-2"
				>Works with
				<select value={f.tools[0] ?? ''} onchange={(e) => (f.tools = e.currentTarget.value ? [e.currentTarget.value] : [])} class={selectClass}>
					<option value="">Any tool</option>
					{#each Object.entries(TOOLS) as [value, label] (value)}<option {value}>{label}</option>{/each}
				</select>
			</label>
		{/if}
		<label class="block text-sm text-ink-2"
			>Where you use it
			<select bind:value={f.access} class={selectClass}>
				<option value="">Anywhere</option>
				<option value="any">My own code</option>
				<option value="tools">Coding tools</option>
			</select>
		</label>
		<label class="block text-sm text-ink-2"
			>Model family
			<select value={f.models[0] ?? ''} onchange={(e) => (f.models = e.currentTarget.value ? [e.currentTarget.value] : [])} class={selectClass}>
				<option value="">Any</option>
				{#each Object.entries(FAMILIES) as [value, label] (value)}<option {value}>{label}</option>{/each}
			</select>
		</label>
		<label class="block text-sm text-ink-2"
			>API format
			<select bind:value={f.api} class={selectClass}>
				<option value="">Any</option>
				<option value="openai">OpenAI</option>
				<option value="anthropic">Anthropic</option>
			</select>
		</label>
		<label class="block text-sm text-ink-2"
			>Trains on your data
			<select bind:value={f.training} class={selectClass}>
				<option value="">Any</option>
				<option value="never">Says no</option>
				<option value="opt-out">No, or can opt out</option>
			</select>
		</label>
		<label class="flex min-h-11 items-center gap-2 text-[0.9375rem] sm:col-span-2">
			<input type="checkbox" bind:checked={f.noCn} class="size-5 accent-copper" /> Hide mainland-China sites
		</label>
	</div>

	<div class="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.9375rem] text-ink-2">
		<p aria-live="polite" tabindex="-1" bind:this={resultCount}>
			{rows.length}
			{rows.length === 1 ? 'provider' : 'providers'}{#if !f.sort}{f.view === 'free' ? '. Ongoing offers first, then trials and promos, each with the least signup first' : ", in the maintainer's order"}{/if}
		</p>
		{#if active || f.q}
			<button type="button" class="min-h-11 text-copper underline underline-offset-2" onclick={clearFilters}>
				Clear filters
			</button>
		{/if}
	</div>

	{#if unsure}
		<p class="mb-3 rounded-lg bg-sunken px-3 py-2 text-[0.9375rem]">
			{unsure} more {unsure === 1 ? 'provider does' : 'providers do'} not say whether a card is needed.
			<button type="button" class="min-h-11 text-copper underline underline-offset-2" onclick={() => refilter({ needs: 'no-card-or-unknown' })}>Show them too</button>
		</p>
	{/if}

	<div
		class="hidden grid-cols-[3.5rem_minmax(0,3fr)_minmax(0,4fr)_minmax(0,3fr)_10rem] gap-x-4 border-y border-line bg-sunken py-2 text-sm font-medium text-ink-2 lg:grid"
		aria-hidden="true"
	>
		<span></span><span>Provider</span><span>{f.view === 'free' ? 'What is free' : 'Cheapest matching plan'}</span><span>Good to know</span><span></span>
	</div>

	<ul class="divide-y divide-line border-b border-line">
		{#each rows as row (row.provider.id)}
			{const p = $derived(row.provider)}
			{const o = $derived(row.offer)}
			{const selected = $derived(isPicked(p.id, o.key))}
			{const age = $derived(freshness(p.checked, today))}
			<li
				class="grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 gap-y-3 py-4 lg:grid-cols-[3.5rem_minmax(0,3fr)_minmax(0,4fr)_minmax(0,3fr)_10rem] {selected
					? 'bg-copper-soft/60'
					: ''}"
			>
				<label class="order-2 flex min-h-11 flex-col items-center gap-0.5 self-start pt-1 text-xs text-ink-2 lg:order-none">
					<input
						type="checkbox"
						class="size-5 accent-copper aria-disabled:opacity-50"
						checked={selected}
						aria-disabled={full && !picks.some((x) => x.id === p.id)}
						aria-describedby={full && !picks.some((x) => x.id === p.id) ? 'pick-limit' : undefined}
						onchange={(e) => togglePick(row, e.currentTarget)}
					/>
					Compare<span class="sr-only"> {p.name}</span>
				</label>
				<div class="order-1 lg:order-none">
					<h2 class="text-lg font-semibold">
						<a class="underline-offset-4 hover:underline" href={visitUrl(p, o)} rel={visitRel(p)} target="_blank">{p.name}</a>
					</h2>
					<p class="mt-0.5 text-[0.9375rem] text-ink-2">{p.summary}</p>
					{#if p.referral?.perk}
						<p class="mt-1 text-sm font-medium text-patina">Perk: {p.referral.perk}</p>
					{/if}
				</div>
				<div class="order-3 col-span-2 lg:order-none lg:col-span-1">
					<OfferFacts offer={o} />
					{#if row.more}
						<a class="mt-1 inline-block text-sm text-copper underline underline-offset-2" href={providerHref(p.id)}
							>{row.more} more {f.view === 'free' ? (row.more === 1 ? 'free offer' : 'free offers') : row.more === 1 ? 'tier' : 'tiers'}</a
						>
					{/if}
				</div>
				<dl class="order-4 col-span-2 grid content-start gap-1 text-sm lg:order-none lg:col-span-1">
					<div><dt class="inline text-ink-2">Use in:</dt> <dd class="inline">{ACCESS[o.access]}</dd></div>
					{#if o.tools.length}
						<div><dt class="inline text-ink-2">Works with:</dt> <dd class="inline">{o.tools.map((t) => TOOLS[t]).join(', ')}</dd></div>
					{/if}
					<div><dt class="inline text-ink-2">Models:</dt> <dd class="inline">{familyList(o.models)}</dd></div>
					<div><dt class="inline text-ink-2">Trains on your data:</dt> <dd class="inline">{TRAINING[o.training]}</dd></div>
					{#if o.catch}
						<div><dt class="inline font-medium">Catch:</dt> <dd class="inline">{o.catch}</dd></div>
					{/if}
				</dl>
				<div class="order-5 col-span-2 flex flex-wrap items-start gap-2 lg:order-none lg:col-span-1 lg:flex-col">
					<a class="btn btn-primary flex-1 text-center text-[0.9375rem] lg:w-full lg:flex-none" href={visitUrl(p, o)} rel={visitRel(p)} target="_blank">
						Try it<span class="sr-only">: {p.name} (opens in a new tab)</span>
					</a>
					<a class="btn flex-1 text-[0.9375rem] lg:w-full lg:flex-none" href={providerHref(p.id)}>
						Details<span class="sr-only"> of {p.name}</span>
					</a>
					<p class="w-full text-sm text-ink-2 lg:text-center">
						Checked {formatDate(p.checked)}{#if age.note}<br /><span class="text-warn">{age.note}</span>{/if}
					</p>
				</div>
			</li>
		{:else}
			<li class="py-12 text-center">
				<p class="text-lg font-medium">Nothing matches these filters.</p>
				<button type="button" class="btn mt-4" onclick={clearFilters}>Clear filters</button>
			</li>
		{/each}
	</ul>
	{#if mentions.length}
		<p class="mt-4">
			Not a match here, but the notes mention "{f.q.trim()}":
			{#each mentions as p, i (p.id)}<a class="text-copper underline underline-offset-2" href={providerHref(p.id)}>{p.name}</a>{i < mentions.length - 1 ? ', ' : '.'}{/each}
		</p>
	{/if}
	<p class="mt-3 text-sm text-ink-2">
		Quotas stay in each provider's own unit. Credits, requests and tokens do not convert, so compare them with care.
	</p>
</section>

<section class="wrap mt-12" aria-labelledby="tools-title">
	<h2 id="tools-title" class="text-xl font-semibold">Also useful with these</h2>
	{#each data.tools as t (t.name)}
		<div class="mt-3 max-w-3xl">
			<h3 class="font-semibold">
				<a class="text-copper underline underline-offset-2" href={t.referral?.url ?? t.url} rel={t.referral ? 'sponsored noopener' : 'noopener'} target="_blank">{t.name}</a>
			</h3>
			<p class="mt-1 text-ink-2">{t.summary}</p>
			<p class="mt-1 text-[0.9375rem]">
				{t.price}.{#if t.referral?.perk}<span class="font-medium text-patina"> Perk: {t.referral.perk}.</span>{/if}
			</p>
		</div>
	{/each}
</section>

<section class="wrap mt-12" aria-labelledby="all-title">
	<h2 id="all-title" class="text-xl font-semibold">Every provider, A to Z</h2>
	<ul class="mt-2 flex flex-wrap gap-x-5">
		{#each data.providers as p (p.id)}
			<li><a class="inline-flex min-h-11 items-center underline-offset-4 hover:underline" href={providerHref(p.id)}>{p.name}</a></li>
		{/each}
	</ul>
</section>

<p class="sr-only" role="status">{status}</p>

{#if picks.length}
	<div class="sticky bottom-0 z-20 mt-8 border-t border-line-strong bg-surface py-2" bind:clientHeight={barHeight}>
		{#if full}
			<p id="pick-limit" class="wrap pb-1 text-sm text-ink-2">{MAX_COMPARE} of {MAX_COMPARE} picked. Remove one to add another.</p>
		{/if}
		<div class="wrap flex items-center gap-2 pe-20 2xl:pe-6">
			<ul class="relative flex min-w-0 flex-1 gap-2 overflow-x-auto p-1">
				{#each picked as c (c.provider.id)}
					<li>
						<button type="button" data-pick class="btn text-sm whitespace-nowrap" onclick={() => removePick(c.provider.id)}>
							{c.provider.name}: {c.offer.label === 'Free offer' ? 'free' : c.offer.label} <span aria-hidden="true">×</span><span class="sr-only">remove</span>
						</button>
					</li>
				{/each}
			</ul>
			{#if picks.length > 1}
				<a class="btn btn-primary" href={compareHref(compareParam(picks))}>Compare {picks.length}</a>
			{:else}
				<span class="text-[0.9375rem] text-ink-2">Pick one more to compare</span>
			{/if}
		</div>
	</div>
{/if}
