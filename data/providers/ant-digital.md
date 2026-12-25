---
name: Ant Digital DTMaaS
url: https://maas.antdigital.com/pricing
summary: Ant Group's model platform (蚂蚁数科), with Ling, GLM, Kimi, Qwen and DeepSeek on one monthly credit plan
plans:
  - name: Token Plan for Agent
    access: any
    tools: [codex, opencode]
    models: [deepseek, glm, kimi, qwen, minimax, step, other]
    api:
      openai: https://maas-api.antdigital.com/v1
    training: never
    catch: No refunds, and unused credits expire each month. Bigger models use up to 8.1x the credits of Qwen3.7 Plus.
    mainlandChina: true
    tiers:
      - name: Go
        price: 29
        currency: CNY
        quota: 3,750 credits per month
      - name: Build
        price: 189
        currency: CNY
        quota: 27,500 credits per month
      - name: Advance
        price: 689
        currency: CNY
        quota: 100,000 credits per month
      - name: Scale
        price: 1289
        currency: CNY
        quota: 200,000 credits per month
free:
  - kind: trial
    quota: 1,000 credits, once per new customer
    requires: [account, unknown]
    access: any
    models: [deepseek, glm, kimi, qwen, minimax, step, other]
    modelId: ling-3.2-flash
    api:
      openai: https://maas-api.antdigital.com/v1
    training: never
    catch: You must claim it on the pricing page after signing in. The page does not say how long the credits last.
    mainlandChina: true
api:
  openai: https://maas-api.antdigital.com/v1
sources:
  - https://maas.antdigital.com/pricing
  - https://maas.antdigital.com/docs/token-plan-agent
  - https://maas.antdigital.com/docs/console/api-key
  - https://maas.antdigital.com/docs/quick-access
  - https://maas.antdigital.com/docs/agent-guides/codex
  - https://render.alipay.com/p/c/180021120000001622/index.html?agreementId=AG01001564
checked: 2026-12-25
changes:
  - date: 2026-12-25
    kind: added
    note: Added Token Plan for Agent from ¥29 a month, and 1,000 free credits for new customers
---

蚂蚁数科大模型服务平台. An account needs a phone number or an email address, and Alipay login also works. The privacy policy says real-name
details may be asked for when you buy a service.

The plan has its own API key, shown on the **Token Plan for Agent** tab of the API Key page. Calls made with a pay-as-you-go key
do not use plan credits.

### What credits buy

Ant Digital estimates that 1,000 credits cover about 2,000 chats, or 48 images, or 10 seconds of video. These are alternatives, not a
total. It also publishes how fast each model uses credits, compared with Qwen3.7 Plus:

| Model ID | Credit use |
|---|---|
| `ling-3.2-air` | 0.2x |
| `deepseek-v4.1-flash-1017` | 0.5x off-peak, 1x peak |
| `ling-3.2-flash` | 0.8x |
| `qwen3.7-plus` | 1x |
| `minimax-m4` | 2.5x |
| `kimi-k2.7-code` | 3.35x |
| `glm-5.4` | 3.6x |
| `qwen4-max` | 4x |
| `kimi-k3.1-pro` | 8.1x |

The plan also covers GLM-5.3, Step 3.7 Flash, and image, video, speech and embedding models.

### Referral bonus

Until December 31, 2026 (Beijing time), a new user who enters someone's referral code within 24 hours of signing up gets 2,000 more
credits, valid for 30 days. The person who shared the code gets the same.

### Setup

The docs cover Codex (Responses API) and OpenCode. An Anthropic-style address, `https://maas-api.antdigital.com/anthropic`, appears
only in the examples for Xiaomi MiMo models, which are not on the plan's model list.
