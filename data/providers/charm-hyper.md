---
name: Charm Hyper
url: https://hyper.charm.land
summary: Open coding models from the makers of Crush, with weekly credits and a router that picks a model
plans:
  - name: Shred
    access: any
    tools: [claude-code, codex, opencode, cursor, cline]
    models: [deepseek, glm, kimi, qwen, minimax, gemma, gpt-oss, other]
    training: yes
    catch: Prompts and outputs on these plans may train Charm's models. Prepaid credits are not used for training.
    tiers:
      - name: Diet
        price: 10
        currency: USD
        quota: 180 Hypercredits per week (about $9)
        limits: 100 Hypercredits per 5 hours, 2 concurrent requests
      - name: Classic
        price: 20
        currency: USD
        quota: 250 Hypercredits per week (about $12.50)
        limits: 150 Hypercredits per 5 hours, 3 concurrent requests
      - name: Energy
        price: 50
        currency: USD
        quota: 400 Hypercredits per week (about $20)
        limits: 250 Hypercredits per 5 hours, 4 concurrent requests
      - name: Nitro
        price: 100
        currency: USD
        quota: 690 Hypercredits per week (about $34.50)
        limits: 400 Hypercredits per 5 hours, 8 concurrent requests
      - name: Animal
        price: 200
        currency: USD
        quota: 1,200 Hypercredits per week (about $60)
        limits: 700 Hypercredits per 5 hours, 12 concurrent requests
api:
  openai: https://hyper.charm.land/v1
  anthropic: https://hyper.charm.land
sources:
  - https://hyper.charm.land/
  - https://hyper.charm.land/faq
  - https://hyper.charm.land/docs
  - https://hyper.charm.land/legal/privacy-policy
  - https://hyper.charm.land/legal/terms-of-service
checked: 2026-12-23
changes:
  - date: 2026-12-23
    kind: added
    note: Added to the list
---

One Hypercredit is worth 5 cents. Weekly credits refresh on Sunday at 00:00 UTC and do not roll over. Diet gives the most
usage per dollar. There is no free plan any more. Without a subscription you can buy prepaid credits from $5; they never expire
and have no concurrency limit.

Models include DeepSeek V4.1 Flash 1214, Kimi K3.1 Pro, Qwen4-Max, GLM-5.4, GLM-5.3 Flash,
Qwen3.8-Flash, MiniMax M3, Gemma 4 26B and gpt-oss-120b. Three Prism models
(`prism`, `prism-core`, `prism-flash`) choose a model for each request. The full list is at `GET /v1/models`, no key needed.

### Privacy

Shred plans have no zero data retention. Charm says it removes personal data and secrets before training and does not sell the
data. Buyers outside the United States must agree to training to get a Shred plan; withdrawing that consent stops the plan from
renewing. Business plans and prepaid credits are never used for training.
