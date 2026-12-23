---
name: EmpirioLabs AI
url: https://empiriolabs.ai/pricing
summary: Pay-as-you-go model gateway with three free GLM models and optional plans with weekly allowances
plans:
  - name: Subscription plans
    url: https://docs.empiriolabs.ai/plans
    access: any
    tools: [claude-code, codex, cursor, cline, opencode]
    models: [deepseek, glm, kimi, qwen, minimax, mimo, step, doubao, mistral, gemma, other]
    training: varies
    catch: Personal use only, no resale or sharing. Unused allowance does not roll over, and extra use bills to your credits.
    tiers:
      - name: Lite
        price: 19.9
        currency: USD
        quota: 12M standard + 1.5M premium tokens per week
        limits: 50 requests per minute (default account limit)
      - name: Pro
        price: 49.9
        currency: USD
        quota: 36M standard + 3M premium tokens per week
        limits: 50 requests per minute (default account limit)
      - name: Max
        price: 199.9
        currency: USD
        quota: 190M standard + 12M premium tokens per week
        limits: 50 requests per minute (default account limit)
free:
  - kind: ongoing
    quota: 50 requests and 2M tokens a minute (default account limit), no daily cap stated
    requires: [account, unknown]
    access: any
    models: [glm]
    modelId: glm-4-7-flash
    training: varies
    catch: Served by a third party (Z.ai), which handles your data under its own terms.
api:
  openai: https://api.empiriolabs.ai/v1
  anthropic: https://api.empiriolabs.ai
sources:
  - https://empiriolabs.ai/pricing
  - https://docs.empiriolabs.ai/plans
  - https://docs.empiriolabs.ai/rate-limits-api-keys
  - https://api.empiriolabs.ai/v1/models
  - https://empiriolabs.ai/policy/privacy-policy
  - https://empiriolabs.ai/policy/terms-of-service
checked: 2026-12-23
---

Run by EmpirioLabs.ai LLC (New Mexico, US).

### Free models

`glm-4-7-flash`, `glm-4-6v-flash` (vision) and `glm-4-5-flash` are free on input, output and cache. They never draw from a
plan's weekly allowance, and no plan is needed. The 50 requests a minute is shared by all keys on the account.

### Plans

| Plan | Weekly | Monthly | Yearly |
|---|---|---|---|
| Lite | $6.90 | $19.90 | $218.90 |
| Pro | $16.90 | $49.90 | $548.90 |
| Max | $64.90 | $199.90 | $2,198.90 |

Input and output tokens count the same. Each plan also has small weekly allowances for images, video, speech, OCR and search.

- **Standard pool:** DeepSeek V4.1 Flash, GLM 5.3 Flash, Qwen4 35B-A3B, MiniMax M3.1 Flash, MiMo V2.6 Flash and others.
- **Premium pool:** GLM 5.4, Kimi K3.1 Pro, MiniMax M4, Step 5, Qwen4 Max, DeepSeek V4 Pro, MiMo V2.6 Pro and others.

If a request is only partly covered, your credits must cover the rest, or it fails with a 402 error.

### Privacy

EmpirioLabs says it does not keep, sell or train on prompts and outputs. For third-party models the serving provider's own
terms apply, and some of those allow training.
