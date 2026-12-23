---
name: Requesty
url: https://www.requesty.ai/
summary: LLM gateway with routing, caching and EU data residency, and a no-card free plan
free:
  - kind: ongoing
    url: https://www.requesty.ai/free-models
    quota: 200 requests a day, shared across all free models
    requires: [account]
    access: any
    models: [nemotron, gemma]
    modelId: google/gemma-4-31b-it
    training: varies
    catch: Only a handful of models are free, and prompts sent to most of them are used for training.
api:
  openai: https://router.requesty.ai/v1
  anthropic: https://router.requesty.ai
sources:
  - https://www.requesty.ai/free-models
  - https://www.requesty.ai/pricing
  - https://www.requesty.ai/terms
  - https://www.requesty.ai/privacy
  - https://router.requesty.ai/v1/models
checked: 2026-12-23
---

The free plan has no trial period. Pay as you go adds a 5% fee to model prices, opens the full catalogue and raises the free-model
limit to 1,000 requests a day, with the same key and base URL. Bringing your own keys needs pay as you go.

### Free models

- `google/gemma-4-31b-it` (262K context): not marked as used for training
- `nvidia/nemotron-3.5-lightning-30b-a3b` (1M context): marked as used for training
- `nvidia/nemotron-3-ultra-550b-a55b` (1M context): marked as used for training
- `nvidia/nemotron-3-nano-omni-30b-a3b-reasoning` (131K context): marked as used for training

### Data

On models labelled "Training Permitted", the model provider trains on your requests. On the free plan Requesty may also use them to
improve its own routing models. Paid accounts are excluded from Requesty's own use, but not from the provider's. Prompt
logging is on by default for up to 30 days and can be turned off per API key.

### Setup

Works with Claude Code, Cline, Cursor and Roo. For Claude Code set `ANTHROPIC_BASE_URL=https://router.requesty.ai`,
`ANTHROPIC_AUTH_TOKEN` to your Requesty key, and `ANTHROPIC_MODEL` to a free model ID.
