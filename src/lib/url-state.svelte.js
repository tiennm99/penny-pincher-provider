import { afterNavigate, beforeNavigate, goto } from '$app/navigation';

/**
 * Keep page state and the query string in step, so a view can be shared or bookmarked.
 * Call during component setup.
 * @param {(params: URLSearchParams) => void} read apply the query string to the page state
 * @param {() => string} write current state as a query string, without the question mark
 */
export function syncQuery(read, write) {
	/** Query string this page last read or wrote. */
	let current = '';
	let ready = $state(false);
	/** @type {URL | null} */
	let pending = null;
	/** @type {ReturnType<typeof setTimeout> | undefined} */
	let timer;
	let writing = false;
	let leaving = false;

	async function commit() {
		clearTimeout(timer);
		if (!pending || leaving) return;
		const url = pending;
		pending = null;
		current = url.search;
		writing = true;
		await goto(url, { shallow: true, replace: true });
		writing = false;
	}

	beforeNavigate(({ type }) => {
		if (writing) return;
		clearTimeout(timer);
		leaving = true;
		// Save what is not in the URL yet, so Back restores it. A goto() here would cancel
		// the navigation that is starting. On popstate the browser has already moved on.
		if (pending && type !== 'popstate') history.replaceState(history.state, '', pending);
		pending = null;
	});

	afterNavigate(() => {
		leaving = false;
		// Our own goto() also lands here. Reading it back would undo newer input.
		if (ready && location.search === current) return;
		current = location.search;
		read(new URLSearchParams(current));
		ready = true;
	});

	$effect(() => {
		const query = write();
		if (!ready || leaving) return;
		clearTimeout(timer);
		const url = new URL(location.href);
		url.search = query;
		if (url.search === current) {
			pending = null;
			return;
		}
		pending = url;
		// Wait only while someone types in the search box; everything else is one click.
		const typed = url.searchParams.get('q') !== new URLSearchParams(current).get('q');
		if (typed) timer = setTimeout(commit, 200);
		else commit();
	});

	$effect(() => () => clearTimeout(timer));
}
