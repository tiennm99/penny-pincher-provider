---
name: GitHub Copilot
url: https://github.com/features/copilot/plans
summary: Coding assistant for popular editors, the terminal and github.com, billed in monthly AI credits
plans:
  - name: Copilot
    access: own-app
    models: [claude, gpt, gemini, grok, kimi, other]
    training: opt-out
    catch: Part of each allowance is a "flex" amount that GitHub may change. Claude Opus and Fable need Pro+ or Max.
    tiers:
      - name: Pro
        price: 10
        currency: USD
        quota: 1,500 AI credits per month
        limits: Unlimited code completions
      - name: Pro+
        price: 39
        currency: USD
        quota: 7,000 AI credits per month
        limits: Unlimited code completions
      - name: Max
        price: 100
        currency: USD
        quota: 20,000 AI credits per month
        limits: Unlimited code completions
free:
  - kind: ongoing
    quota: 2,000 completions per month, plus a small AI credit allowance of unstated size
    requires: [account]
    access: own-app
    models: [claude, gpt]
    training: opt-out
    catch: Models are picked for you (auto selection only). Not for people who already get Copilot through an organization.
sources:
  - https://github.com/features/copilot/plans
  - https://docs.github.com/en/copilot/get-started/plans
  - https://docs.github.com/en/copilot/concepts/billing-and-usage/individuals/billing
  - https://docs.github.com/en/copilot/reference/ai-models/supported-models
checked: 2026-12-23
changes:
  - date: 2026-12-14
    kind: access
    note: Claude Haiku 4.5, Gemini 3.8 Flash, Gemini 4 Argon and Grok 4.6 were retired. Annual plans keep Haiku 4.5.
  - date: 2026-12-18
    kind: access
    note: Kimi K3 was retired from Copilot. Kimi K3.1 Pro is available on Pro, Pro+ and Max.
---

One AI credit is worth $0.01. Chat, agent mode, code review, the cloud agent and the CLI all use credits. Extra usage on paid
plans is billed at $0.01 per credit.

| Plan | Base credits | Flex credits | Total |
|---|---|---|---|
| Pro | 1,000 | 500 | 1,500 |
| Pro+ | 3,900 | 3,100 | 7,000 |
| Max | 10,000 | 10,000 | 20,000 |

### Models by plan

- **Pro:** Claude Haiku 5.5, Claude Sonnet 5, 5.5 and 5.6, GPT-5.3-Codex, GPT-5.6 Luna, GPT-6 Luna, GPT-6.1 Terra, Gemini 4
  Hydrogen, Gemini Helium, Grok 4.5 and 4.7, Kimi K3.1 Pro, MAI Code 2 and MAI Code 2 Flash.
- **Pro+ and Max:** add Claude Opus 5.5 and 5.6, Claude Fable 5.1 and 5.2, GPT-5.6 Sol, the GPT-6 Sol and Astra models, Gemini 4
  Carbon and Gemini 4 Neon.

### Discounts

- 30% off model costs in Copilot Fusion on paid plans, through December 31, 2026.
- 10% off model costs on paid plans when you use auto model selection in Copilot Chat or the cloud agent.

### Free access to more

Copilot Student is free for verified students, with unlimited completions, an AI credit allowance and auto model selection.
Verified teachers and maintainers of popular open-source projects may get Copilot Pro for free.

### Where it works

VS Code, Visual Studio, JetBrains, Neovim, Xcode, Eclipse, Zed, Raycast, Copilot CLI, the Copilot app and github.com.

GitHub may train on prompts, outputs and code snippets from individual accounts. Turn this off in the Copilot settings on
github.com.
