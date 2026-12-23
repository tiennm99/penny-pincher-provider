---
name: OrcaRouter
url: https://www.orcarouter.ai/
referral:
  url: https://www.orcarouter.ai/ref/ref_3976ba42abf37dc55c1d
summary: OpenAI-compatible gateway to many models at provider prices, with a small rotating set of free ones
free:
  - kind: ongoing
    url: https://www.orcarouter.ai/offers
    quota: 10 requests a minute and 50 a day per model, more after $20 in payments
    requires: [account, linked-account]
    access: any
    models: [deepseek, glm]
    modelId: z-ai/glm-5.3-flash-free
    training: varies
    catch: Needs a GitHub account with some history, or any paid purchase. Long prompts are rejected by an unpublished size cap.
api:
  openai: https://api.orcarouter.ai/v1
  anthropic: https://api.orcarouter.ai
sources:
  - https://www.orcarouter.ai/offers
  - https://docs.orcarouter.ai/routing/free-models.md
  - https://api.orcarouter.ai/api/free-package/public
  - https://api.orcarouter.ai/v1/models
  - https://docs.orcarouter.ai/privacy/training-policies.md
checked: 2026-12-23
changes:
  - date: 2026-12-23
    kind: free
    note: Free models are now DeepSeek V4.1 Flash 1214 and GLM 5.3 Flash. DeepSeek V4 Flash, Hy4 preview and Hy3 are gone.
  - date: 2026-12-18
    kind: ended
    note: Enrollment closed for the DeepSeek V4.1 Flash deposit match. Match credit expires on Jan 17, 2027.
  - date: 2026-12-11
    kind: ended
    note: Enrollment closed for the Claude Fable 5.2 deposit match. Match credit expires on Jan 10, 2027.
---

### Free models

| Model ID | Default limit | After $20 in lifetime payments |
|---|---|---|
| `deepseek/deepseek-v4.1-flash-1214-free` | 10 a minute, 50 a day | 100 a minute, 500 a day |
| `z-ai/glm-5.3-flash-free` | 10 a minute, 50 a day | 20 a minute, 800 a day |

The day resets at 00:00 UTC. `orcarouter/free` picks between a light and a stronger free model for each request.

- Keep the `-free` suffix. Without it, the same call is billed.
- The prompt size cap returns error 400, not 429, so waiting does not help. Paying $20 in total lifts it.
- A new GitHub account must wait before it counts.
- The DeepSeek free model takes OpenAI format only. GLM also takes Anthropic format.

### Offers

No voucher or deposit match was open on December 23, 2026. The [offers page](https://www.orcarouter.ai/offers) lists new ones.

### Data

OrcaRouter says it never trains on your prompts or responses. Each model provider has its own policy.
