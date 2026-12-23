---
name: Token Harbor
url: https://tokenharbor.ai/pricing
summary: Small model gateway with cheap monthly passes and a few opt-in free models
plans:
  - name: Agent
    access: any
    tools: [claude-code, codex, cursor, cline, opencode]
    models: [deepseek, glm, qwen, minimax, gpt, claude, other]
    training: varies
    catch: Usage is released in quarters every 7 days and unused room is lost. The only Claude model is Haiku.
    tiers:
      - name: Agent
        price: 1.99
        currency: USD
        quota: $10 of model usage
        limits: $2.50 per 7 days
        promo:
          price: 0.99
          until: null
          note: First month only
  - name: Office
    access: any
    tools: [claude-code, codex, cursor, cline, opencode]
    models: [deepseek, glm, qwen, minimax, mimo, gpt, claude, gemini, grok, step, mistral, other]
    training: varies
    catch: Usage is released in quarters every 7 days and unused room is lost. The only Claude model is Haiku.
    tiers:
      - name: Office
        price: 9.99
        currency: USD
        quota: $35 of model usage
        limits: $8.75 per 7 days
  - name: Frontier
    access: any
    tools: [claude-code, codex, cursor, cline, opencode]
    models: [deepseek, glm, qwen, minimax, mimo, gpt, claude, gemini, grok, kimi, step, mistral, other]
    training: varies
    catch: Usage is released in quarters every 7 days and unused room is lost.
    tiers:
      - name: Frontier
        price: 99
        currency: USD
        quota: $180 of model usage
        limits: $45 per 7 days
free:
  - kind: ongoing
    url: https://tokenharbor.ai/faq
    quota: Rolling 7-day allowance of unpublished size, up to 60 requests a minute
    requires: [account]
    access: any
    models: [deepseek, mimo]
    modelId: deepseek-v4.1-flash:free
    training: yes
    catch: You must switch free models on. Staff may read free prompts, and some accounts get no free allowance.
api:
  openai: https://tokenharbor.ai/v1
  anthropic: https://tokenharbor.ai
sources:
  - https://tokenharbor.ai/pricing
  - https://tokenharbor.ai/docs/billing/subscription
  - https://tokenharbor.ai/faq
  - https://tokenharbor.ai/models
  - https://tokenharbor.ai/terms
checked: 2026-12-23
changes:
  - date: 2026-12-23
    kind: access
    note: Free TH-Rudder is limited to the Rudder.chat web app, so the free API models are DeepSeek and MiMo
---

### Passes

Passes renew by card unless you pick "Pay once". The Agent first-month price is for accounts that have not bought that Pass in
the last three months.

| Pass | Yearly price | With model boost | Pay-as-you-go discount |
|---|---|---|---|
| Agent | $18.90 first year, then $19.90 | Up to $20 a month | 5% |
| Office | $99.90 | Up to $70 a month | 10% |
| Frontier | $990 | Up to $360 a month | 15% |

- **Agent:** DeepSeek V4.1 Flash (1017, 1214 and Fast versions), GLM 5.3 Flash, MiniMax M3.1 Flash, Qwen3.8 Flash, Qwen4 35B A3B,
  GPT-6 Luna, Claude Haiku 5.5, Muse Ember.
- **Office:** adds Gemini 3.8 Flash, Grok 4.7, Qwen4 Max, GLM-5.4, DeepSeek V4 Pro, MiniMax M4, Step 5, MiMo V2.6 Pro and
  Mistral Large 4.
- **Frontier:** adds Claude Opus 5.6, Sonnet 5.6 and Fable 5.2, GPT-6.3 Astra, GPT-6.2 Sol, Gemini 4 and Kimi K3.1 Pro.

Boosted models count at a reduced rate: GLM 5.3 Flash and DeepSeek V4.1 Flash 1214 are at 2× now. When the allowance runs out,
calls pause unless you allow pay-as-you-go.

### Free models

Free API models are `deepseek-v4.1-flash:free` and `mimo-v2.6-flash:free`. Free accounts get 60 requests a minute and 1,800 an
hour, with no card needed. Paid accounts have no request limit. A Pass does not replace the free allowance.

### Privacy

Token Harbor does not train on prompts itself. While free models are on, it may keep those prompts and replies, and the
companies that serve them may train on them. On paid routes, the model providers follow their own terms.

### Regions

Not available in Mainland China, Hong Kong, Macau, Russia, Belarus, Iran, Cuba, Syria, North Korea, Myanmar, Afghanistan,
Venezuela, Crimea, Donetsk and Luhansk.
