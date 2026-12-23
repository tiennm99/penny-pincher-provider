---
name: Z.ai
url: https://z.ai/subscribe
referral:
  url: https://z.ai/subscribe?ic=PLKIAYEIPW
summary: GLM Coding Plan for agent tools, plus free GLM Flash models on the API
plans:
  - name: GLM Coding Plan
    access: ai-tools
    tools: [claude-code, codex, opencode, cursor, cline]
    models: [glm]
    api:
      openai: https://api.z.ai/api/coding/paas/v4
      anthropic: https://api.z.ai/api/anthropic
    catch: Works only in officially supported tools, not your own apps or SDK calls. No refunds.
    tiers:
      - name: Lite
        price: 18
        currency: USD
        quota: 10,000 Credits per week
        limits: 2,000 Credits per 5 hours
      - name: Pro
        price: 80
        currency: USD
        quota: 60,000 Credits per week
        limits: 12,000 Credits per 5 hours
      - name: Max
        price: 168
        currency: USD
        quota: 140,000 Credits per week
        limits: 28,000 Credits per 5 hours
free:
  - kind: ongoing
    url: https://docs.z.ai/guides/overview/pricing
    quota: not published
    requires: [account, unknown]
    access: any
    models: [glm]
    modelId: glm-4.7-flash
    api:
      openai: https://api.z.ai/api/paas/v4
    training: never
    catch: Rate and concurrency limits are shown only in the console.
sources:
  - https://z.ai/subscribe
  - https://docs.z.ai/devpack/overview
  - https://docs.z.ai/devpack/usage-policy
  - https://docs.z.ai/devpack/tool/others
  - https://docs.z.ai/guides/overview/pricing
  - https://docs.z.ai/legal-agreement/privacy-policy
checked: 2026-12-23
changes:
  - date: 2026-12-23
    kind: access
    note: GLM-5.4 is now included in every GLM Coding Plan tier
  - date: 2026-10-16
    kind: access
    note: New keys draw plan quota only when made under API Keys, Personal Coding Plan
  - date: 2026-07-30
    kind: quota
    note: GLM Coding Plan moved to credit-based quotas
---

Quarterly billing saves 20% and yearly billing 30%, so yearly works out at $12.60, $56 and $117.60 a month.

### Models and credit rates

All tiers include GLM-5.4, GLM-5.3 and GLM-5.3-Flash, plus Vision, Web Search, Web Reader and Zread MCP. Credits used are the
tokens times these rates, divided by 10,000:

| Model | Input | Cached input | Output |
|---|---|---|---|
| GLM-5.4 | 4.6 | 1.1 | 16 |
| GLM-5.3 | 6.9 | 1.7 | 24 |
| GLM-5.3-Flash | 2.3 | 0.56 | 8 |

- **Off-peak:** usage outside Mon-Fri 14:00-18:00 UTC+8 costs 50% fewer Credits.
- **GLM-5.3-Flash at half rate:** Nov 24 to Dec 24, 2026.
- **Credits Pack:** 10,000, 30,000 or 70,000 extra Credits, valid 2 months, up to 3 packs a month. Needs an active plan.
- A Team Plan is sold separately.

### Setup

- For keys created from Oct 16, 2026, only a key made under **API Keys → Personal Coding Plan** draws plan quota. A Standard
  key is billed pay-as-you-go. Older keys on plan accounts keep working as "Compatible".
- Codex and other Responses API tools use `https://api.z.ai/api/v1`.
- Other supported tools: ZCode, Pi, TRAE, Qoder, Droid, Kilo Code, Roo Code, Crush, Goose, Eigent, AutoClaw, OpenClaw, Hermes
  Agent and SillyTavern. General agents such as OpenClaw may be rate limited under load.

### Free Flash models

GLM-4.7-Flash and GLM-4.5-Flash (text) and GLM-4.6V-Flash (vision) are free for input, cached input and output. This is the
international platform, so no mainland China ID is needed. API content is not used for training except for safety, abuse
prevention, or feedback and support requests you send.
