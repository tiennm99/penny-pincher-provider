---
name: Volcengine Ark
url: https://www.volcengine.com/activity/codingplan
summary: ByteDance's mainland China plans for Doubao, GLM, DeepSeek and Kimi models in AI tools
plans:
  - name: Coding Plan
    access: ai-tools
    tools: [claude-code, codex, cursor, cline, opencode]
    models: [doubao, glm, deepseek, kimi]
    api:
      openai: https://ark.cn-beijing.volces.com/api/coding/v3
      anthropic: https://ark.cn-beijing.volces.com/api/coding
    training: yes
    catch: The terms let ByteDance store and train on personal plan prompts and outputs. Not for API calls or automation.
    mainlandChina: true
    tiers:
      - name: Lite
        price: 40
        currency: CNY
        quota: About 18,000 requests per month
        limits: About 1,200 requests per 5 hours, 9,000 per week
      - name: Pro
        price: 200
        currency: CNY
        quota: About 90,000 requests per month
        limits: About 6,000 requests per 5 hours, 45,000 per week
  - name: Agent Plan
    url: https://www.volcengine.com/docs/82379/2366394
    access: ai-tools
    tools: [claude-code, codex, cursor, cline, opencode]
    models: [doubao, glm, deepseek, kimi, minimax]
    api:
      openai: https://ark.cn-beijing.volces.com/api/plan/v3
      anthropic: https://ark.cn-beijing.volces.com/api/plan
    training: yes
    catch: The terms let ByteDance store and train on personal plan data. Small and Medium have no video generation.
    mainlandChina: true
    tiers:
      - name: Small
        price: 40
        currency: CNY
        quota: 20,000 AFP per month
        limits: 2,000 AFP per 5 hours, 7,000 per week
        promo:
          price: 9.9
          until: 2027-03-31
          note: First 2 months only, once per user. Limited slots. Ends 16:00 UTC that day.
      - name: Medium
        price: 200
        currency: CNY
        quota: 100,000 AFP per month
        limits: 10,000 AFP per 5 hours, 35,000 per week
        promo:
          price: 49.9
          until: 2027-03-31
          note: First 2 months only, once per user. Limited slots. Ends 16:00 UTC that day.
      - name: Large
        price: 500
        currency: CNY
        quota: 250,000 AFP per month
        limits: 25,000 AFP per 5 hours, 87,500 per week
      - name: Max
        price: 1000
        currency: CNY
        quota: 500,000 AFP per month
        limits: 50,000 AFP per 5 hours, 175,000 per week
sources:
  - https://www.volcengine.com/activity/codingplan
  - https://www.volcengine.com/docs/82379/1925114
  - https://www.volcengine.com/docs/82379/2165245
  - https://docs.volcengine.com/docs/ark/coding-plan-personal-new-user-promotion?lang=zh
  - https://www.volcengine.com/docs/82379/2366394
  - https://docs.volcengine.com/docs/ark/subscription-package-service-terms-conditions?lang=zh
checked: 2026-12-23
changes:
  - date: 2026-03-17
    kind: price
    note: The first-purchase offer for new Coding Plan users (¥9.9 Lite, ¥49.9 Pro) was suspended
---

This is the mainland China version of the BytePlus plans (火山引擎方舟), billed in CNY.

### Coding Plan

Three months cost ¥120 on Lite and ¥600 on Pro. Request counts are estimates based on Doubao Seed 2.0 Lite in Claude Code. When the
quota runs out you wait for the next window; your balance is not charged. The weekly limit resets on Monday.

**Models:** Auto, doubao-seed-evolving, doubao-seed-2.2-turbo, doubao-seed-2.1-pro and lite, doubao-seed-2.0-mini, coze-2.2-turbo,
glm-5.4, glm-5.3-flash, glm-5.3 (going offline soon), deepseek-v4.1-flash-1214 and economy, deepseek-v4-flash, deepseek-v4-pro,
kimi-k3.1-pro, kimi-k2.8-preview, plus an embedding model.

**Other tools:** TraeCode, Roo Code, Kilo Code, Pi, WorkBuddy, ZCode, OpenClaw, Hermes Agent and DeepSeek Harness.

### Agent Plan

Usage is counted in Agent Fuel Points (AFP). It adds MiniMax M4, image, speech and embedding models and a web-search harness,
with video on Large and Max. The Small and Medium discount is open to new and current users, shared across new purchases,
renewals and upgrades. Text and embedding models cannot be used for API calls.

| Tier | Quarterly auto-renewal | Yearly auto-renewal |
|---|---|---|
| Small | ¥116.4 | ¥456 |
| Medium | ¥582 | ¥2,280 |
| Large | ¥1,455 | ¥5,700 |
| Max | ¥2,910 | ¥11,400 |

These term discounts run until May 19, 2028.
