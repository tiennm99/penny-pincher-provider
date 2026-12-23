<script>
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
</script>

<svelte:head><title>Page not found | Penny-Pincher Provider</title></svelte:head>

<div class="wrap py-16">
	<h1 class="text-3xl font-semibold">{page.status === 404 ? 'Page not found' : 'Something went wrong'}</h1>
	<p class="mt-3 text-ink-2">The provider may have been renamed or removed.</p>
	<a class="btn btn-primary mt-6" href={resolve('/')}>See all providers</a>
</div>
