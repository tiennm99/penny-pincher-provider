---
name: Agnes AI
url: https://platform.agnes-ai.com
summary: Singapore lab with its own text, image and video models, a free Flash model and low-cost credit plans
plans:
  - name: Agent Plan
    url: https://agnes-ai.com/en/docs/tokenplan
    access: any
    tools: [claude-code, codex, opencode]
    models: [other]
    training: never
    catch: Agnes models only. Plan use is billed at list price, so the free Flash offer does not apply. No refunds.
    tiers:
      - name: Lite
        price: 2.99
        currency: USD
        quota: 20,000 Credits per month
        limits: 120 text requests per minute
      - name: Plus
        price: 14.99
        currency: USD
        quota: 100,000 Credits per month
        limits: 200 text requests per minute
      - name: Pro
        price: 29.99
        currency: USD
        quota: 240,000 Credits per month
        limits: 400 text requests per minute
      - name: Max
        price: 75
        currency: USD
        quota: 600,000 Credits per month
        limits: 1,000 text requests per minute
free:
  - kind: promo
    url: https://agnes-ai.com/en/docs/pricing
    quota: Agnes 3.0 Flash at $0, request limits change and are shown in the console
    requires: [account, unknown]
    access: any
    models: [other]
    modelId: agnes-3.0-flash
    training: opt-out
    catch: A trial price with no published end date. Free prompts may be used for training unless you opt out.
api:
  openai: https://apihub.agnes-ai.com/v1
  anthropic: https://apihub.agnes-ai.com
sources:
  - https://agnes-ai.com/en/docs/tokenplan
  - https://agnes-ai.com/en/docs/pricing
  - https://agnes-ai.com/en/docs/faqs
  - https://agnes-ai.com/en/docs/privacy-policy
  - https://wiki.agnes-ai.com/en/docs/terms-of-service
  - https://wiki.agnes-ai.com/en/docs/agnes-30-flash
checked: 2026-12-23
changes:
  - date: 2026-12-23
    kind: added
    note: Added to the list
---

Built by SapiensAI. The terms are under Singapore law but name the company only as "Agnes AI".

### Free model

`agnes-3.0-flash` (512K context, 65,536 output tokens) is free for input, cached input and output at the "Angel User Trial
Price". List price is $0.05 in, $0.005 cached and $0.15 out per million tokens. Several image models are also $0 at the moment.
Creating more keys does not raise the limit.

To opt out of training on free use, follow the option in the service if there is one, or email support. Enterprise and paid plan
content is not used for training by default.

### Agent Plan

6,600 Credits equal $1 of list-price use, so Lite covers about $3, Plus $15, Pro $36 and Max $91 before discounts. Current
launch discounts on Flash models are 20% on Lite, 30% on Plus, 40% on Pro and 50% on Max. Credits also pay for image and video
models. The 5-hour limits are lifted for now, with no return date given.

Yearly billing costs 10 months. Top-up packs start at $2.99 for 20,000 Credits and do not expire. The older request-based Token
Plan is closed to new buyers.

Agnes 3.0 Pro costs 30% less off-peak until Dec 31, 2026: 21:00-09:00 UTC+8 on weekdays and all weekend.

### Setup

There are guides for Claude Code, Codex and OpenCode. The Claude Code guide goes through CC-Switch and its local routing.
