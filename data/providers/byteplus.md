---
name: BytePlus ModelArk
url: https://www.byteplus.com/en/activity/codingplan
summary: ByteDance's international plans for Seed, GLM and DeepSeek models in AI coding tools
plans:
  - name: Coding Plan
    access: ai-tools
    tools: [claude-code, codex, cursor, cline, opencode]
    models: [doubao, glm, deepseek]
    api:
      openai: https://ark.ap-southeast.bytepluses.com/api/coding/v3
      anthropic: https://ark.ap-southeast.bytepluses.com/api/coding
    training: opt-out
    catch: Not for API calls. Request counts are estimates, and one prompt often uses several requests.
    tiers:
      - name: Lite
        price: 10
        currency: USD
        quota: About 24,000 requests per month
        limits: About 1,900 requests per 5 hours, 12,000 per week
      - name: Pro
        price: 50
        currency: USD
        quota: About 120,000 requests per month
        limits: About 9,500 requests per 5 hours, 60,000 per week
  - name: Agent Plan
    url: https://docs.byteplus.com/en/docs/modelark/agent-plan-personal-plan-overview
    access: ai-tools
    tools: [claude-code, codex, cursor, cline, opencode]
    models: [doubao, glm, deepseek]
    api:
      openai: https://ark.ap-southeast.bytepluses.com/api/plan/v3
      anthropic: https://ark.ap-southeast.bytepluses.com/api/plan
    training: opt-out
    catch: Text models work only in AI tools. Small and Medium do not include video generation.
    tiers:
      - name: Small
        price: 10
        currency: USD
        quota: 10,000 AFP per month
        limits: 1,000 AFP per 5 hours, 3,500 per week
      - name: Medium
        price: 50
        currency: USD
        quota: 50,000 AFP per month
        limits: 5,000 AFP per 5 hours, 17,500 per week
      - name: Large
        price: 150
        currency: USD
        quota: 150,000 AFP per month
        limits: 15,000 AFP per 5 hours, 52,500 per week
      - name: Max
        price: 500
        currency: USD
        quota: 500,000 AFP per month
        limits: 50,000 AFP per 5 hours, 175,000 per week
sources:
  - https://www.byteplus.com/en/activity/codingplan
  - https://docs.byteplus.com/en/docs/ModelArk/1925114
  - https://docs.byteplus.com/en/docs/modelark/model-pricing
  - https://docs.byteplus.com/en/docs/ModelArk/1928265
  - https://docs.byteplus.com/en/docs/modelark/agent-plan-personal-plan-overview
  - https://docs.byteplus.com/en/docs/ModelArk/2278469
checked: 2026-12-23
changes:
  - date: 2026-03-17
    kind: price
    note: The first-purchase offer for new Coding Plan users ($5 Lite, $25 Pro) was suspended
---

### Coding Plan

Three months cost $30 on Lite and $150 on Pro, the same as paying monthly. When the quota runs out you wait for the next
window; your balance is not charged. The weekly limit resets on Monday.

**Models:** Auto, Dola-Seed-2.0-Pro, Lite and Code, GLM-5.2, GLM-5.3-Flash, DeepSeek-V4.1-Flash-1214, DeepSeek-V4-Pro and Flash,
plus an embedding model. The GLM and DeepSeek models have 1M context. DeepSeek-V4-Pro uses the quota quickly. Set the model to
`ark-code-latest` to switch models from the console.

**Other tools:** Roo Code, Kilo Code, OpenClaw, TraeCode and Hermes Agent.

Use only the plan's base URLs. Any other ModelArk URL is billed as normal API use.

### Agent Plan

Usage is counted in Agent Fuel Points (AFP). It covers text models (Dola-Seed-2.1-turbo, Seed-2.0-Lite and Mini, GLM-5.4,
DeepSeek-V4.1-Flash-1214 and economy, DeepSeek-V4-Pro), image models and tool harnesses, with video on Large and Max. Pay-as-you-go
overage is optional. Image, video and harness use has no 5-hour or weekly limit, but some of it has a daily one.

### Training and refunds

Individual plans come with a Data Authorization Agreement that lets BytePlus train on your prompts and outputs. The plan terms say
accepting it is your choice, and that you can refuse it, or withdraw later by contacting BytePlus, without losing the plan. The
older Coding Plan offer page describes the authorization as part of the subscription, so check what you accept at checkout.

Neither plan can be refunded or downgraded.
