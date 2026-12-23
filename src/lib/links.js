import { resolve } from '$app/paths';

// The site uses trailing slashes; linking to them directly saves a redirect per page load.

/** @param {string} id provider id */
export const providerHref = (id) => `${resolve('/provider/[id]', { id })}/`;

/** @param {string} [picks] value from compareParam, or a bare provider id */
export const compareHref = (picks) => `${resolve('/compare')}/${picks ? `?c=${picks}` : ''}`;

export const changesHref = () => `${resolve('/changes')}/`;

/** Last filters used on the finder page, so "All providers" leads back to the same view. */
export const lastView = { query: '' };

export const finderHref = () => resolve('/') + (lastView.query && `?${lastView.query}`);
