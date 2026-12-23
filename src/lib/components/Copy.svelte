<script>
	/** @type {{text: string | (() => string), label?: string}} */
	let { text, label = 'Copy' } = $props();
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
	<span aria-live="polite">{state || label}</span>
</button>
