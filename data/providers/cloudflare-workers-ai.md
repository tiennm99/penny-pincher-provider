---
name: Cloudflare Workers AI
url: https://developers.cloudflare.com/workers-ai/
summary: Open models on Cloudflare's network, with a daily free allowance on every Workers plan
free:
  - kind: ongoing
    quota: 10,000 Neurons a day
    requires: [account]
    access: any
    models: [gpt-oss, llama, gemma, qwen, glm, mistral, other]
    modelId: "@cf/openai/gpt-oss-120b"
    training: never
    catch: DeepSeek, GLM 5.3 and Inkling models need Workers Paid or prepaid AI Gateway credits.
api:
  openai: https://api.cloudflare.com/client/v4/accounts/<ACCOUNT_ID>/ai/v1
sources:
  - https://developers.cloudflare.com/workers-ai/platform/pricing/
  - https://developers.cloudflare.com/workers-ai/platform/limits/
  - https://developers.cloudflare.com/workers-ai/platform/data-usage/
  - https://developers.cloudflare.com/workers-ai/models/
  - https://developers.cloudflare.com/workers-ai/configuration/open-ai-compatibility/
  - https://www.cloudflare.com/products/workers-ai/
checked: 2026-12-23
---

The allowance resets at 00:00 UTC. On Workers Free, requests fail once it is used up. On Workers Paid, extra use costs $0.011 per
1,000 Neurons. Text models allow 300 requests a minute.

### What the allowance costs per model

Neurons used per 1M tokens:

| Model ID | Input | Output |
|---|---|---|
| `@cf/openai/gpt-oss-120b` | 31,818 | 68,182 |
| `@cf/openai/gpt-oss-20b` | 18,182 | 27,273 |
| `@cf/google/gemma-4-26b-a4b-it` | 9,091 | 27,273 |
| `@cf/zai-org/glm-4.7-flash` | 5,500 | 36,400 |
| `@cf/qwen/qwen3.8-27b` | 40,909 | 290,909 |
| `@cf/meta/llama-3.3-70b-instruct-fp8-fast` | 26,668 | 204,805 |
| `@cf/meta/llama-4-scout-17b-16e-instruct` | 24,545 | 77,273 |
| `@cf/mistralai/mistral-small-3.1-24b-instruct` | 31,876 | 50,488 |

BGE embeddings and Whisper speech-to-text also draw from the allowance.

### Models that need payment

GLM 5.3, DeepSeek V4.1 Flash (1017 and 1214) and Inkling 2 Small do not run on Workers Free. They are limited to 20 requests a
minute, or 50 with prepaid AI Gateway credits.

Kimi K2.6 and K2.7 Code, GLM 5.2 and 5.3 Flash, and DeepSeek V4 Flash and V4 Pro also need payment. They are still on the price
list, but no longer have a model page. The same is true of Kimi K2.5 and Nemotron 3 120B, which are not on the paid-only list.
