---
name: Kimi Code
url: https://www.kimi.com/code
referral:
  url: https://kimi-bot.com/activities/viral-referral/share?scenario=subscribe&from=share_poster&invitation_code=C8CJ6F
  perk: A guaranteed benefit, up to 1-Year Membership Credits
summary: Coding benefit of a Kimi membership, for its own app, CLI and VS Code plus other coding tools
plans:
  - name: Kimi membership
    access: ai-tools
    tools: [claude-code, codex, opencode]
    models: [kimi]
    api:
      openai: https://api.kimi.ai/coding/v1
      anthropic: https://api.kimi.ai/coding/
    catch: Personal interactive use only, no scripted batches. The quota is shared with Kimi on the web.
    tiers:
      - name: Plus
        price: 19
        currency: USD
        quota: not published
        limits: Rolling 5-hour window plus a monthly total
      - name: Pro
        price: 39
        currency: USD
        quota: 2× agent credits
        limits: Rolling 5-hour window plus a monthly total
      - name: Max
        price: 99
        currency: USD
        quota: 5× agent credits
        limits: Rolling 5-hour window plus a monthly total
      - name: Ultra
        price: 199
        currency: USD
        quota: 10× agent credits
        limits: Rolling 5-hour window plus a monthly total
sources:
  - https://www.kimi.com/membership/pricing
  - https://www.kimi.com/code/docs/en/
  - https://www.kimi.com/code/docs/en/kimi-code/membership.html
  - https://www.kimi.com/code/docs/en/kimi-code/community-guidelines.html
checked: 2026-12-23
changes:
  - date: 2026-12-21
    kind: access
    note: K3.2 Flash is available in Kimi Code on Plus and above
---

Kimi Code comes with a Kimi membership. New members have no weekly cap; legacy plans keep theirs. Annual billing saves up to
$480 a year.

### CNY prices

Seen on Nov 20, 2026: Go ¥49 (no Kimi Code), Plus ¥99, Pro ¥199, Max ¥699 and Ultra ¥1,399 a month, with annual billing saving
up to ¥3,360 a year. The page read on Dec 23, 2026 showed USD only.

### Models

| Model ID | Model | Tier |
|---|---|---|
| `k3.2-flash` | K3.2 Flash, up to 1M context | Plus and above |
| `k3.1-pro` | K3.1 Pro, thinking only | Plus and above, 1M context on Pro and above |
| `k3.1-pro-highspeed` | 2-3× the speed at about 2× the quota | Pro and above |
| `kimi-for-coding` | K2.8 Preview, up to 1M context | Plus and above |
| `kimi-for-coding-highspeed` | K2.7 Code HighSpeed | Pro and above |
| `k3`, `k3-256k` | K3, retiring soon | Plus and above |

### Extra Usage

An optional balance that takes over when the quota runs out. Top-ups start at ¥25 and do not expire. You need an active
subscription to top up.

### Setup

- Mainland China uses `https://api.kimi.com/coding/v1` (OpenAI) and `https://api.kimi.com/coding/` (Anthropic).
- Up to 5 API keys. Hermes Agent also has a setup guide.
- Keep the tool's real User-Agent. Changing it is a violation and can suspend your benefits.
- For your own products, use the separate pay-as-you-go Kimi Platform at `platform.moonshot.ai`.
