<script>
	/** @type {{text: string | (() => string), label?: string, what?: string}} */
	let { text, label = 'Copy', what = '' } = $props();
	let state = $state('');

	async function copy() {
		try {
			await navigator.clipboard.writeText(typeof text === 'function' ? text() : text);
			state = 'Copied';
		} catch {
			state = 'Copy failed';
		}
		setTimeout(() => (state = ''), 1800);
	}
</script>

<button type="button" class="btn shrink-0 text-sm" onclick={copy}>
	<span aria-live="polite">{state || label}</span>{#if what}<span class="sr-only"> {what}</span>{/if}
</button>
