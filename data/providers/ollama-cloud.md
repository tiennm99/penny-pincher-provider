---
name: Ollama Cloud
url: https://ollama.com/pricing
summary: Open models in Ollama's cloud, called by API key or through the Ollama app, with monthly credits
plans:
  - name: Ollama
    access: any
    tools: [claude-code, codex, opencode, cline]
    models: [deepseek, glm, kimi, minimax, mimo, hunyuan, gpt-oss, gemma, mistral, nemotron, other]
    training: never
    catch: Credits are spent at Ollama's token prices, do not roll over, and Pro runs only 3 requests at a time.
    tiers:
      - name: Pro
        price: 20
        currency: USD
        quota: $60 of usage credits per month
        limits: 3 concurrent requests
      - name: Max
        price: 100
        currency: USD
        quota: $300 of usage credits per month
        limits: 10 concurrent requests
api:
  openai: https://ollama.com/v1
  anthropic: https://ollama.com
sources:
  - https://ollama.com/pricing
  - https://docs.ollama.com/cloud
  - https://docs.ollama.com/api/openai-compatibility
  - https://docs.ollama.com/api/anthropic-compatibility
  - https://ollama.com/privacy
  - https://ollama.com/terms
checked: 2026-12-23
changes:
  - date: 2026-12-23
    kind: added
    note: Added to the list
---

Pro costs $200 when paid yearly ($16.67 a month). The $0 option is pay as you go: it includes no free cloud usage, only models you
run on your own computer. A Team plan costs $500 a month with $1,000 of credits.

There are no 5-hour or weekly limits. Included credits reset monthly on your subscription date, and you can buy more. Requests
over the concurrency limit wait in a queue and can be rejected when it is full.

### Prices per million tokens

| Model | Input | Cached input | Output |
|---|---|---|---|
| `glm-5.4`, `glm-5.3` | $1.40 | $0.26 | $4.40 |
| `kimi-k3.1-pro` | $2.00 | $0.20 | $10.00 |
| `deepseek-v4.1-flash` | $0.30 | $0.006 | $1.20 |
| `glm-5.3-flash` | $0.15 | $0.03 | $0.50 |
| `gpt-oss:120b` | $0.15 | $0.014 | $0.60 |

DeepSeek models cost half outside 12:00-18:00 UTC on weekdays and all weekend. "Larger pro models" need Pro or higher.

### Privacy

Ollama says prompts and responses are never logged or trained on, and that its hosting partners must keep no data. Models run
mainly in the United States, with some traffic in Europe.
