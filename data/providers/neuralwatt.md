---
name: Neuralwatt
url: https://neuralwatt.com/pricing
summary: Open models priced by the electricity each request uses, with plans that include a monthly amount
plans:
  - name: Neuralwatt
    access: any
    tools: [claude-code, codex, opencode]
    models: [deepseek, glm, kimi, qwen, mimo, gemma, other]
    training: never
    catch: The quota is energy, not tokens, so usage is hard to predict. Going over it spends your credit balance.
    tiers:
      - name: Basic
        price: 20
        currency: USD
        quota: 2.35 kWh of energy per month
        limits: 3 to 6 concurrent requests
      - name: Standard
        price: 50
        currency: USD
        quota: 6.25 kWh of energy per month
        limits: 5 to 10 concurrent requests
      - name: Pro
        price: 100
        currency: USD
        quota: 13.33 kWh of energy per month
        limits: 10 to 14 concurrent requests
      - name: Max
        price: 200
        currency: USD
        quota: 28.57 kWh of energy per month
        limits: 15 to 20 concurrent requests
free:
  - kind: trial
    url: https://docs.neuralwatt.com/quickstart
    quota: $5 of credit, valid 30 days
    requires: [account, card]
    access: any
    models: [deepseek, glm, kimi, qwen, mimo, gemma, other]
    modelId: glm-5.3
    training: never
    catch: The credit appears only after you add a payment method, and trial accounts run 2 requests at a time.
api:
  openai: https://api.neuralwatt.com/v1
  anthropic: https://api.neuralwatt.com
sources:
  - https://neuralwatt.com/pricing
  - https://docs.neuralwatt.com/quickstart
  - https://docs.neuralwatt.com/billing/account-levels
  - https://docs.neuralwatt.com/billing/faq
  - https://docs.neuralwatt.com/billing/daily-free-energy
  - https://neuralwatt.com/privacy
checked: 2026-12-23
changes:
  - date: 2026-12-23
    kind: added
    note: Added to the list
---

Pay as you go costs $10 per kWh. Plans lower that rate: $8.50 on Basic, $8 on Standard, $7.50 on Pro and $7 on Max, also for use
over the plan. Neuralwatt says Basic is worth around $63 a month at its listed token prices; that is its own estimate from typical
use. Outside the `-speed` models, energy pricing never charges more than the listed token price.

Unused energy does not roll over. Quarterly billing costs $55 for Basic and yearly costs $200. Every response reports its energy
and cost.

### Free energy promo

During promos, subscribers get free energy each day on selected models: 50 Wh on Basic, 100 Wh on Standard, 200 Wh on Pro and
500 Wh on Max, plus 50 Wh for subscribing to product emails. The current promo covers DeepSeek V4.1
Flash and GLM-5.3 Flash through March 31, 2027, with 50% more on UTC weekends. The pricing page also lists 100 Wh for pay as you
go, but the docs say accounts at the Trial and Paid levels get none.

### Models

`glm-5.3`, `glm-5.3-flash`, `kimi-k3.1-pro`, `deepseek-v4.1-flash`, `mimo-v2.6-pro`, `qwen-3.8-27b`, `qwen4-35b` and `gemma-4-31b`.
Names ending in `-flex` cost less but may wait for spare capacity.

### Privacy

Prompts and outputs are not used for training. They may stay in memory for up to 24 hours for multi-turn sessions.
