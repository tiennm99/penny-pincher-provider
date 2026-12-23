---
name: Synthetic
url: https://synthetic.new/pricing
referral:
  url: https://synthetic.new/?referral=CNBFyw28zF0dZoj
  perk: $10 subscription credit on Standard or higher, or $3 on Go. Does not stack with other offers.
summary: Privacy-first open models with one weekly credit limit that refills steadily
plans:
  - name: Synthetic
    access: unknown
    tools: [claude-code, opencode]
    models: [kimi, glm, deepseek, qwen, gpt-oss, other]
    training: never
    catch: The weekly credit limit itself is not published, only estimates of monthly tokens per model.
    tiers:
      - name: Go
        price: 9
        currency: USD
        quota: not published
        limits: One weekly credit limit, 2% refills every 202 minutes
      - name: Standard
        price: 30
        currency: USD
        quota: not published
        limits: One weekly credit limit, 2% refills every 202 minutes
      - name: Big
        price: 90
        currency: USD
        quota: not published
        limits: One weekly credit limit, 2% refills every 202 minutes
      - name: Bigger
        price: 300
        currency: USD
        quota: not published
        limits: One weekly credit limit, 2% refills every 202 minutes
api:
  openai: https://api.synthetic.new/openai/v1
  anthropic: https://api.synthetic.new/anthropic/v1
sources:
  - https://synthetic.new/pricing
  - https://synthetic.new/rate-limits
  - https://synthetic.new/policies/terms-of-service
  - https://dev.synthetic.new/docs/api/overview
  - https://api.synthetic.new/openai/v1/models
checked: 2026-12-23
changes:
  - date: 2026-12-23
    kind: access
    note: Amazon Ergo and Inkling 2 Mini joined in beta, and DeepSeek V4.1 Flash moved to the 1214 version
---

Models draw credits at discounted rates, so cheaper models stretch the limit further. There are no 5-hour or monthly limits.
Extra usage is billed at API prices.

### Estimated tokens per month

These are Synthetic's own estimates for using one model only.

| Model | Go | Standard | Big | Bigger |
|---|---|---|---|---|
| gpt-oss-120b, GLM-4.7-Flash | 2.20B | 7.32B | 22B | 73.2B |
| Inkling 2 Mini | 1.03B | 3.45B | 10.3B | 34.5B |
| DeepSeek V4.1 Flash 1214 | 811M | 2.70B | 8.11B | 27B |
| GLM-5.3-Flash | 305M | 1.02B | 3.05B | 10.2B |
| Amazon Ergo | 118M | 395M | 1.18B | 3.95B |
| Qwen3.8-27B | 117M | 391M | 1.17B | 3.91B |
| GLM-5.3 | 74.4M | 248M | 744M | 2.48B |
| Kimi K3.1 Pro | 47.2M | 157M | 472M | 1.57B |

### Plan extras

- **Standard and up:** one free usage reset, available again 30 days after you use it.
- **Big and Bigger:** Fast mode (up to 2× speed at 2× credits) and Infinite mode (slow, never counts against the limit,
  DeepSeek V4.1 Flash only). Both are in beta.

### Models

`hf:moonshotai/Kimi-K3.1-Pro`, `hf:zai-org/GLM-5.3` (beta), `hf:zai-org/GLM-5.3-Flash`, `hf:zai-org/GLM-4.7-Flash`,
`hf:deepseek-ai/DeepSeek-V4.1-Flash-1214`, `hf:Qwen/Qwen3.8-27B`, `hf:openai/gpt-oss-120b`, `hf:Amazon-FMR/Ergo` (beta),
`hf:thinkingmachines/Inkling-2-Mini` (beta).

Aliases such as `syn:large:text` and `syn:small:text` always point to the current recommended model.

### Setup and privacy

There are guides for Claude Code, Crush, OpenCode, GitHub Copilot, OpenClaw, Xcode and Octofriend. The terms say prompts and
completions are not used to train or improve any model.
