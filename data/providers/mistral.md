---
name: Mistral
url: https://mistral.ai/pricing
summary: Mistral's Vibe coding agent, with a paid plan that also includes monthly API usage
plans:
  - name: Mistral
    access: any
    models: [mistral]
    training: opt-out
    catch: Mistral does not publish the size of either allowance, and your data is used for training by default.
    tiers:
      - name: Pro
        price: 14.99
        currency: USD
        quota: Monthly Vibe and API allowances, sizes not published
        limits: Vibe also has a weekly limit
      - name: Max
        price: 74.99
        currency: USD
        quota: 5x the usage of Pro in Vibe and the API
        limits: Vibe also has a weekly limit
free:
  - kind: ongoing
    url: https://docs.mistral.ai/admin/billing-usage/usage-limits
    quota: Limited Vibe coding sessions, amount not published
    requires: [account, unknown]
    access: own-app
    models: [mistral]
    training: opt-out
    catch: No API use. Requests with a free account's API key fail until you add credits or a paid plan.
api:
  openai: https://api.mistral.ai/v1
sources:
  - https://mistral.ai/pricing
  - https://docs.mistral.ai/admin/billing-usage/usage-limits
  - https://docs.mistral.ai/admin/billing-usage/subscriptions
  - https://docs.mistral.ai/inference/pricing
  - https://help.mistral.ai/en/articles/347617-do-you-use-my-user-data-to-train-your-artificial-intelligence-models
checked: 2026-12-23
changes:
  - date: 2026-12-23
    kind: added
    note: Added to the list
---

Vibe works in the terminal, in IDEs and on the web. Pro names Mistral 5 Flash and Mistral 5 Nano as its newest models. Prices are
without tax.

The API also sells hosted open models such as GLM-5.4 and DeepSeek V4.1 Flash. The docs do not say whether the included allowance
covers them.

Usage in other tools, such as third-party coding agents, counts toward the monthly API allowance, not the Vibe one. Both renew
every month. When an allowance runs out, requests stop unless you turn on pay as you go with prepaid credits.

Free accounts can create API keys, but model requests return HTTP 402.

### Privacy

Vibe input and output are used for training unless you opt out. Feedback you send with the thumbs buttons can always be used.
