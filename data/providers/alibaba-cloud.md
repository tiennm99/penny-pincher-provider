---
name: Alibaba Cloud Model Studio
url: https://www.alibabacloud.com/help/en/model-studio/token-plan-personal-overview
referral:
  url: https://www.alibabacloud.com/campaign/benefits?referral_code=A92LU5
summary: Credit plans for Qwen, DeepSeek and GLM in AI tools, plus trial tokens for new API users
plans:
  - name: Token Plan Personal
    access: ai-tools
    tools: [claude-code, codex, cursor, cline, opencode]
    models: [qwen, deepseek, glm]
    api:
      openai: https://token-plan.ap-southeast-1.maas.aliyuncs.com/compatible-mode/v1
      anthropic: https://token-plan.ap-southeast-1.maas.aliyuncs.com/apps/anthropic
    catch: Interactive use in AI tools only, no scripts or app backends. No refunds or downgrades.
    tiers:
      - name: Lite
        price: 6
        currency: USD
        quota: 20,000 Credits per month
        limits: No weekly cap, 1-2 concurrent agents
        promo:
          price: 3
          until: 2026-12-31
          note: New users who never bought a Personal plan. Ends 16:00 UTC that day.
      - name: Essential
        price: 10
        currency: USD
        quota: 45,000 Credits per month
        limits: No weekly cap, 2-3 concurrent agents
        promo:
          price: 5
          until: 2026-12-31
          note: New users who never bought a Personal plan. Ends 16:00 UTC that day.
      - name: Standard
        price: 18
        currency: USD
        quota: 80,000 Credits per month
        limits: No weekly cap, 3-4 concurrent agents
      - name: Pro
        price: 43
        currency: USD
        quota: 200,000 Credits per month
        limits: No weekly cap, 6-8 concurrent agents
  - name: Token Plan Team
    url: https://www.alibabacloud.com/help/en/model-studio/token-plan-team-overview
    access: ai-tools
    tools: [claude-code, codex, cursor, cline, opencode]
    models: [qwen, deepseek, glm, kimi, minimax]
    api:
      openai: https://token-plan.ap-southeast-1.maas.aliyuncs.com/compatible-mode/v1
      anthropic: https://token-plan.ap-southeast-1.maas.aliyuncs.com/apps/anthropic
    training: never
    catch: Interactive use in AI tools only. A seat that has used any Credits cannot be refunded.
    tiers:
      - name: Standard
        price: 20
        currency: USD
        perSeat: true
        quota: 25,000 Credits per seat per month
      - name: Advanced
        price: 75
        currency: USD
        perSeat: true
        quota: 100,000 Credits per seat per month
      - name: Premium
        price: 180
        currency: USD
        perSeat: true
        quota: 250,000 Credits per seat per month
  - name: Coding Plan (legacy)
    url: https://www.alibabacloud.com/help/en/model-studio/coding-plan
    status: limited
    access: ai-tools
    tools: [claude-code, codex, cline, opencode, cursor]
    models: [qwen, kimi, glm, minimax]
    api:
      openai: https://coding-intl.dashscope.aliyuncs.com/v1
      anthropic: https://coding-intl.dashscope.aliyuncs.com/apps/anthropic
    catch: Limited slots, restocked daily at 00:00 UTC+8. No refunds, and only the listed model versions work.
    tiers:
      - name: Pro
        price: 50
        currency: USD
        quota: 90,000 requests per month
        limits: 6,000 requests per 5 hours, 45,000 per week
free:
  - kind: trial
    url: https://www.alibabacloud.com/help/en/model-studio/new-free-quota
    quota: Typically 1M tokens per model, valid 90 days
    requires: [account, unknown]
    access: any
    models: [qwen]
    modelId: qwen3.8-max
    api:
      openai: https://dashscope-intl.aliyuncs.com/compatible-mode/v1
    catch: Billing switches to pay-as-you-go after the quota unless you turn on Free Quota Only.
sources:
  - https://www.alibabacloud.com/help/en/model-studio/token-plan-personal-overview
  - https://www.alibabacloud.com/help/en/model-studio/token-plan-team-overview
  - https://www.alibabacloud.com/help/en/model-studio/coding-plan
  - https://www.alibabacloud.com/help/en/model-studio/new-free-quota
  - https://www.alibabacloud.com/help/en/model-studio/token-plan-permissions-and-usage
checked: 2026-12-23
changes:
  - date: 2026-11-09
    kind: quota
    note: Quotas rose on all four Token Plan Personal tiers, and the Pro list price dropped
  - date: 2026-09-22
    kind: quota
    note: Token Plan Personal dropped its weekly quota
  - date: 2026-04-13
    kind: ended
    note: Coding Plan Lite stopped renewals and upgrades, after closing to new buyers on Mar 20, 2026
---

Both Token Plans run in the Singapore region only, with models served globally. Keys start with `sk-sp-`. Token Plan, Coding Plan and pay-as-you-go keys and base URLs cannot be mixed.

### Token Plan models

- **Personal:** auto, qwen4-max, qwen4-35b-a3b, qwen3.8-max, qwen3.8-flash, qwen3.7-max, qwen3.7-plus, qwen3.6-flash,
  deepseek-v4.1-flash (also 1214 and 1017), deepseek-v4-pro (also 0813), deepseek-v4-flash-0731, glm-5.4, glm-5.3, glm-5.2.
  Also image (qwen-image-3.0-pro, wan2.7-image and image-pro), audio, and video (wan3.0-video, HappyHorse 1.1, HappyWan).
- **Team adds:** qwen3.6-plus, kimi-k3.1-pro, kimi-k2.7-code, kimi-k2.6, kimi-k2.5, glm-5.1, glm-5, MiniMax-M2.5.

Other supported tools include Qwen Code, Qoder, Grok Build, OpenClaw, Hermes Agent, TRAE, DeepSeek Harness and WorkBuddy, plus
tools that take a custom OpenAI or Anthropic base URL. Your account must pass identity verification, and each verified identity
can hold one Personal and one Team subscription.

### Discounts and extra Credits

- **DeepSeek off-peak:** 50% fewer Credits outside Mon-Fri 09:00-12:00 and 14:00-18:00 UTC+8, on both editions.
- **Night discount (Personal):** 60% off qwen3.8-max and qwen3.8-flash from 22:00 to 08:00 UTC+8.
- **Personal extra bundle:** $15 for 20,000 Credits, valid one month, up to 5 at a time. Needs an active plan.
- **Team shared pack:** $700 for 625,000 Credits, valid one month.

Image and video calls use far more Credits than text.

### Coding Plan (legacy)

Models, exact versions only: qwen3.7-plus, qwen3.6-plus, qwen3.5-plus, kimi-k2.5, glm-5, MiniMax-M2.5. As of Jun 5, 2026 it was
effectively impossible to buy; this has not been tested again.

### Free quota

- Singapore region only, real-time inference only. Batch, fine-tuning and deployment are not covered.
- Each model and each dated snapshot has its own quota. RAM users share the account's pool.
- The 90 days start at activation, model release or request approval, whichever is later.
- You must complete your account information before activating.
- **Free Quota Only** is off by default. Turn it on in the console to stop at zero instead of paying.
