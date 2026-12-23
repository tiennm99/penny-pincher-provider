// Labels shown to visitors. Kept apart from schema.js so the browser never loads zod.

/** Model families used by filters. Exact versions belong in the markdown notes. */
export const FAMILIES = /** @type {const} */ ({
	claude: 'Claude',
	gpt: 'GPT',
	'gpt-oss': 'gpt-oss',
	gemini: 'Gemini',
	gemma: 'Gemma',
	grok: 'Grok',
	deepseek: 'DeepSeek',
	glm: 'GLM',
	kimi: 'Kimi',
	qwen: 'Qwen',
	minimax: 'MiniMax',
	mimo: 'MiMo',
	hunyuan: 'Hunyuan (Hy)',
	step: 'Step',
	doubao: 'Doubao / Seed',
	nemotron: 'Nemotron',
	mistral: 'Mistral',
	llama: 'Llama',
	other: 'Other'
});

/** Where an offer may be used. */
export const ACCESS = /** @type {const} */ ({
	any: 'Any code',
	'ai-tools': 'AI coding tools only',
	'own-app': 'Its own app only',
	unknown: 'Not stated'
});

/** Coding tools a plan can name. */
export const TOOLS = /** @type {const} */ ({
	'claude-code': 'Claude Code',
	codex: 'Codex',
	cursor: 'Cursor',
	cline: 'Cline',
	opencode: 'OpenCode'
});

/** What a visitor must hand over before a free offer works. */
export const REQUIRES = /** @type {const} */ ({
	none: 'No signup',
	account: 'Account',
	phone: 'Phone number',
	'real-name-id': 'Real-name ID',
	'linked-account': 'Linked account',
	card: 'Card on file',
	deposit: 'Deposit first',
	unknown: 'Card rule not stated'
});

export const FREE_KINDS = /** @type {const} */ ({
	ongoing: 'Ongoing',
	trial: 'One-time trial',
	promo: 'Limited promo'
});

/** Whether the terms let the provider train on prompts. */
export const TRAINING = /** @type {const} */ ({
	never: 'Says no',
	'opt-out': 'Yes, can opt out',
	yes: 'Yes, terms allow it',
	varies: 'Depends on model',
	unknown: 'Not checked'
});

export const CHANGE_KINDS = /** @type {const} */ ({
	added: 'Added',
	price: 'Price',
	quota: 'Quota',
	access: 'Access',
	free: 'Free offer',
	ended: 'Ended'
});
