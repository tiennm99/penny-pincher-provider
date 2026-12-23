<script>
	import { formatPrice } from '#lib/offers.js';

	/** @type {{offer: import('#lib/offers.js').Offer}} */
	let { offer } = $props();
</script>

{#if offer.view === 'free'}
	<span class="tag tag-free">{offer.kind === 'trial' ? 'Free trial' : offer.kind === 'promo' ? 'Free promo' : 'Free'}</span>
{:else}
	<span class="tag tag-paid">
		{formatPrice(offer.price, offer.currency)}{#if offer.price !== null}<span class="text-xs font-medium"
				>/{offer.perSeat ? 'seat/mo' : 'mo'}</span
			>{/if}
	</span>
{/if}
