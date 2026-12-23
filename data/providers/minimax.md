---
name: MiniMax
url: https://www.minimax.io/m-plan
summary: One shared quota for MiniMax text, image, speech and video models, usable in most AI tools
plans:
  - name: M Plan
    access: ai-tools
    tools: [claude-code, codex, cursor, opencode]
    models: [minimax, deepseek]
    catch: Quota is shown only as a multiple of Go. Meant for interactive personal use, and downgrades are not supported.
    tiers:
      - name: Go
        price: 22
        currency: USD
        quota: 1× usage (base tier, no number published)
        limits: 5-hour and weekly windows
      - name: Explore
        price: 55
        currency: USD
        quota: 3× Go usage
        limits: 5-hour and weekly windows
      - name: Build
        price: 132
        currency: USD
        quota: 7.5× Go usage
        limits: 5-hour and weekly windows
      - name: Scale
        price: 200
        currency: USD
        quota: 11.5× Go usage
        limits: Weekly window only
api:
  openai: https://api.minimax.io/v1
  anthropic: https://api.minimax.io/anthropic
sources:
  - https://www.minimax.io/m-plan
  - https://platform.minimax.io/docs/m-plan/intro
  - https://platform.minimax.io/docs/m-plan/usage-rules
  - https://platform.minimax.io/docs/m-plan/faq
  - https://platform.minimax.io/docs/m-plan/off-peak-offer
checked: 2026-12-23
changes:
  - date: 2026-12-23
    kind: added
    note: New Scale tier at $200 a month with no 5-hour limit
  - date: 2026-12-23
    kind: access
    note: MiniMax M4 and DeepSeek V4.1 Flash are now in every M Plan tier
  - date: 2026-10-14
    kind: price
    note: The launch offer of 50% off the first month ended
---

M Plan replaced Token Plan for new buyers. Existing Token Plan subscribers can keep renewing at their old price. With annual
billing you pay for 10 months and get 2 free.

### What each tier includes

- **All tiers:** MiniMax M4, M3.1 Flash and DeepSeek V4.1 Flash, H3 Image, speech, web search and image understanding.
- **Explore and up:** also H3 video and H3 Image Highspeed.
- **Windows:** on Go, Explore and Build, M4, DeepSeek V4.1 Flash, image and video count only toward the weekly window. Other
  models use both windows.

### Extra usage and discounts

- **Credits:** $5 for 5,000, $25 for 25,000 or $100 for 100,000. They are valid one year, cover overflow, and also work without a
  plan.
- **MiniMax Code off-peak:** MiniMax language models use half the quota from 7:00 to 17:00 PST daily, in MiniMax Code only.
- **DeepSeek V4.1 Flash off-peak:** 50% off during DeepSeek's off-peak hours, in MiniMax Code or with a plan key.

### Setup

M Plan uses its own API key, which cannot be swapped with a pay-as-you-go key. Reaching the limit never charges your account
balance. Other documented tools: MiniMax Code, Pi, Hermes Agent and OpenClaw.
