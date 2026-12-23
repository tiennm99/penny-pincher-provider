---
name: SambaNova Cloud
url: https://cloud.sambanova.ai
summary: Fast inference on SambaNova's own chips, with a small free tier that its own pages disagree about
free:
  - kind: ongoing
    status: limited
    url: https://docs.sambanova.ai/docs/en/models/rate-limits
    quota: 20 requests and 200,000 tokens a day per model
    requires: [account, unknown]
    access: any
    models: [gpt-oss, gemma]
    modelId: gpt-oss-120b
    catch: The Plans page says to add a payment method and buy credits before the first request.
api:
  openai: https://api.sambanova.ai/v1
  anthropic: https://api.sambanova.ai/v1
sources:
  - https://docs.sambanova.ai/docs/en/models/rate-limits
  - https://cloud.sambanova.ai/plans
  - https://cloud.sambanova.ai/plans/pricing
  - https://docs.sambanova.ai/docs/en/features/anthropic-compatibility
  - https://docs.sambanova.ai/docs/en/models/sambacloud-models
checked: 2026-12-23
---

The rate limits page says the free tier applies when no payment method is linked. The Plans page describes the same Free plan as
"Add a payment method and purchase credits to run your first requests". The rate limits page was last updated on November 25, 2026,
but a forum user reported in August that a new account needed a payment method, and staff have not answered. Test a key before you
rely on it. The old $5 signup credit is no longer advertised.

### Limits per model

| Model ID | Free | Developer (card linked) |
|---|---|---|
| `gpt-oss-120b` | 20 RPM, 20 requests/day, 200K tokens/day | 60 RPM, 12,000 requests/day |
| `gemma-4-31B-it` | 20 RPM, 20 requests/day, 200K tokens/day | 60 RPM, 12,000 requests/day |

Developer accounts pay per token and are also limited to 20M tokens a day across all models. `GLM-5.3` and `MiniMax-M3.1-Flash`
are sold too, but have no free limits listed.

All SambaCloud models are labelled Preview: for evaluation only, not production, and they may be removed at short notice.
