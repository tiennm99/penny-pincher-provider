---
name: Nebius Token Factory
url: https://tokenfactory.nebius.com/
summary: European host for open models, with starter credit through its free AI Builder Program
free:
  - kind: trial
    url: https://dev.nebius.com/builders
    quota: $25 of Token Factory credit
    requires: [account, card]
    access: any
    models: [deepseek, glm, kimi, qwen, gpt-oss, nemotron]
    training: never
    catch: Once the credit is used up, your card is charged monthly or at a billing threshold, so watch your usage.
api:
  openai: https://api.tokenfactory.nebius.com/v1
sources:
  - https://dev.nebius.com/builders
  - https://docs.tokenfactory.nebius.com/other-capabilities/billing-new
  - https://docs.tokenfactory.nebius.com/llms-full.txt
  - https://docs.tokenfactory.nebius.com/model-deprecations-december-2026
  - https://docs.tokenfactory.nebius.com/legal/terms-of-service
checked: 2026-12-23
changes:
  - date: 2026-12-23
    kind: free
    note: The Builder Program now also gives $25 of AI Cloud credit for GPUs, with no card needed for that part
  - date: 2026-12-21
    kind: access
    note: MiniMax M3, Gemma 3 27B, GLM-5.2 and Hermes 4 405B were set to leave the serverless API
---

Formerly Nebius AI Studio. Join the Builder Program, verify your email and claim the credits you want. No separate sign-up
credit is documented. The credit is meant for learning and testing, and its expiry date is not stated.

Models shown on the site include GLM-5.4, Kimi K3.1 Pro and DeepSeek V4.1 Flash 1017. The terms say some models may need a paid
deposit and cannot be used with free credits, and that Nebius can change or withdraw free credits at any time.

### Card rule

Token Factory onboarding cannot be finished without a billing account, and that needs a bank card. The card is charged at the
start of a month if your balance is negative, or when it reaches the billing threshold.

### Also in the program

- $25 of Nebius AI Cloud credit for GPUs
- $25 of Tavily search credit
- $50 of Toloka evaluation credit
- A Nebius certification for $1

### Privacy

Nebius says it does not train on your content. By default it stores prompts and outputs to speed up inference; turn on Zero Data
Retention in your account settings to stop that.
