---
name: GonkaRouter
url: https://gonkarouter.io/pricing
summary: Gateway to open models on the decentralized Gonka network, with free tokens for new accounts
free:
  - kind: trial
    quota: 1M tokens for new users
    requires: [account]
    access: any
    models: [glm, deepseek, minimax]
    modelId: zai-org/GLM-5.3-Flash
    catch: Prompts are capped near 200K tokens. The privacy policy allows keeping inputs and outputs for a limited period.
api:
  openai: https://api.gonkarouter.io/v1
  anthropic: https://api.gonkarouter.io
sources:
  - https://gonkarouter.io/pricing
  - https://gonkarouter.io/docs
  - https://gonkarouter.io/models
  - https://gonkarouter.io/privacy-policy
  - https://gonkarouter.io/terms-of-service
checked: 2026-12-23
changes:
  - date: 2026-12-23
    kind: price
    note: The paid rate after the free tokens is now $0.0037 per 1M tokens, down from about $0.006
---

Sign in with email or Google; no credit card is needed. The free tokens are used before any paid balance.

After that, every model costs the same: **$0.0037 per 1M tokens**, input and output alike. The rate floats with the Gonka
network price. Top up by card, Alipay or USDT.

### Models

| Model ID | Published context |
|---|---|
| `zai-org/GLM-5.3-Flash` | 1M |
| `deepseek-ai/DeepSeek-V4-Flash-0731` | 1M |
| `MiniMaxAI/MiniMax-M2.7` | 192K |

In practice the gateway declines prompts above roughly 200K tokens on every model.

### Privacy

This is a young service on a decentralized network. Its privacy policy says API inputs and outputs may be kept for a limited
period for debugging, service improvement and security. It does not mention model training. Read it before sending private
code.
