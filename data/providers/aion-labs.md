---
name: Aion Labs
url: https://www.aionlabs.ai/pricing/
summary: Roleplay and storytelling models with a small daily free allowance after a card check
free:
  - kind: ongoing
    url: https://www.aionlabs.ai/docs/rate-limits/
    quota: 20,000 tokens a day, 15 requests a minute
    requires: [account, card]
    access: any
    models: [other]
    modelId: aion-labs/aion-3.5-mini
    training: never
    catch: Models are tuned for fiction rather than coding, and one long prompt can use the whole day.
api:
  openai: https://api.aionlabs.ai/v1
sources:
  - https://www.aionlabs.ai/docs/rate-limits/
  - https://www.aionlabs.ai/pricing/
  - https://www.aionlabs.ai/docs/quickstart/
  - https://www.aionlabs.ai/terms/
  - https://api.aionlabs.ai/v1/models
checked: 2026-12-23
changes:
  - date: 2026-12-23
    kind: free
    note: New free accounts must now verify a payment card; it is never charged
---

The card is verified through Stripe and never charged. One card activates one free account, and any credit top-up works instead.
Accounts made before the rule keep working without a card. Until you verify, API calls return `403 permission_error`.

The first top-up moves you to prepaid billing: 50 requests a minute and no daily token cap.

### Models

| Model ID | Context |
|---|---|
| `aion-labs/aion-3.5` | 262K |
| `aion-labs/aion-3.5-mini` | 262K |
| `aion-labs/aion-3.0` | 131K |
| `aion-labs/aion-3.0-mini` | 131K |
| `aion-labs/aion-2.0` | 131K |
| `aion-labs/aion-rp-llama-3.1-8b` | 32K |

Get a key at <https://www.aionlabs.ai/app/api-keys/>.
