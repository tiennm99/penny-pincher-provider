import { ACCESS, FAMILIES, FREE_KINDS, REQUIRES } from './data/labels.js';
import { DEFAULTS, findRows } from './finder.js';
import { formatDate, formatPrice, quotaText, visitUrl } from './offers.js';
import { SITE } from './site.js';

/** @param {string} s */
const cell = (s) => s.replaceAll('|', '\\|').replaceAll('\n', ' ');

/**
 * @param {string[]} head
 * @param {string[][]} rows
 */
const table = (head, rows) =>
	[head, head.map(() => '---'), ...rows].map((r) => `| ${r.map(cell).join(' | ')} |`).join('\n');

/** @param {import('./finder.js').Row} row */
const nameCell = ({ provider, offer }) =>
	`**[${provider.name}](${visitUrl(provider, offer)})**` +
	(provider.referral?.perk ? `<br><sub>${provider.referral.perk}</sub>` : '');

/** @param {import('./offers.js').Offer} o */
const families = ({ models }) =>
	models.slice(0, 4).map((m) => FAMILIES[m]).join(', ') + (models.length > 4 ? ` +${models.length - 4}` : '');

/** @param {import('./finder.js').Row} row */
const detailsCell = ({ provider }) => `[Details](${SITE.url}/provider/${provider.id}/)`;

/**
 * Fill the README template from the data. `today` only decides which dated offers are
 * over; it is the newest check date, so the output changes when the data does, not daily.
 * @param {string} template
 * @param {import('./data/schema.js').Provider[]} providers
 * @param {import('./data/schema.js').Tool[]} tools
 */
export function renderReadme(template, providers, tools) {
	const today = providers.map((p) => p.checked).sort().at(-1) ?? '';
	const plans = findRows(providers, { ...DEFAULTS, view: 'plans' }, today);
	const free = findRows(providers, { ...DEFAULTS, view: 'free' }, today);
	/** @type {Record<string, string>} */
	const values = {
		site: SITE.url,
		planCount: String(plans.length),
		freeCount: String(free.length),
		plans: table(
			['Provider', 'From / month', 'Includes', 'Use in', 'Models', '', 'Checked'],
			plans.map((row) => {
				const { offer: o, provider: p } = row;
				const promo = o.promo
					? `<br><sub>${formatPrice(o.promo.price, o.currency)} promo: ${o.promo.note}${o.promo.until ? `, until ${formatDate(o.promo.until)}` : ''}</sub>`
					: '';
				return [
					nameCell(row),
					formatPrice(o.price, o.currency) + (o.perSeat ? ' per seat' : '') + promo,
					`${o.label}: ${quotaText(o)}${o.status === 'limited' ? ' (limited availability)' : ''}`,
					ACCESS[o.access],
					families(o),
					detailsCell(row),
					formatDate(p.checked)
				];
			})
		),
		free: table(
			['Provider', 'What is free', 'Models', 'Type', 'Needs', '', 'Checked'],
			free.map((row) => {
				const { offer: o, provider: p } = row;
				return [
					nameCell(row),
					quotaText(o) +
						(o.access === 'any' ? '' : `. Use in: ${ACCESS[o.access].toLowerCase()}`) +
						(row.more ? ` (+${row.more} more)` : ''),
					families(o),
					FREE_KINDS[o.kind ?? 'ongoing'] +
						(o.until ? ` until ${formatDate(o.until)}` : '') +
						(o.status === 'limited' ? ' (limited availability)' : ''),
					(o.requires ?? []).map((r) => REQUIRES[r]).join(', '),
					detailsCell(row),
					formatDate(p.checked)
				];
			})
		),
		tools: tools
			.map((t) => `- **[${t.name}](${t.referral?.url ?? t.url})**: ${t.summary} ${t.price}.${t.referral?.perk ? ` ${t.referral.perk}.` : ''}`)
			.join('\n')
	};
	return template.replace(/\{\{(\w+)\}\}/g, (_, key) => {
		if (!(key in values)) throw new Error(`Unknown README placeholder: ${key}`);
		return values[key];
	});
}
