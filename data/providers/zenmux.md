---
name: ZenMux
url: https://zenmux.ai/models
summary: Singapore-based model gateway with OpenAI, Anthropic and Gemini-format APIs and a few free models
free:
  - kind: ongoing
    url: https://zenmux.ai/z-ai/glm-4.7-flash-free
    quota: not published
    requires: [account, unknown]
    access: any
    models: [glm]
    modelId: z-ai/glm-4.7-flash-free
    training: yes
    catch: The setup guide has you top up ($5 minimum) before making a key. Error docs say free models also need a balance that is not negative.
api:
  openai: https://zenmux.ai/api/v1
  anthropic: https://zenmux.ai/api/anthropic
sources:
  - https://zenmux.ai/docs/guide/advanced/error-codes.html
  - https://zenmux.ai/api/v1/models
  - https://zenmux.ai/docs/guide/quickstart.html
  - https://zenmux.ai/docs/guide/pay-as-you-go.html
  - https://zenmux.ai/docs/guide/subscription.html
  - https://zenmux.ai/docs/privacy.html
checked: 2026-12-23
---

### Free models

Both cost $0 for input and output and have a 200K context window. The GLM 4.7 Flash page carries a "Rate Limit" badge, but
ZenMux publishes no number.

| Model ID | Input |
|---|---|
| `z-ai/glm-4.7-flash-free` | Text |
| `z-ai/glm-4.6v-flash-free` | Text, image, video, files |

On Dec 23, 2026 the model API also listed these at $0. No end date is given, and three of them show a crossed-out regular
price, so treat them as promos: `meta/muse-ember-1.1`, `sapiens-ai/agnes-2.5-flash`, `dots-studio/dots3-note-prev` and
`inclusionai/lingsante-3.1-air-vl` (no crossed-out price).

### Getting API access

The $0 plan is web chat only. For an API key you need Pay As You Go (prepaid balance) or a paid Builder Plan. No sign-up
credit is offered.

The error docs say every model, "including free tiers", needs a balance that is not negative, and that some models need a
positive one. They do not say which group the free models are in.

The Builder Plan costs $20 (Starter), $100 (Max) or $200 (Ultra) a month, with 50, 300 or 800 "Flows" per 5 hours plus a weekly
limit. It is sold in limited batches, for personal use only, and not for production or automated workflows.

### Privacy

The privacy policy lets ZenMux store, transfer or train on your anonymized inputs and outputs.
