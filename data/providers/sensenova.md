---
name: SenseNova Token Plan
url: https://www.sensenova.cn/token-plan
summary: SenseTime's (商汤) agent models, plus DeepSeek and GLM on the China site, free during public beta
free:
  - name: International beta
    url: https://www.sensenova.ai/token-plan
    kind: promo
    quota: 120,000 points per 5 hours and 1,200,000 per week
    requires: [account, unknown]
    access: any
    models: [other]
    modelId: sensenova-6.9-flash
    api:
      openai: https://token.sensenova.ai/v1
      anthropic: https://token.sensenova.ai
    catch: Only SenseTime's own models. The beta has no published end date.
  - name: China beta
    url: https://www.sensenova.cn/token-plan
    kind: promo
    quota: 120,000 points per 5 hours and 1,200,000 per week
    requires: [account, phone, unknown]
    access: any
    models: [deepseek, glm, other]
    modelId: sensenova-6.9-flash
    api:
      openai: https://token.sensenova.cn/v1
      anthropic: https://token.sensenova.cn
    catch: The beta has no published end date, and paid tiers are marked as coming soon.
    mainlandChina: true
sources:
  - https://www.sensenova.cn/token-plan
  - https://platform.sensenova.cn/docs
  - https://www.sensenova.ai/token-plan
  - https://platform.sensenova.ai/docs
checked: 2026-12-23
changes:
  - date: 2026-12-23
    kind: free
    note: SenseNova 6.9 Flash replaces 6.8 Flash, and Kimi K3 is no longer in the China model list
  - date: 2026-10-27
    kind: quota
    note: General points doubled to 120,000 per 5 hours and 1,200,000 per week. The Flash-Lite cashback offer ended
---

Both sites also give a separate pool for Flash-Lite only: 60,000 points per 5 hours and 600,000 per week. When it runs out, Flash-Lite
uses the general points. Each model uses points at a different rate; the console shows the cost.

The two sites use separate keys. China signup needs a phone number, and the login form offers +86 only. International signup needs a verified email.

### Models

| Model ID | China | International |
|---|---|---|
| `sensenova-6.9-flash` | Yes | Yes |
| `sensenova-6.8-flash-lite` | Yes | Yes |
| `sensenova-u1.6-lite` (images) | Yes | Yes |
| `deepseek-flash` (DeepSeek V4.1 Flash 1214) | Yes | No |
| `glm-5.3` | Yes | No |

### Setup

For Claude Code on the China site, set `ANTHROPIC_BASE_URL=https://token.sensenova.cn` without `/v1`, or requests return 404. The
Responses API is supported too. Do not build production work on the beta.
