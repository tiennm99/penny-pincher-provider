---
name: Zro
url: https://zro.moonmath.ai/pricing
summary: Inference for coding agents by MoonMath.ai, with a free daily allowance and budget plans
plans:
  - name: Zro
    access: any
    tools: [claude-code, codex, opencode, cursor, cline]
    models: [deepseek, glm, other]
    training: never
    catch: A short list of models, and API keys may not be shared or resold.
    tiers:
      - name: Pro
        price: 20
        currency: USD
        quota: $40 of usage a month
      - name: Max
        price: 60
        currency: USD
        quota: $120 of usage a month
      - name: Ultra
        price: 100
        currency: USD
        quota: $200 of usage a month
      - name: Team
        price: 500
        currency: USD
        quota: $1,000 of pooled usage a month
free:
  - kind: ongoing
    quota: Daily allowance on DeepSeek V4.1 Flash, amount not published
    requires: [account, unknown]
    access: any
    models: [deepseek]
    modelId: deepseek-v4.1-flash
    catch: Free requests may be kept, and the no-training promise does not cover them.
api:
  openai: https://zro.moonmath.ai/v1
  anthropic: https://zro.moonmath.ai
sources:
  - https://zro.moonmath.ai/pricing
  - https://zro.moonmath.ai/docs/plans
  - https://zro.moonmath.ai/docs/privacy
  - https://zro.moonmath.ai/terms
  - https://zro.moonmath.ai/docs
checked: 2026-12-23
changes:
  - date: 2026-12-23
    kind: added
    note: Added to the list
---

Run by MoonMath.ai Ltd. (Israel), as named in its data processing agreement. The free allowance resets every day and has 256K tokens of context. Yearly billing takes 20% off the plans, so Pro is $192 a year.
One-time usage packs cost $5 to $100 and expire after 90 days.

Models: DeepSeek V4.1 Flash and V4.1 Flash 1214, GLM-5.3 and Amazon Ergo, plus variants for security work on paid usage only. The
Max plan card also lists Gemini 4 partner models. The budget is spent at the listed token prices, for example $0.30 per 1M input
tokens on DeepSeek V4.1 Flash and $1.40 on GLM-5.3. Web search and fetch tools draw on the same budget.

### Privacy

Requests paid by a plan or a usage pack are not kept or used for training. Models run in the United States or Europe, sometimes on
other companies' hardware.
