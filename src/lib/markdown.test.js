import { expect, it } from 'vitest';
import { renderNotes } from './markdown.js';

it('shows raw HTML as text and drops unsafe links', () => {
	const html = renderNotes('Use <ACCOUNT_ID> <script>x()</script> [a](javascript:x) [b](https://b.example)');
	expect(html).toContain('&lt;ACCOUNT_ID&gt;');
	expect(html).not.toContain('<script');
	expect(html).not.toContain('javascript:');
	expect(html).toContain('<a href="https://b.example" rel="noopener">b</a>');
});
