---
name: StepFun
url: https://platform.stepfun.ai/step-plan
summary: Monthly credit plan for StepFun's own Step models, with no 5-hour or weekly windows
plans:
  - name: Step Plan
    access: any
    tools: [claude-code, codex, cursor, cline, opencode]
    models: [step]
    api:
      openai: https://api.stepfun.ai/step_plan/v1
      anthropic: https://api.stepfun.ai/step_plan
    catch: For the subscriber's personal use only, with no refunds. Step 5 costs double credits in weekday peak hours.
    tiers:
      - name: Flash Plus
        price: 9.99
        currency: USD
        quota: 1,600M credits per month
        limits: No time-window limits
      - name: Flash Pro
        price: 29
        currency: USD
        quota: 8,000M credits per month
        limits: No time-window limits
      - name: Flash Max
        price: 59
        currency: USD
        quota: 20,000M credits per month
        limits: No time-window limits
sources:
  - https://platform.stepfun.ai/docs/en/step-plan/overview.md
  - https://platform.stepfun.ai/docs/en/announcements/step-plan-tier-adjustment.md
  - https://platform.stepfun.ai/docs/en/step-plan/integrations/reasoning-api.md
  - https://platform.stepfun.ai/docs/en/step-plan/tool-integrations.md
  - https://platform.stepfun.ai/docs/en/step-plan/paid-service-agreement.md
checked: 2026-12-23
changes:
  - date: 2026-11-24
    kind: price
    note: Flash Max is now $59 for 20,000M credits. It was $99 for 40,000M. Existing subscribers keep the old deal.
  - date: 2026-11-24
    kind: ended
    note: Flash Mini ($6.99 for 400M credits) is closed to new buyers. Existing subscribers can still renew it.
---

StepFun values credits at about 7M per $1 of model usage. Credits do not roll over to the next month.

### Longer billing periods

| Tier | Quarterly | Yearly |
|---|---|---|
| Flash Plus | $26.99 | $95.99 |
| Flash Pro | $79 | $289 |
| Flash Max | $159 | $589 |

You pay once for the period, but credits still arrive month by month.

### Peak hours

Step 5 uses twice the credits Monday to Friday, 09:00 to 12:00 and 14:00 to 18:00 (UTC+8).

### Booster packs

For active subscribers: $6.99 for 400M credits or $9.99 for 1,600M. Each lasts 30 days. Whichever credits expire first are used
first.

### Models

`step-5`, `step-3.7-flash`, `step-3.5-flash`, `step-3.5-flash-2603`, `stepaudio-2.5-tts` and `stepaudio-2.5-asr`.

### Setup

The docs show direct API calls on the plan endpoint, but the agreement limits use to access methods and tools that StepFun
supports. The normal API address does not use plan credits, so check the base URL. Trae and OpenClaw also work. Pay with Stripe
or your account balance.
