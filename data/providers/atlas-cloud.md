---
name: Atlas Cloud
url: https://www.atlascloud.ai/coding-plan
summary: Third-party aggregator with a points-based coding plan for open models and full API access
plans:
  - name: Coding Plan
    access: any
    tools: [claude-code, codex, cursor, cline, opencode]
    models: [deepseek, glm, kimi, qwen, doubao]
    catch: A monthly cap also applies, but the page does not list it per tier. Unused weekly points do not roll over.
    tiers:
      - name: Starter
        price: 10
        currency: USD
        quota: 16.5M points per week
      - name: Lite
        price: 20
        currency: USD
        quota: 33M points per week
      - name: Plus
        price: 50
        currency: USD
        quota: 82.5M points per week
      - name: Max
        price: 100
        currency: USD
        quota: 165M points per week
      - name: Ultra
        price: 200
        currency: USD
        quota: 330M points per week
      - name: Enterprise
        price: 500
        currency: USD
        quota: 825M points per week
api:
  openai: https://api.atlascloud.ai/v1
  anthropic: https://api.atlascloud.ai
sources:
  - https://www.atlascloud.ai/coding-plan
  - https://www.atlascloud.ai/docs/coding-plan/quick-start
  - https://www.atlascloud.ai/docs/coding-plan/api
checked: 2026-12-23
---

Usage pauses when either the weekly or the monthly cap is reached. The weekly cap resets on Monday at 00:00 UTC. The monthly
total is cleared when the plan renews.

### Points and models

Points used = input tokens × input multiplier + output tokens × output multiplier. The plan has 16 models:

| Model ID | Input | Output | Cache read |
|---|---|---|---|
| `deepseek-ai/deepseek-v4.1-flash` | 0.500 | 1.980 | 0.050 |
| `deepseek-ai/deepseek-v4-pro-0813` | 2.180 | 6.530 | 0.220 |
| `deepseek-ai/deepseek-v4-pro` | 2.870 | 5.750 | 0.231 |
| `deepseek-ai/deepseek-v4-flash-0731` | 0.730 | 2.180 | 0.070 |
| `deepseek-ai/deepseek-v4-flash` | 0.730 | 2.180 | 0.070 |
| `zai-org/glm-5.3-flash` | 0.400 | 3.960 | 0.080 |
| `zai-org/glm-5.2` | 3.700 | 11.620 | 0.686 |
| `zai-org/glm-5.1` | 2.540 | 7.990 | 0.472 |
| `zai-org/glm-5` | 1.820 | 5.810 | 0.363 |
| `moonshotai/kimi-k2.7-code` | 1.720 | 7.260 | 0.345 |
| `moonshotai/kimi-k2.6` | 1.720 | 7.260 | 0.290 |
| `moonshotai/kimi-k2.5` | 1.090 | 5.450 | 0.182 |
| `qwen/qwen3.8-max` | 3.960 | 11.880 | 0.500 |
| `qwen/qwen3.6-plus` | 3.300 | 9.900 | 1.980 |
| `bytedance/doubao-seed-2.1-pro-260628` | 2.380 | 11.880 | 0.475 |
| `bytedance/doubao-seed-2.1-turbo-260628` | 1.190 | 5.940 | 0.238 |

### Pay-per-use packs

Packs are valid for 90 days: $99 for 280M points, $299 for 850M, $599 for 1,700M. When you hold a plan and a pack, the plan's
allowance is used first.

### Setup

Create a key with the "Coding Plan" scope. It is separate from pay-as-you-go keys and cannot call models outside the plan.
Payment is by Stripe only; account balance and promotional credit do not work. OpenClaw, Kilo Code, Roo Code and Trae also
work.
