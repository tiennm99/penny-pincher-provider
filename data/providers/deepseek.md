---
name: DeepSeek Platform
url: https://platform.deepseek.com
summary: DeepSeek's own pay-as-you-go API, with half-price off-peak hours
free:
  - kind: trial
    status: limited
    quota: 5M tokens for about 30 days
    unofficial: true
    requires: [account, phone, unknown]
    access: any
    models: [deepseek]
    modelId: deepseek-flash
    training: opt-out
    catch: Widely reported but not in the official docs. Check the granted balance in your console.
api:
  openai: https://api.deepseek.com
  anthropic: https://api.deepseek.com/anthropic
sources:
  - https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html
  - https://api-docs.deepseek.com/quick_start/pricing/
  - https://api-docs.deepseek.com/updates/
checked: 2026-11-20
changes:
  - date: 2026-12-14
    kind: access
    note: deepseek-flash now serves DeepSeek V4.1 Flash 1214, with the same price and model name
---

The official docs mention a granted balance, which is spent before your own top-up, but give no amount.

### Pay-as-you-go prices

USD per 1M tokens, off-peak / peak:

| Model | Input | Cached input | Output |
|---|---|---|---|
| `deepseek-flash` (V4.1 Flash) | $0.15 / $0.30 | $0.003 / $0.006 | $0.60 / $1.20 |
| `deepseek-v4-pro` | $0.66 / $1.32 | $0.022 / $0.044 | $1.98 / $3.96 |

Peak hours are 01:00-04:00 and 06:00-10:00 UTC, Monday to Friday, except Chinese public holidays. All other hours are off-peak.
Both models have a 1M context window.

### Privacy

The privacy policy lets DeepSeek use personal data to train its models and lists a right to opt out.
