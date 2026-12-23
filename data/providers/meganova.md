---
name: Meganova
url: https://www.meganova.ai/pricing
summary: Model API with a free daily message quota on selected open and role-play models
free:
  - name: Tier 1
    url: https://docs.meganova.ai/free-model-quota
    kind: ongoing
    quota: 50 messages a day on each eligible model
    requires: [account]
    access: any
    models: [mistral, llama, other]
    modelId: mistralai/Mistral-Small-3.2-24B-Instruct-2506
    catch: Resets at 00:00 UTC. Paid models and GLM-4.7-Flash are not available on this tier.
  - name: Tier 2
    url: https://docs.meganova.ai/free-model-quota
    kind: ongoing
    quota: 50 to 500 messages a day, depending on the model
    requires: [account, deposit]
    access: any
    models: [mistral, llama, glm, other]
    modelId: mistralai/Mistral-Small-3.2-24B-Instruct-2506
    catch: Needs a $1 deposit. GLM-4.7-Flash and Manta Pro get only 50 messages a day.
api:
  openai: https://api.meganova.ai/v1
sources:
  - https://www.meganova.ai/pricing
  - https://docs.meganova.ai/free-model-quota
  - https://docs.meganova.ai/tiers/comparison
  - https://docs.meganova.ai/tiers/tier-1
  - https://docs.meganova.ai/inference-models/text-generation
  - https://www.meganova.ai/privacy
checked: 2026-12-23
---

Run by Nebula Nova Inc. (US/Canada). Registration is free with no credit card.

### Free messages per day

| Model | Tier 1 | Tier 2 | Tier 3 | Tier 4 |
|---|---|---|---|---|
| `mistralai/Mistral-Small-3.2-24B-Instruct-2506` | 50 | 300 | 300 | 1,000 |
| `meganova-ai/manta-mini-1.0`, `manta-flash-1.0` | 50 | 500 | 500 | 1,000 |
| `meganova-ai/manta-pro-1.0` | 0 | 50 | 100 | 200 |
| `zai-org/GLM-4.7-Flash` | 0 | 50 | 100 | 100 |
| Nevoria, Euryale and Sapphira 70B | 50 | 300 | 300 | 1,000 |
| Stheno 8B, Violet-Lotus 12B | 50 | 500 | 500 | 1,000 |

Embedding, reranker and speech-to-text models have quotas too. Tier 2 needs a $1 deposit, Tier 3 $10 of spending and Tier 4
$100. Rate limits are 60 requests a minute on Tier 1 and 300 on Tier 2.

The pricing page and the docs disagree on the daily total: 1,600 messages against 4,650 on Tier 2, for example.

After the free quota, requests are billed only if you turn on "Allow paid usage after free Quota".

### Privacy

The privacy policy covers data you input or upload, and lets Meganova use personal information to improve and develop its
services. It does not mention model training for the standard API.
