import { Marked } from 'marked';

const escape = (/** @type {string} */ s) =>
	s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

const marked = new Marked({
	renderer: {
		// Notes are plain markdown. Showing raw HTML as text keeps placeholders such as
		// <ACCOUNT_ID> visible and stops markup in a data file from reaching the page.
		html: ({ text }) => escape(text),
		link({ href, tokens }) {
			const text = this.parser.parseInline(tokens);
			return /^https:\/\//.test(href)
				? `<a href="${escape(href).replaceAll('"', '&quot;')}" rel="noopener">${text}</a>`
				: text;
		},
		image: ({ text }) => escape(text)
	},
	hooks: {
		postprocess: (html) =>
			html
				.replace(/<table>\s*<thead>([\s\S]*?)<\/thead>/g, (all, head) => {
					const columns = [...head.matchAll(/<th[^>]*>([\s\S]*?)<\/th>/g)].map((m) => m[1].replace(/<[^>]+>/g, '').trim());
					const name = `Table: ${columns.filter(Boolean).join(', ')}`.replaceAll('"', '&quot;');
					return `<div class="table-scroll" tabindex="0" role="region" aria-label="${name}">${all}`;
				})
				.replaceAll('</table>', '</table></div>')
	}
});

/** @param {string} text provider notes */
export const renderNotes = (text) => /** @type {string} */ (marked.parse(text, { async: false }));
