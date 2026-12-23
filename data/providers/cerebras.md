---
name: Cerebras Cloud
url: https://cloud.cerebras.ai
summary: Extremely fast inference on wafer-scale chips for a few open models, with a one-time trial credit
free:
  - kind: trial
    quota: $5 of credits, valid 30 days
    requires: [account, card]
    access: any
    models: [gpt-oss, qwen, other]
    modelId: gpt-oss-120b
    training: never
    catch: Playground and API stay off until you add a verified payment method. Not meant for production.
api:
  openai: https://api.cerebras.ai/v1
sources:
  - https://inference-docs.cerebras.ai/support/rate-limits
  - https://inference-docs.cerebras.ai/console/account-billing
  - https://www.cerebras.ai/pricing
  - https://inference-docs.cerebras.ai/models/overview
  - https://inference-docs.cerebras.ai/support/change-log
  - https://www.cerebras.ai/terms-of-service
checked: 2026-12-23
changes:
  - date: 2026-12-09
    kind: free
    note: Inkling 2 Small joined the Free Trial; it is offered for evaluation until January 13, 2027
---

There is no permanently free tier. Adding a payment method costs nothing, and you are not moved to paid use. When the credit
runs out or expires, access stops until you buy credits.

### Free Trial limits

| Model ID | Requests/min | Uncached tokens/min | Total tokens/min | Token caps | Context |
|---|---|---|---|---|---|
| `gpt-oss-120b` | 5 | 30K | 90K | 1M/hour, 1M/day | 65K |
| `qwen-3.8-27b` | 300 | 150K | 750K (temporary, normally 450K) | none | 64K |
| `inkling-2-small` | 15 | 30K | 150K | 1M/hour, 1M/day | 64K |

Qwen 3.8 27B has the same per-minute limits on Free Trial and Pay as You Go.

### Tip

Set `max_completion_tokens`. Without it each request reserves about 16K output tokens from your per-minute limit.
