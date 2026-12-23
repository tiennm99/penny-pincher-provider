---
name: Kilo Code
url: https://kilo.ai/gateway
referral:
  url: https://share.kilo.ai/mzbaajiR
  perk: 50% Kilo Pass credit bonus when you subscribe to a monthly Kilo Pass
summary: Open-source coding agent for VS Code, JetBrains, desktop and CLI, with its own model gateway
plans:
  - name: Kilo Pass
    url: https://kilo.ai/pricing/kilo-pass
    access: any
    models: [claude, gpt, gemini, grok, deepseek, glm, kimi, qwen, minimax, mimo, hunyuan, step, mistral, other]
    training: varies
    catch: Bonus credits unlock after the paid ones are used and expire at the end of each month.
    tiers:
      - name: Starter
        price: 19
        currency: USD
        quota: $19 of credits, up to $26.60 with bonus
      - name: Pro
        price: 49
        currency: USD
        quota: $49 of credits, up to $68.60 with bonus
      - name: Expert
        price: 199
        currency: USD
        quota: $199 of credits, up to $278.60 with bonus
free:
  - kind: ongoing
    url: https://kilo.ai/docs/getting-started/using-kilo-for-free
    quota: not published
    requires: [none]
    access: any
    models: [nemotron, other]
    modelId: kilo-auto/free
    training: yes
    catch: One shared allowance per account, or per IP without a login. Do not send private data.
api:
  openai: https://ai-gateway.kilo.ai/api/v1
  anthropic: https://ai-gateway.kilo.ai/api
sources:
  - https://kilo.ai/pricing/kilo-pass
  - https://kilo.ai/docs/gateway/usage-and-billing
  - https://kilo.ai/docs/gateway/models-and-providers
  - https://kilo.ai/docs/gateway/authentication
  - https://ai-gateway.kilo.ai/api/v1/models
checked: 2026-12-23
changes:
  - date: 2026-12-23
    kind: quota
    note: The docs no longer give a number for the free limit (it was 200 requests an hour per IP)
  - date: 2026-12-23
    kind: price
    note: The 5% processing fee on credit purchases is not being charged at the moment
---

Kilo was acquired by Anaconda. Credits are billed at provider list prices with no markup, and your own provider keys (BYOK) work
with no Kilo charge.

### Kilo Pass bonus

- **Monthly plans:** 10% extra in month 1, 50% in month 2, then up to 40% as your streak grows.
- **Annual plans:** 50% extra every month. Pro is $588 a year.
- Paid credits last one year from issue. Paid models have no daily, weekly or monthly limit while you have credits.

### Free models

The `kilo-auto/free` router picks one per session. Signed-out requests work for free models only.

- NVIDIA: `nvidia/nemotron-3-ultra-550b-a55b:free`, `nvidia/nemotron-3.5-super-vl:free`, `nvidia/nemotron-3.5-lightning:free`,
  `nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free`
- Others: `prime-intellect/intellect-4:free`, `upstage/solar-mini-4-5-free`, `recursive/flint-v1.1:free`,
  `reflection/beam-contributor`, `stealth/glyph-cluster`, `scaledown/toolcall:free`, `particle-ai/particle-1:free`,
  `liquid/lfm-3-1.7b:free`

Kilo's model list flags every one of these as possibly training on your prompts. NVIDIA's free endpoints also log use under
their trial terms.

### Setup tip

Background tasks such as session titles use a small model that costs credits. Set `small_model` to a free model to avoid that.
