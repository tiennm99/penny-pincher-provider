---
name: Experiential Labs
url: https://platform.experientiallabs.ai
summary: Open-source model gateway with a daily free allowance, rotating free promos and credit plans
plans:
  - name: Experiential
    url: https://docs.experientiallabs.ai/kb/plans-and-pricing
    access: any
    tools: [claude-code, codex, cursor, cline, opencode]
    models: [claude, gpt, gemini, grok, deepseek, glm, kimi, qwen, minimax, mimo, hunyuan, step, mistral, nemotron, llama, other]
    training: varies
    catch: Plan discounts and included models stop at the daily allowance; after that you pay list price from credits.
    tiers:
      - name: Pro
        price: 20
        currency: USD
        quota: 1,000 credits ($10 of usage)
        limits: 700 credits a day of discounted or included usage
      - name: Max
        price: 200
        currency: USD
        quota: 10,000 credits ($100 of usage)
        limits: 7,000 credits a day of discounted or included usage
      - name: Ultra
        price: 2000
        currency: USD
        quota: 100,000 credits ($1,000 of usage)
        limits: 70,000 credits a day of discounted or included usage
free:
  - name: Free core models
    kind: ongoing
    url: https://docs.experientiallabs.ai/kb/free-models
    quota: 1M tokens a day shared, 10 requests a minute per model
    requires: [account, card]
    access: any
    models: [gpt, deepseek, other]
    modelId: gpt-6-luna
    training: yes
    catch: Free accounts cannot turn off prompt storage, and stored content is de-identified, trained on and sold.
  - name: Free promo models
    kind: promo
    url: https://platform.experientiallabs.ai/models
    quota: Hourly and daily token windows, set per model
    requires: [account, card]
    access: any
    models: [claude, gpt, deepseek, qwen]
    training: yes
    catch: Promos rotate without a fixed end date, and some may ask for a real purchase first.
api:
  openai: https://api.experientiallabs.ai/v1
  anthropic: https://api.experientiallabs.ai
sources:
  - https://docs.experientiallabs.ai/kb/free-models
  - https://docs.experientiallabs.ai/kb/credits-and-billing
  - https://docs.experientiallabs.ai/kb/plans-and-pricing
  - https://docs.experientiallabs.ai/kb/data-controls
  - https://platform.experientiallabs.ai/models
  - https://www.experientiallabs.ai/privacy
checked: 2026-12-23
changes:
  - date: 2026-12-23
    kind: access
    note: Turning off prompt storage now needs a paid plan; free accounts are always in the data licensing program
  - date: 2026-12-23
    kind: free
    note: GPT-6.1 Terra and DeepSeek V4.1 Flash 1214 are free promos now; DeepSeek V4.1 Flash 1017 is paid again
---

### Card check

Free models need a verified card. It costs $1, either as a hold that is released or as a charge added to your balance. Any
purchase also counts. Without it, calls return `402 card_required`.

### Free core models

GPT-6 Luna, DeepSeek V4.1 Flash and Clef share 1M input plus output tokens a day, with 250,000 input tokens a minute each.
The day resets at 00:00 UTC. New free accounts stop there unless "Keep going on credits" is on.

### Free promo models on Dec 23, 2026

- GPT-6.1 Terra and Claude Haiku 5.5
- DeepSeek V4.1 Flash 1214 (normal, latest and uncensored), DeepSeek V4.1 Flash Uncensored, DeepSeek V4 Flash
- Qwen3.8 27B

Add `:free` to a promo model's name so a call is refused, never charged, once the allowance ends.

### Plans

Annual billing costs ten months of the base price. Extra credits cost $1 per 100. Paid plans can turn off prompt storage and
require providers that keep nothing. Your first purchase is matched 100% up to 2,500 credits ($25); the bonus expires after 90 days.

### Privacy

Joining the data licensing program is a condition of the free plan, and it is opt-in on paid plans. Do not send private code
from a free account. You can also require providers that do not train on API data, on every plan.
