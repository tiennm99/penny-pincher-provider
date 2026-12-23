---
name: dl.new
url: https://dl.new/pricing
summary: Flat monthly plans with a weekly token allowance on open models, usable in any coding agent
plans:
  - name: Lite
    access: any
    tools: [claude-code, codex, cline, opencode]
    models: [deepseek]
    catch: DeepSeek only. When the weekly allowance runs out, requests pause until Monday; there is no overage.
    tiers:
      - name: Lite
        price: 3
        currency: USD
        quota: 25M DeepSeek tokens a week (95.5% caching applied)
        limits: Resets Monday 00:00 UTC, no overage
  - name: Starter
    access: any
    tools: [claude-code, codex, cline, opencode]
    models: [deepseek, hunyuan, glm]
    catch: One weekly budget shared by DeepSeek, Hy4 and GLM at fixed rates, each with its own cap. No Kimi.
    tiers:
      - name: Starter
        price: 7
        currency: USD
        quota: 62M DeepSeek, or 100M Hy4, or 20M GLM tokens a week
        limits: Resets Monday 00:00 UTC, no overage
        promo: { price: 3.5, until: null, note: "50% off the first month" }
  - name: Plus and Max
    access: any
    tools: [claude-code, codex, cline, opencode]
    models: [deepseek, hunyuan, glm, kimi]
    catch: One weekly budget shared by DeepSeek, Hy4 and GLM at fixed rates; Kimi is a separate weekly allowance.
    tiers:
      - name: Plus
        price: 20
        currency: USD
        quota: 300M DeepSeek, or 450M Hy4, or 90M GLM tokens a week, plus 1.5M Kimi
        limits: Resets Monday 00:00 UTC, no overage
        promo: { price: 10, until: null, note: "50% off the first month" }
      - name: Max
        price: 60
        currency: USD
        quota: 1B DeepSeek, or 1.5B Hy4, or 300M GLM tokens a week, plus 4M Kimi
        limits: Resets Monday 00:00 UTC, no overage
        promo: { price: 30, until: null, note: "50% off the first month" }
  - name: Ultra Fast
    access: any
    tools: [claude-code, codex, cline, opencode]
    models: [deepseek]
    catch: DeepSeek only, served at up to 1,200 tokens a second. No first-month discount.
    tiers:
      - name: Ultra Fast Plus
        price: 60
        currency: USD
        quota: 120M DeepSeek tokens a week (95.5% caching applied)
        limits: Resets Monday 00:00 UTC, no overage
      - name: Ultra Fast Max
        price: 129
        currency: USD
        quota: 260M DeepSeek tokens a week (95.5% caching applied)
        limits: Resets Monday 00:00 UTC, no overage
      - name: Ultra Fast Pro
        price: 500
        currency: USD
        quota: 1B DeepSeek tokens a week (95.5% caching applied)
        limits: Resets Monday 00:00 UTC, no overage
free:
  - kind: ongoing
    url: https://dl.new/free
    quota: 10M DeepSeek tokens a week (95.5% caching applied)
    requires: [account, linked-account]
    access: any
    models: [deepseek]
    modelId: deepseek/deepseek-v4.1-flash-1214
    catch: Sign in with GitHub; the account must pass an age check, and it is one free account per person.
api:
  openai: https://api.dl.new/v1
  anthropic: https://api.dl.new/anthropic
sources:
  - https://dl.new/pricing
  - https://dl.new/free
  - https://dl.new/docs
  - https://api.dl.new/v1/plans
  - https://dl.new/llms.txt
checked: 2026-12-23
changes:
  - date: 2026-12-23
    kind: added
    note: Added to the list
---

Token figures are dl.new's own, in real tokens with 95.5% caching applied: cached input counts 2%, fresh input and output
count in full. All allowances reset Monday 00:00 UTC; at the limit requests pause until the reset, with no overage charges.

### Weekly budget on Starter, Plus and Max

DeepSeek, Hy4 and GLM share one weekly budget at fixed rates (DeepSeek 1×, Hy4 0.667×, GLM 3.33×), and each model also has
its own cap. Kimi K3.1 is a separate weekly allowance on Plus (1.5M) and Max (4M); Starter has no Kimi.

| Model | Starter | Plus | Max |
|---|---|---|---|
| DeepSeek V4.1 Flash | 62M | 300M | 1B |
| Hy4 Flash | 100M | 450M | 1.5B |
| GLM 5.3 Flash | 20M | 90M | 300M |
| Kimi K3.1 (on top) | none | 1.5M | 4M |

The 50% first-month offer applies to Starter, Plus and Max, not to Lite or Ultra Fast.

### Setup

`curl -fsSL https://dl.new | sh`, then `dl claude`, `dl codex`, `dl opencode`, `dl pi` or `dl t3`. Any other tool uses a
`dl_sk_` key with `https://api.dl.new/v1` (OpenAI-style) or `https://api.dl.new/anthropic` (Anthropic-style).

### Models

`deepseek/deepseek-v4.1-flash-1214`, `tencent/hy4-flash`, `z-ai/glm-5.3-flash`, `moonshotai/kimi-k3.1-pro`.

The installer and router are open source under Apache 2.0: https://github.com/directionally-local/installer
