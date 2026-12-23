---
name: Sail Research
url: https://www.sailresearch.com/pricing
summary: Low-priced open-model API for long-running agents, with free credits every month
free:
  - kind: ongoing
    quota: $5 of credits a month
    requires: [account, card]
    access: any
    models: [deepseek, kimi, glm, gemma, qwen, other]
    training: never
    catch: Sail may store responses, and its terms say you cannot turn that off.
api:
  openai: https://api.sailresearch.com/v1
  anthropic: https://api.sailresearch.com
sources:
  - https://www.sailresearch.com/pricing
  - https://docs.sailresearch.com/pricing
  - https://docs.sailresearch.com/service-tiers
  - https://www.sailresearch.com/terms
  - https://www.sailresearch.com/privacy
checked: 2026-12-23
changes:
  - date: 2026-12-23
    kind: added
    note: Added to the list
---

The Starter plan has no monthly fee. The $5 arrives once you attach a payment method and works on every model and tier, and on
Sail's cloud machines. Usage past it draws on prepaid credits.

### What $5 buys

Prices per 1M tokens. Slower tiers cost less.

| Model | Default in / out | Flex in / out |
|---|---|---|
| DeepSeek V4.1 Flash 1214 | $0.09 / $0.30 | $0.05 / $0.15 |
| GLM-5.3-Flash | $0.11 / $0.50 | $0.07 / $0.50 |
| GLM-5.3 | $0.98 / $3.08 | $0.40 / $1.80 |
| Kimi K3.1 Pro | $1.50 / $10.00 | $0.70 / $6.00 |

Cached input on DeepSeek V4.1 Flash is free on Flex. Flex is meant for background work. The Anthropic-compatible API is in beta.

### Privacy

The terms say customer data is not used to train models without your express opt-in.
