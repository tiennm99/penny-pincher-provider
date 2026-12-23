---
name: Fireworks AI
url: https://fireworks.ai/pricing
summary: Fast serverless hosting for open models, plus Nexus, a routed subscription for coding tools
plans:
  - name: Nexus
    url: https://docs.fireworks.ai/nexus/plans
    access: unknown
    tools: [claude-code, codex, cursor, opencode]
    models: [glm, kimi, deepseek]
    training: never
    catch: You cannot pick the open model. Pro and Team accept only the auto router, and the usage cap is not published.
    tiers:
      - name: Pro
        price: 8
        currency: USD
        quota: not published
        limits: Resets on a rolling window and monthly
      - name: Team
        price: 10
        currency: USD
        perSeat: true
        quota: not published
        limits: More usage per seat than Pro, up to 200 seats
free:
  - kind: trial
    url: https://docs.fireworks.ai/faq-new/billing-pricing/what-happens-when-i-finish-my-1-dollar-credit
    quota: $1 starter credit
    requires: [account]
    access: any
    models: [glm, kimi, deepseek, qwen, minimax, hunyuan, nemotron, other]
    catch: 10 requests a minute without a payment method. The account is suspended when the credit runs out.
api:
  openai: https://api.fireworks.ai/inference/v1
  anthropic: https://api.fireworks.ai/inference
sources:
  - https://fireworks.ai/pricing
  - https://docs.fireworks.ai/serverless/pricing
  - https://docs.fireworks.ai/faq-new/billing-pricing/what-happens-when-i-finish-my-1-dollar-credit
  - https://docs.fireworks.ai/guides/quotas_usage/account-quotas
  - https://docs.fireworks.ai/nexus/plans
  - https://docs.fireworks.ai/firepass
checked: 2026-12-23
changes:
  - date: 2026-12-23
    kind: added
    note: Nexus Pro and Team plans added to this entry
---

With a payment method and active credits, the account limit goes up to a maximum of 6,000 requests a minute. By default
Fireworks does not log or store prompts for open models. The Responses API is the exception: it keeps conversations for up to
30 days unless you send `store=False`.

### Serverless models

GLM 5.3 and 5.3 Flash, Kimi K3 and K3.1 Pro, DeepSeek V4.1 Flash, Qwen 3.8 Max and Qwen 4 Max, MiniMax M3, M3.1 Flash and M4,
HY4 Flash, Nemotron 3 Ultra and 3.5 Lightning, Muse Spark Open, Inkling 2 and others.

Spot costs 50% less than the normal price on selected models, with no availability guarantee. Flex is a slower, cheaper mode
offered on some GLM and DeepSeek models.

### Nexus

Nexus has its own account, keys and billing, separate from the Fireworks platform. The `auto` model chooses an open model for each
turn. It can also use Claude or GPT if you add your own subscription or API key, which is billed by that provider. When you
reach the included usage, Fireworks turns pause until the window resets. Naming an open model directly returns HTTP 403 on Pro
and Team.

### Fire Pass

Fire Pass, a pass for personal coding on Kimi K3 Fast, is not open to new subscriptions. Existing users can keep managing theirs.
