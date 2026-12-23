---
name: LLM Gateway
url: https://devpass.llmgateway.io/pricing
referral:
  url: https://llmgateway.io/?ref=jdsmz02j3nmaB9BqziZt
summary: Open-source LLM gateway whose DevPass plan gives twice its price in model usage at provider rates
plans:
  - name: DevPass
    access: any
    tools: [claude-code, codex, cursor, cline, opencode]
    models: [claude, gpt, gpt-oss, gemini, gemma, grok, deepseek, glm, kimi, qwen, minimax, mimo, hunyuan, step, doubao, nemotron, mistral, other]
    training: varies
    catch: Daily pacing and a weekly cap on premium models apply. You cannot choose the provider that serves a request.
    tiers:
      - name: Lite
        price: 29
        currency: USD
        quota: $58 of model usage per month
        limits: 8% of allowance per 24 hours, 10% per week on premium models
      - name: Pro
        price: 79
        currency: USD
        quota: $158 of model usage per month
        limits: 9% of allowance per 24 hours, 12% per week on premium models
      - name: Max
        price: 179
        currency: USD
        quota: $358 of model usage per month
        limits: 10% of allowance per 24 hours, 15% per week on premium models
api:
  openai: https://api.llmgateway.io/v1
  anthropic: https://api.llmgateway.io
sources:
  - https://devpass.llmgateway.io/pricing.md
  - https://llmgateway.io/pricing.md
  - https://docs.llmgateway.io/devpass
  - https://devpass.llmgateway.io/models
  - https://llmgateway.io/legal/privacy
checked: 2026-12-23
---

Usage is metered at each provider's list price. Premium models are those priced at $5 or more per 1M input tokens, or $15 or
more per 1M output tokens. Unused allowance carries into the next cycle, up to the price of the plan. Billing is monthly only.

### Reset Passes

A pass restores the weekly premium allowance only, not the monthly one. Extra passes cost $5 on Lite, $15 on Pro and $45 on Max.
Max includes 2 per month.

### Grok Build (formerly Cursor)

It needs a Grok Build plan that allows custom keys, which Free and Plus do not, and it works for chat only. Tab completion
stays separate.

### Refunds

You can refund the latest plan payment within 14 days if you used less than 10% of the allowance.

### Without a plan

- **Pay as you go:** provider list prices plus a 5% fee on credit top-ups, and 1.5% more for non-US cards. The minimum top-up is
  $10. The same credits can cover DevPass overflow if you turn that on.
- **Your own provider keys:** free.
- **Self-hosting:** free under AGPLv3.

No text model is free on the hosted service.

### Data

LLM Gateway says it does not train on your prompts, but each provider has its own terms. DevPass has a "No AI training" setting
that skips providers without a clear no-training policy.
