---
name: cheapllm.shop
url: https://cheapllm.shop/
summary: Small French API with one free Qwen model and prepaid DeepSeek models
free:
  - kind: ongoing
    url: https://cheapllm.shop/docs
    quota: No hourly limit, up to 4 requests at once
    requires: [account]
    access: any
    models: [qwen]
    modelId: qwen4-35b-a3b
    training: never
    catch: For your own use only, no proxy or key sharing. Free requests wait behind paid ones and may get a 503 when busy.
api:
  openai: https://cheapllm.shop/v1
  anthropic: https://cheapllm.shop
sources:
  - https://cheapllm.shop/
  - https://cheapllm.shop/docs
  - https://cheapllm.shop/terms
  - https://cheapllm.shop/privacy
  - https://cheapllm.shop/v1/models
checked: 2026-12-23
changes:
  - date: 2026-12-23
    kind: free
    note: DeepSeek V4.1 Flash is no longer free and needs prepaid credit. The free model is now Qwen4 35B-A3B, with no hourly limit
---

Run by FABLIA SAS (France). Sign up with email and a password; no card is needed.

### Models

| Model ID | Price per 1M tokens (input / cached / output) | Context |
|---|---|---|
| `qwen4-35b-a3b` | Free | 1M, reads images |
| `deepseek-v4.1-flash-1017` | $0.06 / $0.011 / $0.50 | 262K |
| `deepseek-v4.1-flash-1214` | $0.14 / $0.00298 / $0.55 | 1M |

The DeepSeek models return a 402 error without prepaid credit, which is bought by card.

**Set the model name yourself.** When it is left out, requests go to `deepseek-v4.1-flash-1017`, and names containing
"deepseek" are routed there too. The docs say `/v1/messages` accepts any model name and routes it there, so in Claude Code
set the model to `qwen4-35b-a3b` or you get the paid model.

The home page FAQ still describes an hourly allowance and one request at a time for free accounts. The docs and the terms, updated
December 19, 2026, give the free model no hourly limit, and the docs allow 4 requests at once.

The free model works on `/v1/chat/completions` and `/v1/messages` (Claude Code). `deepseek-v4.1-flash-1017` also works on
`/v1/responses` (Codex CLI). The terms say free models may be limited or
withdrawn at any time.

### Privacy

Prompts and answers sent to the API are not written to disk or used for training. Request metadata is kept for 13 months. The
rented GPU servers may be in the EU, the US or Asia, and can change without notice.
