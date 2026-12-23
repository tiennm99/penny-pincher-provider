---
name: Devin (Windsurf)
url: https://devin.ai/pricing
summary: Cognition's coding agent for desktop, terminal and cloud, with models from several labs
plans:
  - name: Devin
    access: own-app
    models: [claude, gpt, gemini, grok, deepseek, kimi, glm, other]
    training: opt-out
    catch: Works only in Devin's own apps, and Cognition does not publish how large the quota is.
    tiers:
      - name: Pro
        price: 20
        currency: USD
        quota: Daily and weekly usage quota, size not published
free:
  - kind: ongoing
    url: https://docs.devin.ai/admin/billing/self-serve
    quota: Light daily and weekly agent quota, size not published
    requires: [account, unknown]
    access: own-app
    models: [other]
    training: yes
    catch: Only some models are available, and only paid plans can opt out of training on your code.
sources:
  - https://devin.ai/pricing
  - https://docs.devin.ai/admin/billing/self-serve
  - https://docs.devin.ai/desktop/accounts/quota
  - https://docs.devin.ai/cli/models
  - https://cognition.com/legal/platform-terms-of-service
checked: 2026-12-23
changes:
  - date: 2026-12-23
    kind: added
    note: Added to the list
---

The Windsurf editor is now Devin Desktop, and its old pricing page leads to Devin's. One quota covers Devin Desktop, Devin CLI and
cloud sessions. The daily part is more than a seventh of the weekly one. Pro is billed monthly only.

- **Free:** also has unlimited Tab completions and inline edits. At a limit you wait for the next reset. The exact free models are
  shown only in the app.
- **Pro:** all models and cloud agents, a free SWE model, and extra usage at API prices. You can also connect an eligible ChatGPT
  plan to pay for GPT models.
- **Max:** $200 a month with a larger weekly quota and no daily limit.

### Privacy

The terms allow training on customer data. Paid subscribers can opt out, which also turns on zero data retention with the model
providers.
