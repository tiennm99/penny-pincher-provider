---
name: Claude (Anthropic)
url: https://claude.com/pricing
summary: Anthropic's own plans for Claude, with the Claude Code agent included from Pro
plans:
  - name: Claude
    access: own-app
    tools: [claude-code]
    models: [claude]
    training: opt-out
    catch: Chats and Claude Code share the same 5-hour and weekly limits, whose sizes are not published. No API use.
    tiers:
      - name: Pro
        price: 20
        currency: USD
        quota: More than the free plan, size not published
        limits: 5-hour and weekly limits
sources:
  - https://claude.com/pricing
  - https://support.claude.com/en/articles/8325606-what-is-the-pro-plan
  - https://support.claude.com/en/articles/11145838-use-claude-code-with-your-pro-max-or-ultra-plan
  - https://privacy.claude.com/en/articles/10023580-is-my-data-used-for-model-training
checked: 2026-12-23
changes:
  - date: 2026-12-23
    kind: added
    note: Added to the list
---

Pro costs $200 when paid yearly ($17 a month). Prices differ by region. The free plan does not list Claude Code. Claude Code works
in the terminal and in VS Code, its forks and JetBrains IDEs.

Claude Fable is not included in Pro; you pay for it with usage credits. Max costs $100 a month for 5x the usage of Pro,
includes Fable and adds $100 a month in API credits.

### Privacy

Anthropic trains on chats and coding sessions from personal accounts only if you allow it in your privacy settings, or when a
conversation is flagged for a safety review.
