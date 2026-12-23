---
name: Meta Muse Code
url: https://developer.meta.com/ai/products/muse-code/
summary: Meta's coding agent for the terminal, with low-cost monthly plans for its Muse models
plans:
  - name: Muse Code
    access: own-app
    models: [other]
    training: opt-out
    catch: Works only in the Muse Code CLI, and Meta trains on your code unless you turn Contributor mode off.
    tiers:
      - name: Everyday Usage
        price: 5
        currency: USD
        quota: 10-50 prompts every 5 hours
        limits: A weekly allowance also applies, size not published
      - name: High Usage
        price: 15
        currency: USD
        quota: 5x the Everyday Usage plan
        limits: 5-hour and weekly allowances
      - name: Power Usage
        price: 50
        currency: USD
        quota: 20x the Everyday Usage plan
        limits: 5-hour and weekly allowances
      - name: Maximum Usage
        price: 200
        currency: USD
        quota: 80x the Everyday Usage plan
        limits: 5-hour and weekly allowances
sources:
  - https://developer.meta.com/ai/products/muse-code/
  - https://dev.meta.ai/docs/muse-code/subscriptions
  - https://dev.meta.ai/docs/muse-code
  - https://dev.meta.ai/docs/pricing-rate-limits
checked: 2026-12-23
changes:
  - date: 2026-12-23
    kind: added
    note: Added to the list
---

You need a Meta Account and must be an adult. Meta says plans and benefits may differ by region and shows them before you
subscribe. All plans include Muse Ember, Muse Spark, Muse Wonder and Muse Image. Muse Wonder Full needs Power Usage or higher.
The CLI runs on macOS, Linux and Windows.

At a limit you wait or upgrade. Other API keys on the same account are billed per token, not from the plan.

### Contributor mode

It is on by default for subscribers. You get more usage, and Meta may use your prompts, code and files to train future models.
Turn it off in `/settings` or with `--contributor-mode off`. The setting is saved per computer, so check it on each one.
