import { afterNavigate, goto } from '$app/navigation';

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

	afterNavigate(() => {
		// Our own goto() also lands here. Reading it back would undo newer input.
		if (ready && location.search === current) return;
		current = location.search;
		read(new URLSearchParams(current));
		ready = true;
	});

	$effect(() => {
		const query = write();
		if (!ready) return;
		const url = new URL(location.href);
		url.search = query;
		if (url.search === current) return;
		const timer = setTimeout(() => {
			current = url.search;
			goto(url, { shallow: true, replace: true });
		}, 200);
		return () => clearTimeout(timer);
	});
}
