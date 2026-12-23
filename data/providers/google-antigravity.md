---
name: Google Antigravity
url: https://antigravity.google/pricing
summary: Google's coding agent for desktop, terminal and IDEs, with a free weekly quota and a Google AI plan
plans:
  - name: Google AI Pro
    access: own-app
    models: [gemini, claude]
    training: opt-out
    catch: Works only inside Antigravity's own tools, and Google does not publish how much usage you get.
    tiers:
      - name: Pro
        price: 19.99
        currency: USD
        quota: Agent quota refreshed every 5 hours, size not published
        limits: Weekly limit also applies, size not published
free:
  - kind: ongoing
    url: https://antigravity.google/docs/plans
    quota: Agent quota refreshed weekly, size not published
    requires: [account, unknown]
    access: own-app
    models: [gemini]
    training: opt-out
    catch: Limits depend on Google's capacity, and people at Google may read your sessions unless you change the setting.
sources:
  - https://antigravity.google/pricing
  - https://antigravity.google/docs/plans
  - https://antigravity.google/docs/models
  - https://antigravity.google/terms
checked: 2026-12-23
changes:
  - date: 2026-12-23
    kind: added
    note: Added to the list
---

Antigravity runs as a desktop and mobile app, a CLI, IDE extensions and a Python SDK. Using its sign-in tokens in other tools, or
turning it into a model proxy, is against the terms. You can run its CLI in headless mode from your own scripts.

- **Free:** Gemini Helium and Gemini Hydrogen, plus unlimited Tab completions.
- **Google AI Pro:** adds Gemini Neon, Gemini Carbon, Orchestrator, Claude Sonnet 5.5 and Claude Opus 5.5.
- **Pro free trial:** lower quota, and no Claude or top Gemini models.
- **Google AI Ultra:** starts at $99.99 a month.

This is separate from the Gemini API. For API keys, see Google AI Studio.

### Privacy

Google uses your sessions to improve its products and machine learning, and reviewers may see them. You can change this in settings
and ask for deletion.
