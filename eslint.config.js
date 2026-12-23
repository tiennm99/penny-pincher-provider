import path from 'node:path';
import js from '@eslint/js';
import jsdoc from 'eslint-plugin-jsdoc';
import svelte from 'eslint-plugin-svelte';
import { defineConfig, includeIgnoreFile } from 'eslint/config';
import globals from 'globals';

export default defineConfig([
	includeIgnoreFile(path.resolve(import.meta.dirname, '.gitignore')),
	js.configs.recommended,
	jsdoc.configs['flat/recommended-typescript-flavor'],
	svelte.configs.recommended,
	{
		languageOptions: { globals: { ...globals.browser, ...globals.node } },
		rules: {
			'jsdoc/require-jsdoc': ['warn', { publicOnly: true }],
			'jsdoc/require-param-description': 'off',
			'jsdoc/require-property-description': 'off',
			'jsdoc/require-returns': 'off',
			'jsdoc/require-returns-description': 'off',
			'jsdoc/tag-lines': 'off',
			// Most links here are external URLs from the data files. SvelteKit's prerenderer
			// already fails on an internal link that misses the base path.
			'svelte/no-navigation-without-resolve': ['error', { ignoreLinks: true }]
		}
	},
	{
		files: ['**/*.svelte.js'],
		// The URLs built here are throwaway values for the current page, not state.
		rules: { 'svelte/no-navigation-without-resolve': 'off', 'svelte/prefer-svelte-reactivity': 'off' }
	},
	{ files: ['**/*.svelte'], rules: { 'jsdoc/require-jsdoc': 'off' } }
]);
