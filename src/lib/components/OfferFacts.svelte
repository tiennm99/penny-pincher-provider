<script>
	import { REQUIRES } from '#lib/data/schema.js';
	import { formatDate, formatPrice, quotaText } from '#lib/offers.js';
	import PriceTag from './PriceTag.svelte';

	/** Headline of one offer: price, what you get, and any deadline. */
	/** @type {{offer: import('#lib/offers.js').Offer, showLabel?: boolean}} */
	let { offer, showLabel = true } = $props();
</script>

<div class="flex flex-wrap items-center gap-x-2 gap-y-1">
	<PriceTag {offer} />
	{#if showLabel && offer.label !== 'Free offer'}
		<span class="text-sm font-medium">{offer.label}</span>
	{/if}
	{#if offer.until && offer.status !== 'ended'}
		<span class="text-sm text-ink-2">until {formatDate(offer.until)}</span>
	{/if}
	{#if offer.status !== 'open'}
		<span class="rounded bg-warn-soft px-1.5 text-sm text-warn">
			{offer.status === 'ended' ? 'Ended' : 'Limited availability'}
		</span>
	{/if}
</div>
<p class="mt-1.5">
	{quotaText(offer)}
</p>
{#if offer.promo}
	<p class="mt-1 text-sm font-medium text-patina">
		{formatPrice(offer.promo.price, offer.currency)} promo: {offer.promo.note}{offer.promo.until
			? `, until ${formatDate(offer.promo.until)}`
			: ', no end date given'}
	</p>
{/if}
{#if offer.requires}
	<p class="mt-1 text-sm">
		<span class="text-ink-2">Needs:</span> {offer.requires.map((r) => REQUIRES[r]).join(', ')}
	</p>
{:else if offer.limits}
	<p class="mt-1 text-sm text-ink-2">Limits: {offer.limits}</p>
{/if}
