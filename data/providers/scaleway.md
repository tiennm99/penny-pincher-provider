---
name: Scaleway Generative APIs
url: https://www.scaleway.com/en/generative-apis/
summary: Pay-per-token open models hosted in European data centers, with a small free allowance
free:
  - kind: trial
    quota: 1,000,000 tokens plus 60 minutes of audio transcription
    requires: [account, card]
    access: any
    models: [glm, deepseek, qwen, gemma, mistral, gpt-oss, llama]
    training: never
    catch: Billing starts automatically after the free amount, and it is used on the most expensive tokens first.
api:
  openai: https://api.scaleway.ai/v1
sources:
  - https://www.scaleway.com/en/docs/generative-apis/faq/
  - https://github.com/scaleway/docs-content/blob/main/pages/generative-apis/faq.mdx
  - https://github.com/scaleway/docs-content/blob/main/pages/generative-apis/costs-and-limits/rate-limits.mdx
  - https://github.com/scaleway/docs-content/blob/main/pages/generative-apis/model-capabilities/supported-models.mdx
  - https://github.com/scaleway/docs-content/blob/main/macros/console/create-account-billing-address.mdx
  - https://github.com/scaleway/docs-content/blob/main/pages/generative-apis/security/data-privacy.mdx
checked: 2026-12-23
changes:
  - date: 2026-11-16
    kind: access
    note: GLM-5.2 reached end of life and its requests now go to GLM-5.3
---

The product is now called Generative APIs - Serverless. Scaleway is a French company and the service falls under EU data rules.

You can create an account without a card, but Scaleway requires a valid credit card before you can order resources. It places a
€1 authorization that is returned within 2 days, and it does not accept virtual prepaid cards.

Base limits apply once a valid payment method is registered, and rise after you verify your identity. The docs give no expiry
date for the free amount. The Batches API has no rate limit and costs 50% less.

By default prompts are not retained. Scaleway may store requests for up to two weeks to investigate errors or misuse.

New corporate accounts (Enterprise, Startup or Consultant) also get a €100 voucher after adding a payment method. A personal
email address must validate a phone number too. The docs do not say which products it covers.

### Models

- **GLM:** GLM-5.3
- **DeepSeek:** V4.1 Flash (1214 and 1017) and V4 Flash 0731
- **Qwen:** Qwen3.8-27B, Qwen3.6-35B, Qwen3.5-397B, Qwen3-235B
- **Mistral:** Mistral Medium 3.5, Mistral Small 3.2
- **Others:** Gemma 4 26B, gpt-oss-120b, Llama 3.3 70B
- **Audio:** Whisper large v3

Older IDs such as `glm-5.2`, `pixtral-12b-2409` and `qwen3-coder-30b-a3b-instruct` are past end of life and are routed to newer
models.

### Claude Code

There is no Anthropic endpoint in the setup guide. Scaleway's own instructions run a local proxy (y-router) in front of the API.
