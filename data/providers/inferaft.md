---
name: Inferaft
url: https://inferaft.com/pricing
summary: Open coding models for coding agents, with a large free daily allowance and cheap monthly plans
plans:
  - name: Inferaft
    access: any
    tools: [claude-code, codex, opencode, cline]
    models: [kimi, glm, deepseek, qwen, gemma, mimo, other]
    catch: Usage is an estimate at list prices; the guaranteed allowance is about the plan price. No refunds.
    tiers:
      - name: Lite
        price: 10
        currency: USD
        quota: About $36 of usage at list token prices
        limits: 50% of the allowance in any 7 days
      - name: Pro
        price: 20
        currency: USD
        quota: About $73 of usage at list token prices
        limits: 50% of the allowance in any 7 days
      - name: Max
        price: 50
        currency: USD
        quota: About $186 of usage at list token prices
        limits: 50% of the allowance in any 7 days
      - name: Ultra
        price: 100
        currency: USD
        quota: About $373 of usage at list token prices
        limits: 50% of the allowance in any 7 days
      - name: Scale
        price: 200
        currency: USD
        quota: About $748 of usage at list token prices
        limits: 50% of the allowance in any 7 days
free:
  - kind: promo
    url: https://inferaft.com/pricing
    quota: 5M tokens a day on DeepSeek V4.1 Flash, up to 2M in any 5 hours
    requires: [account]
    access: any
    models: [deepseek]
    modelId: deepseek-v4.1-flash
    until: 2027-03-30
    catch: One model, 2 requests at a time, and paying requests go first when it is busy.
api:
  openai: https://inferaft.com/v1
  anthropic: https://inferaft.com
sources:
  - https://inferaft.com/pricing
  - https://inferaft.com/llms.txt
  - https://inferaft.com/terms
  - https://inferaft.com/privacy
  - https://inferaft.com/docs
checked: 2026-12-23
changes:
  - date: 2026-12-23
    kind: added
    note: Added to the list
---

Run by VROF Inc. (Seoul, South Korea). The service is new: its domain dates from September 2026. Prices exclude VAT and sales tax. Input and output tokens both count against the free
5M, which resets at 00:00 UTC. Free tokens need a Google sign-in, no card, and are for a workspace without a plan or a card.

### Plans

Every plan has every model. The usage figures assume a typical coding mix; the metered allowance is never less than $10.15 on
Lite, $20.85 on Pro, $53 on Max, $106.60 on Ultra and $213.85 on Scale. Per 30 days, Lite covers about $41 on Kimi K3.1 Pro or
about $23 on DeepSeek V4.1 Flash. There is no 5-hour limit on plans.

Models: Kimi K3.1 Pro, GLM 5.3 and 5.3 Flash, DeepSeek V4.1 Flash, Qwen 3.8 27B, Qwen4 35B, Gemma 4 31B, MiMo V2.6 Pro, and
previews of Amazon Ergo and Inkling 2 Mini.

Pay-as-you-go credits start at $5, and the first top-up is doubled once per account.

### Privacy

The privacy notice says prompt and response bodies are not written to its database. It does not say anything about training.
