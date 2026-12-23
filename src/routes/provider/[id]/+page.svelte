<script>
	import { onMount } from 'svelte';
	import { compareHref, finderHref } from '#lib/links.js';
	import { ACCESS, FAMILIES, TOOLS, TRAINING } from '#lib/data/labels.js';
	import { formatDate, freshness, offersOf, todayUtc, visitRel, visitUrl } from '#lib/offers.js';
	import { firstRequest } from '#lib/snippet.js';
	import { reportUrl } from '#lib/site.js';
	import Copy from '#lib/components/Copy.svelte';
	import OfferFacts from '#lib/components/OfferFacts.svelte';
	import Seo from '#lib/components/Seo.svelte';

	let { data } = $props();
	let clientToday = $state('');
	onMount(() => {
		clientToday = todayUtc();
	});
	const today = $derived(clientToday || data.builtOn);
	const p = $derived(data.provider);
	const offers = $derived(offersOf(p, today));
	const age = $derived(freshness(p.checked, today));
	const groups = $derived(
		[
			{ title: 'Free offers', offers: offers.filter((o) => o.view === 'free') },
			...p.plans.map((plan) => ({ title: plan.name === p.name ? 'Paid plans' : plan.name, offers: offers.filter((o) => o.plan === plan.name) }))
		].filter((g) => g.offers.length)
	);
	const endpoints = $derived([
		...new Map(
			offers.flatMap((o) =>
				/** @type {const} */ (['openai', 'anthropic']).flatMap((format) => {
					const url = o.api[format];
					return typeof url === 'string' ? [/** @type {[string, {format: string, url: string}]} */ ([url + format, { format: format === 'openai' ? 'OpenAI format' : 'Anthropic format', url }])] : [];
				})
			)
		).values()
	]);
	const snippet = $derived(firstRequest(offers));
	/** One line per catch, with the offers it applies to. */
	const catches = $derived.by(() => {
		const live = offers.filter((o) => o.catch && o.status !== 'ended');
		return [...new Set(live.map((o) => o.catch))].map((text) => ({
			text,
			names: [...new Set(live.filter((o) => o.catch === text).map((o) => o.plan ?? o.label))].join(', ')
		}));
	});
	const hasFree = $derived(offers.some((o) => o.view === 'free' && o.status !== 'ended'));
	const title = $derived(
		hasFree ? `free tier${p.plans.length ? ', plans' : ''} and limits` : p.plans.length ? 'price and limits' : 'free offer ended'
	);
</script>

<Seo path="/provider/{p.id}/" title="{p.name}: {title}" description="{p.summary}. Quotas, limits, signup needs and data policy, checked {formatDate(p.checked)}." />

<article class="wrap pt-6 md:pt-10">
	<a class="inline-flex min-h-11 items-center text-[0.9375rem] text-copper underline underline-offset-2" href={finderHref()}>All providers</a>
	<div class="mt-2 grid gap-6 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-12">
		<div class="min-w-0">
			<h1 class="text-3xl font-semibold tracking-tight md:text-4xl">{p.name}</h1>
			<p class="mt-2 max-w-2xl text-lg text-ink-2">{p.summary}</p>
		</div>
		<div class="lg:row-span-2">
			<a class="btn btn-primary w-full" href={visitUrl(p)} rel={visitRel(p)} target="_blank">Try {p.name}<span class="sr-only"> (opens in a new tab)</span></a>
			{#if p.referral?.perk}<p class="mt-2 text-[0.9375rem] font-medium text-patina">Perk: {p.referral.perk}</p>{/if}
			<a class="btn mt-2 w-full" href={compareHref(p.id)}>Compare with another</a>
			<p class="mt-3 text-[0.9375rem] text-ink-2">Checked {formatDate(p.checked)}{#if age.note}. <span class="text-warn">{age.note}.</span>{/if}</p>
			{#if catches.length}
				<div class="mt-5 rounded-lg bg-warn-soft p-4 text-[0.9375rem]">
					<h2 class="font-semibold text-warn">The catch</h2>
					{#each catches as c (c.text)}
						<p class="mt-1">{#if catches.length > 1}<strong class="font-semibold">{c.names}:</strong>{/if} {c.text}</p>
					{/each}
				</div>
			{/if}
		</div>

		<div class="min-w-0">
			{#each groups as g (g.title)}
				{const o0 = $derived(g.offers[0])}
				{const shared = $derived(o0.view === 'plans')}
				<section class="mb-10">
					<h2 class="text-xl font-semibold">{g.title}</h2>
					<ul class="mt-3 divide-y divide-line border-y border-line">
						{#each g.offers as o (o.key)}
							<li class="py-4">
								<OfferFacts offer={{ ...o, label: o.label.replace(`${g.title}: `, '') }} />
								{#if !shared || o.access !== o0.access}
									<p class="mt-1 text-sm text-ink-2">Use in: {ACCESS[o.access]}</p>
								{/if}
								{#if !shared}
									<p class="mt-1 text-sm text-ink-2">Models: {o.models.map((m) => FAMILIES[m]).join(', ')}</p>
									<p class="mt-1 text-sm text-ink-2">Trains on your data: {TRAINING[o.training]}</p>
								{/if}
							</li>
						{/each}
					</ul>
					{#if shared}
						{const named = $derived(g.offers.find((o) => o.tools.length)?.tools ?? [])}
						<dl class="mt-3 grid gap-1 text-sm">
							<div><dt class="inline text-ink-2">Use in:</dt> <dd class="inline">{ACCESS[o0.access]}</dd></div>
							{#if named.length}<div><dt class="inline text-ink-2">Works with:</dt> <dd class="inline">{named.map((t) => TOOLS[t]).join(', ')}</dd></div>{/if}
							<div><dt class="inline text-ink-2">Models:</dt> <dd class="inline">{o0.models.map((m) => FAMILIES[m]).join(', ')}</dd></div>
							<div><dt class="inline text-ink-2">Trains on your data:</dt> <dd class="inline">{TRAINING[o0.training]}</dd></div>
						</dl>
					{/if}
				</section>
			{/each}

			{#if endpoints.length}
				<section class="mb-10">
					<h2 class="text-xl font-semibold">Base URLs</h2>
					{#each endpoints as e (e.url + e.format)}
						<div class="mt-3 flex items-center justify-between gap-3 rounded-lg border border-line bg-surface py-1.5 ps-3 pe-1.5">
							<div class="min-w-0"><p class="text-sm text-ink-2">{e.format}</p><code class="font-mono text-sm wrap-anywhere">{e.url}</code></div>
							<Copy text={e.url} what="{e.format} URL {e.url}" />
						</div>
					{/each}
				</section>
			{/if}

			{#if snippet}
				<section class="mb-10">
					<h2 class="text-xl font-semibold">First request</h2>
					<p class="mt-1 text-[0.9375rem] text-ink-2">
						Generated from the facts above, not tested.
						{#if snippet.variables.length}Set <code class="font-mono">{snippet.variables.join(' and ')}</code> first.{/if}
					</p>
					<div class="mt-3 rounded-lg border border-line bg-surface">
						<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
						<pre class="overflow-x-auto p-3 font-mono text-sm" tabindex="0">{snippet.curl}</pre>
						<div class="border-t border-line p-1.5"><Copy text={snippet.curl} label="Copy curl" /></div>
					</div>
				</section>
			{/if}

			{#if data.notesHtml}
				<section class="mb-10">
					<h2 class="text-xl font-semibold">Notes</h2>
					<!-- renderNotes escapes raw HTML and allows only https links. -->
					<!-- eslint-disable-next-line svelte/no-at-html-tags -->
					<div class="notes mt-3">{@html data.notesHtml}</div>
				</section>
			{/if}

			{#if p.changes.length}
				<section class="mb-10">
					<h2 class="text-xl font-semibold">What changed</h2>
					<ul class="mt-3 grid gap-2">
						{#each p.changes.toSorted((a, b) => b.date.localeCompare(a.date)) as c (c.date + c.note)}
							<li><time class="text-ink-2" datetime={c.date}>{formatDate(c.date)}</time>: {c.note}</li>
						{/each}
					</ul>
				</section>
			{/if}

			<section>
				<h2 class="text-xl font-semibold">Sources</h2>
				<ul class="mt-3 grid gap-1">
					{#each p.sources as s (s)}<li><a class="inline-block py-1 wrap-anywhere text-copper underline underline-offset-2" href={s} rel="noopener">{s.replace('https://', '')}</a></li>{/each}
				</ul>
				<a class="btn mt-4" href={reportUrl(p)}>Report a wrong fact</a>
			</section>
		</div>
	</div>
</article>
