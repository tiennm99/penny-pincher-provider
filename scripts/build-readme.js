// Write README.md from the data files, or with --check fail when it is out of date.
import { readFileSync, writeFileSync } from 'node:fs';
import { loadProviders, loadTools } from '../src/lib/data/load.js';
import { renderReadme } from '../src/lib/readme.js';

const next = renderReadme(readFileSync('data/readme-template.md', 'utf8'), loadProviders(), loadTools());
if (process.argv.includes('--check')) {
	if (readFileSync('README.md', 'utf8') !== next) {
		console.error('README.md is out of date. Run: npm run readme');
		process.exitCode = 1;
	} else console.log('README.md matches the data.');
} else {
	writeFileSync('README.md', next);
	console.log('README.md written.');
}
