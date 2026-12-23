<script>
	import { onMount } from 'svelte';
	import { resolve } from '$app/paths';
	import { providerHref } from '#lib/links.js';
	import { CHANGE_KINDS } from '#lib/data/labels.js';
	import { formatDate, notOver, todayUtc } from '#lib/offers.js';
	import Seo from '#lib/components/Seo.svelte';

	let { data } = $props();
	let clientToday = $state('');
	onMount(() => {
		clientToday = todayUtc();
	});
	let kind = $state('');
	const ending = $derived(data.deadlines.filter((d) => notOver(d.until, clientToday || data.builtOn)));
	const changes = $derived(data.changes.filter((c) => !kind || c.kind === kind));
</script>

<Seo path="/changes/" title="What changed" description="Price, quota and free-tier changes at LLM providers, newest first, plus offers that end soon." />

<div class="wrap pt-8 md:pt-12">
	<h1 class="text-3xl font-semibold tracking-tight md:text-4xl">What changed</h1>
	<p class="mt-2 text-lg text-ink-2">
		Prices, quotas and free offers that moved. Follow it by <a class="text-copper underline underline-offset-2" href={resolve('/feed.xml')}>RSS</a>.
	</p>

	{#if ending.length}
		<section class="mt-8 max-w-3xl">
			<h2 class="text-xl font-semibold">Ending soon</h2>
			<ul class="mt-3 divide-y divide-line border-y border-line">
				{#each ending as d (d.id + d.what)}
					<li class="flex flex-wrap justify-between gap-x-4 py-2.5">
						<span><a class="font-medium underline-offset-4 hover:underline" href={providerHref(d.id)}>{d.name}</a>: {d.what}</span>
						<span class="text-warn">until {formatDate(d.until)}</span>
					</li>
				{/each}
			</ul>
		</section>
	{/if}

	<section class="mt-10 max-w-3xl">
		<div class="flex flex-wrap items-end justify-between gap-3">
			<h2 class="text-xl font-semibold">Changes</h2>
			<label class="text-sm text-ink-2"
				>Show
				<select bind:value={kind} class="ms-1 min-h-11 rounded-lg border border-line-strong bg-surface px-3 text-base text-ink">
					<option value="">Everything</option>
					{#each Object.entries(CHANGE_KINDS) as [value, label] (value)}<option {value}>{label}</option>{/each}
				</select>
			</label>
		</div>
		<ul class="mt-3 divide-y divide-line border-y border-line">
			{#each changes as c (c.id + c.date + c.note)}
				<li class="grid gap-x-4 py-3 sm:grid-cols-[7.5rem_1fr]">
					<time class="text-ink-2" datetime={c.date}>{formatDate(c.date)}</time>
					<p><a class="font-medium underline-offset-4 hover:underline" href={providerHref(c.id)}>{c.name}</a>: {c.note}</p>
				</li>
			{:else}
				<li class="py-6 text-ink-2">No changes of this kind recorded yet.</li>
			{/each}
		</ul>
	</section>
</div>
