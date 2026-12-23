<script>
	import { SITE } from '#lib/site.js';

	/** @type {{title?: string, description?: string, path: string}} */
	let { title, description = SITE.description, path } = $props();
	const full = $derived(title ? `${title} | ${SITE.name}` : `${SITE.name}: compare free and cheap LLM APIs`);
</script>

<svelte:head>
	<title>{full}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href="{SITE.url}{path}" />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={SITE.name} />
	<meta property="og:title" content={full} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content="{SITE.url}{path}" />
	<meta property="og:image" content="{SITE.url}/share.png" />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>
