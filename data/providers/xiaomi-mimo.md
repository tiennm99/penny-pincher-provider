---
name: Xiaomi MiMo
url: https://mimo.mi.com/platform/token-plan
referral:
  url: https://platform.xiaomimimo.com?ref=T8ESAY
  perk: 10% off your first paid Token Plan order
summary: Token Plan for Xiaomi's own MiMo models in coding tools, with no 5-hour or weekly caps
plans:
  - name: Token Plan
    access: ai-tools
    tools: [claude-code, codex, cline, opencode]
    models: [mimo]
    api:
      openai: https://token-plan-sgp.xiaomimimo.com/v1
      anthropic: https://token-plan-sgp.xiaomimimo.com/anthropic
    catch: No refunds. Automated scripts and custom app backends are banned and can get the key blocked.
    tiers:
      - name: Lite
        price: 6
        currency: USD
        quota: 4.1B credits per month
        limits: No 5-hour or weekly cap
        promo: { price: 5.28, until: null, note: "12% off your first Individual purchase, once per account" }
      - name: Standard
        price: 16
        currency: USD
        quota: 11B credits per month
        limits: No 5-hour or weekly cap
        promo: { price: 14.08, until: null, note: "12% off your first Individual purchase, once per account" }
      - name: Pro
        price: 50
        currency: USD
        quota: 38B credits per month
        limits: No 5-hour or weekly cap
        promo: { price: 44, until: null, note: "12% off your first Individual purchase, once per account" }
      - name: Max
        price: 100
        currency: USD
        quota: 82B credits per month
        limits: No 5-hour or weekly cap
        promo: { price: 88, until: null, note: "12% off your first Individual purchase, once per account" }
sources:
  - https://mimo.mi.com/platform/token-plan
  - https://mimo.mi.com/docs/en-US/price/token-plan.md
  - https://mimo.mi.com/docs/en-US/tokenplan/Token%20Plan/subscription.md
  - https://mimo.mi.com/docs/en-US/tokenplan/Token%20Plan/quick-access.md
  - https://mimo.mi.com/docs/en-US/quick-start/promotions/refer.md
checked: 2026-12-23
changes:
  - date: 2026-10-21
    kind: access
    note: MiMo-V2.5-Pro and MiMo-V2.5 were retired and their model IDs stopped working. Use the V2.6 series.
---

### Prices in CNY and by year

| Tier | Monthly (CNY) | Yearly (USD) |
|---|---|---|
| Lite | ¥39 | $63.36 |
| Standard | ¥99 | $168.96 |
| Pro | ¥329 | $528 |
| Max | ¥659 | $1,056 |

Yearly plans are 12% cheaper than monthly ones. The first-purchase discount does not apply to them.

**Off-peak:** usage counts at 0.8× from 00:00 to 08:00 Beijing time (16:00 to 24:00 UTC).

**Team Edition:** Standard, Pro and Max at the same price per seat, with the same credits per seat. There is no Lite seat and no
first-purchase discount.

### Models

- **All tiers:** `mimo-v2.6-pro`, `mimo-v2.6-flash`, `mimo-v2.5-asr` and three `mimo-v2.5-tts` models. TTS is free for a
  limited time.
- **Pro and Max:** also `mimo-v2.6-pro-ultraspeed`, for a limited time. It does not work in MiMo Desktop with a Token Plan key.

### Setup

Plan keys start with `tp-` or `ttp-` and do not work on the pay-as-you-go API. Your console shows which cluster to use:

- **Singapore:** `https://token-plan-sgp.xiaomimimo.com`
- **Europe:** `https://token-plan-ams.xiaomimimo.com`
- **China:** `https://token-plan-cn.xiaomimimo.com`

Add `/v1` for OpenAI format or `/anthropic` for Anthropic format. OpenClaw, Kilo Code, Hermes Agent and Qwen Code also work.

An invite code only works for accounts created in the last 3 days, and its discount stacks with the first-order discount. You
can also enter the code in the console sidebar after signup.
