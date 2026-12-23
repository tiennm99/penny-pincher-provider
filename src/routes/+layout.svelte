<script>
	import '@fontsource-variable/schibsted-grotesk';
	import './layout.css';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { changesHref, compareHref } from '#lib/links.js';
	import { SITE } from '#lib/site.js';
	import favicon from '#lib/assets/favicon.svg';

	/** @type {{children: import('svelte').Snippet}} */
	let { children } = $props();
	const links = [
		{ href: resolve('/'), label: 'Find' },
		{ href: compareHref(), label: 'Compare' },
		{ href: changesHref(), label: 'What changed' }
	];
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<link rel="alternate" type="application/rss+xml" title="What changed" href={resolve('/feed.xml')} />
	<!-- The author's floating "about me" bubble (github.com/tiennm99/aboutme). -->
	<script
		src="https://cdn.jsdelivr.net/npm/@tiennm99/aboutme@1"
		data-profile="https://aboutme.tiennm99.workers.dev/profile.json"
		defer
	></script>
</svelte:head>

<a
	href="#main"
	class="btn btn-primary sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50">Skip to content</a
>

<header class="border-b border-line bg-surface">
	<div class="wrap flex flex-wrap items-center justify-between gap-x-6 py-1">
		<a href={resolve('/')} class="flex min-h-11 items-center gap-2 font-semibold">
			<img src={favicon} alt="" width="24" height="24" />
			Penny-Pincher
		</a>
		<nav aria-label="Main" class="-mx-2 flex flex-wrap text-[0.9375rem]">
			{#each links as { href, label } (href)}
				<a
					{href}
					aria-current={page.url.pathname === href ? 'page' : undefined}
					class="flex min-h-11 items-center px-2 text-ink-2 hover:text-ink aria-[current=page]:font-semibold aria-[current=page]:text-ink"
					>{label}</a
				>
			{/each}
			<a href={SITE.repo} class="flex min-h-11 items-center px-2 text-ink-2 hover:text-ink">GitHub</a>
		</nav>
	</div>
</header>

<main id="main" class="min-h-[70vh]">
	{@render children()}
</main>

<footer class="mt-20 border-t border-line py-8 text-sm text-ink-2">
	<div class="wrap grid gap-2">
		<p>
			Some links are referral links. They cost you nothing, and some give you a discount. Offers change often, so check
			the provider's page before you pay.
		</p>
		<p>
			<a class="underline underline-offset-2 hover:text-ink" href="{SITE.repo}/issues/new">Suggest a provider</a>
		</p>
		<p>
			Made by <a class="underline underline-offset-2 hover:text-ink" href="https://miti99.com">miti99</a> with ❤️
		</p>
	</div>
</footer>
