---
name: Groq
url: https://console.groq.com
summary: Very fast inference on custom LPU chips for a small set of open models and Whisper
free:
  - kind: ongoing
    url: https://console.groq.com/docs/rate-limits
    quota: 100 requests a day per model, 200K tokens a day on chat models
    requires: [account]
    access: any
    models: [gpt-oss, qwen, other]
    modelId: openai/gpt-oss-120b
    training: never
    catch: Only 10 requests and 8K tokens a minute, so long coding prompts hit the limit fast.
api:
  openai: https://api.groq.com/openai/v1
sources:
  - https://console.groq.com/docs/rate-limits
  - https://console.groq.com/docs/billing-faqs
  - https://console.groq.com/docs/models
  - https://console.groq.com/docs/deprecations
  - https://console.groq.com/docs/legal/services-agreement
checked: 2026-12-23
changes:
  - date: 2026-12-23
    kind: quota
    note: Free chat models are down to 10 requests a minute and 100 a day, from 30 a minute and 1,000 a day
---

A payment method is only asked for when you upgrade to the Developer tier. Limits apply to the whole organization, and cached
tokens do not count.

### Free plan limits

| Model ID | Requests/min | Requests/day | Tokens/min | Tokens/day |
|---|---|---|---|---|
| `openai/gpt-oss-120b` | 10 | 100 | 8K | 200K |
| `openai/gpt-oss-20b` | 10 | 100 | 8K | 200K |
| `qwen/qwen3.8-27b` | 10 | 100 | 8K | 200K |
| `openai/gpt-oss-safeguard-20b` | 3 | 100 | 2K | 200K |

`whisper-large-v3` and `whisper-large-v3-turbo` allow 10 requests a minute, 100 a day, 1.8K audio seconds an hour and 7.2K audio
seconds a day. Orpheus text-to-speech allows 10 requests a minute and 100 a day.

Llama 3.1 8B and Llama 3.3 70B are for Enterprise customers only.

### Privacy

Inference requests are not stored by default, but may be logged for up to 30 days for reliability or abuse checks. You can turn
that off with Zero Data Retention in the console.
