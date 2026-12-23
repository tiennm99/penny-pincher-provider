---
name: Grok Build (Cursor)
url: https://grok.com/pricing
summary: The Cursor code editor under its new name, sold with Grok and X in one subscription
plans:
  - name: The X Subscription (Plus)
    url: https://docs.grok.com/x-subscription/pricing
    access: own-app
    tools: [cursor]
    models: [grok, other]
    training: opt-out
    catch: Only Grok and Composer models at fixed settings. No Claude or GPT, Auto, Cloud Agents or your own API keys.
    tiers:
      - name: Plus
        price: 8
        currency: USD
        quota: Base weekly usage pool, size not published
free:
  - kind: ongoing
    url: https://cursor.com/help/account-and-billing/pricing
    quota: Limited use, amount not published
    requires: [account, unknown]
    access: own-app
    models: [grok, other]
    training: opt-out
    catch: Only Grok and Composer models, and the limit is not published.
sources:
  - https://docs.grok.com/x-subscription/pricing
  - https://docs.grok.com/x-subscription/overview
  - https://cursor.com/help/account-and-billing/pricing
  - https://cursor.com/docs/models-and-pricing
  - https://cursor.com/data-use
checked: 2026-12-23
changes:
  - date: 2026-12-23
    kind: added
    note: Added to the list
---

Cursor is now called Grok Build. New customers buy The X Subscription; the old Cursor Pro plan at $20 a month is only for people
who already have it. Prices exclude tax. Plus costs $80 when paid yearly.

The weekly pool covers Grok 4.7, Grok 4.6, Grok 4.5 and Composer 2.5, and is shared between the editor and the Grok apps.
Paid plans also include X Premium benefits. Premium costs $30 a month for 4x the usage and adds Auto, Cloud Agents and
third-party models, which are paid separately at API list prices.

### Privacy

With Privacy Mode on, your code is not used for training. With it off, prompts and code may be used to train models. Turn it on
under Settings, General.
