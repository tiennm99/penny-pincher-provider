---
name: Reflection
url: https://platform.reflection.ai
summary: US lab behind the open-weight Beam 1.0 model, with a free daily allowance on its own API during the beta
free:
  - kind: ongoing
    url: https://reflection.ai/legal/beta-pricing-information
    quota: Daily token allowance, size not published
    requires: [account, card]
    access: any
    models: [other]
    modelId: Beam-1.0-501B-A23B
    training: yes
    catch: The console asks for a verified card before the free API allowance opens, and free use lets Reflection train on your prompts.
api:
  openai: https://api.reflection.ai/openai/v1
  anthropic: https://api.reflection.ai/anthropic
sources:
  - https://reflection.ai/legal/beta-pricing-information
  - https://reflection.ai/legal/commercial-terms-of-service
  - https://developers.reflection.ai/rate-limits
  - https://developers.reflection.ai/authentication
  - https://developers.reflection.ai/models
  - https://platform.reflection.ai
checked: 2026-12-23
changes:
  - date: 2026-12-23
    kind: added
    note: Added to the list
---

The API is a public beta: "access is free but subject to daily usage limits". Reflection can change the allowance or end the beta
at any time. Input and output tokens have separate daily allowances, cached input does not count, and unused tokens do not carry
over. Your remaining allowance is shown in the console.

The docs say some organizations must verify a card in Billing before their API keys work. The console says saving a card does
not charge it, though a temporary hold may appear. The browser Playground needs no card.

The pricing page says the allowance resets at 12:00 AM Pacific Time, while the docs and the console say 00:00 UTC.

### Model

Beam 1.0 is a 501B open-weight model (23B active) for coding and agents, with 1M context and up to 128K output. It supports
reasoning, tool calling and structured outputs.

### Setup

The docs cover Claude Code, Codex, OpenCode, Pi and Reflection's own Mirror CLI. For Claude Code, use the Anthropic base URL
without `/v1`.

### Privacy

Services offered at no charge, including the Contributor plan, let Reflection keep prompts and outputs and train on them. Paid
standard services are not used for training.
