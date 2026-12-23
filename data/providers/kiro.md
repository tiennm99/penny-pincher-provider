---
name: Kiro
url: https://kiro.dev/pricing/
summary: AWS's agentic IDE and CLI, with a permanent free tier and monthly credit plans
plans:
  - name: Kiro
    access: own-app
    models: [claude, gpt, grok, kimi, deepseek, minimax, glm, qwen, other]
    training: opt-out
    catch: Sending requests through third-party harnesses such as OpenClaw is not allowed. Credits do not roll over.
    tiers:
      - name: Pro
        price: 20
        currency: USD
        quota: 1,000 credits per month
        promo: { price: 0, until: null, note: "First upgrade only: rest of the month free, plus 500 trial credits. Card needed." }
      - name: Pro+
        price: 40
        currency: USD
        quota: 2,000 credits per month
      - name: Pro Max
        price: 100
        currency: USD
        quota: 5,000 credits per month
      - name: Power
        price: 200
        currency: USD
        quota: 10,000 credits per month
free:
  - kind: ongoing
    quota: 50 credits per month
    requires: [account, unknown]
    access: own-app
    models: [claude, deepseek, minimax, glm, qwen]
    training: opt-out
    catch: Works only inside Kiro, with no API key. Prompts may be used for model training unless you opt out.
sources:
  - https://kiro.dev/pricing/
  - https://kiro.dev/docs/models/
  - https://kiro.dev/docs/billing/
  - https://kiro.dev/docs/cli/headless/
  - https://kiro.dev/docs/privacy-and-security/data-protection/
checked: 2026-12-23
changes:
  - date: 2026-11-01
    kind: price
    note: A first upgrade to Pro now gives the rest of the month free plus 500 trial credits to use within 12 months
---

Sign in with GitHub, Google or AWS Builder ID. Add-on credits cost $0.04 each, come in packs from $5 to $100, and expire after 12
months. If your first upgrade is to a bigger plan, the free Pro month still counts and you pay only the difference. Teams can buy pooled seats at $20 per seat with 500 credits each.

### Credit rates

Rates are relative to Auto (1.0×). Models marked "Free" also work on the free tier.

| Model | Rate | Free |
|---|---|---|
| Auto | 1.0× | Yes |
| Claude Sonnet 4.5 | 1.3× | Yes |
| Claude Haiku 4.5 | 0.4× | Yes |
| DeepSeek 3.2 | 0.25× | Yes |
| MiniMax M2.5 | 0.25× | Yes |
| MiniMax M2.1 | 0.15× | Yes |
| GLM-5 | 0.5× | Yes |
| Qwen3 Coder Next | 0.05× | Yes |
| Claude Opus 5.5 | 2.0× | No |
| Claude Sonnet 5.5 | 1.3× | No |
| Claude Haiku 5.5 | from 0.06× | No |
| GPT-5.6 Sol / Terra / Luna | from 4.4× / 2.2× / 0.6× | No |
| Grok 4.7 | from 2.7× | No |
| Kimi K3 | 2.4× | No |

### Where it works

Kiro IDE, CLI, web, mobile apps and ACP-compatible IDEs. Kiro Web needs a paid plan. Paid plans can also create an API key to run Kiro CLI in CI/CD.

Free and individual paid accounts are both opted in to content collection by default. Turn off "Content Collection for Service
Improvement" in settings.
