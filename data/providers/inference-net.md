---
name: Inference.net
url: https://inference.net/subscription/
summary: Open and closed models on one monthly pass, usable from your own code and coding agents
plans:
  - name: Inference Pass
    access: any
    tools: [claude-code, codex, opencode, cursor, cline]
    models: [deepseek, kimi, glm, claude, gpt, gemini, grok]
    training: never
    catch: Passes are limited in number. Closed models drain the allowance fast.
    tiers:
      - name: Starter
        price: 20
        currency: USD
        quota: About 7,700 turns a month on DeepSeek V4.1 Flash
        limits: 1 full-speed stream, resets monthly
      - name: Pro
        price: 100
        currency: USD
        quota: About 8,700 turns a week on DeepSeek V4.1 Flash
        limits: 2 parallel full-speed streams, resets weekly
      - name: Fleet
        price: 200
        currency: USD
        quota: About 17,000 turns a week on DeepSeek V4.1 Flash
        limits: 4 parallel full-speed streams, resets weekly
api:
  openai: https://api.inference.net/v1
  anthropic: https://api.inference.net
sources:
  - https://inference.net/subscription/
  - https://docs.inference.net/account/plans
  - https://docs.inference.net/account/data-retention
  - https://inference.net/privacy-policy/
  - https://inference.net/terms-of-service/
checked: 2026-12-23
changes:
  - date: 2026-12-23
    kind: added
    note: Added to the list
---

Run by Inference R&D, Inc. The site offers 1,000 passes and shows how many are left; 934 were on Dec 23, 2026. Every tier has all 24 pass models.

### Turns if you use one model

| Model | Starter, a month | Pro, a week | Fleet, a week |
|---|---|---|---|
| DeepSeek V4.1 Flash 1214 | 7,700 | 8,700 | 17,000 |
| GLM-5.3 | 690 | 780 | 1,500 |
| Kimi K3.1 Pro | 550 | 620 | 1,200 |
| Claude Opus 5.5 | 89 | 100 | 200 |
| GPT-6.3 Astra | 44 | 50 | 100 |

These are the provider's estimates and change with request size. Past the full-speed streams, hosted models move to a slow lane;
partner-served models do not have one. Batch and async calls do not work with a pass key.

Pay-as-you-go accounts get a $5 credit on their first eligible payment.

### Privacy

Zero data retention is on by default, and the privacy policy says data is not used to train models. The exception is models whose
ID ends in `-with-ads`: samples of full requests and responses go to an ad partner.
