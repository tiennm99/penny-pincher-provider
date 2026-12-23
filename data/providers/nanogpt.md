---
name: NanoGPT
url: https://nano-gpt.com/pricing
referral:
  url: https://nano-gpt.com/r/KRRRwQj4
  perk: 5% off eligible usage
summary: Pay-as-you-go gateway for most models, plus a flat plan for open models on the web and API
plans:
  - name: NanoGPT Pro
    access: any
    models: [glm, minimax, kimi, deepseek, mimo, qwen, hunyuan, nemotron, gpt-oss, gemma, llama, mistral, step, other]
    training: varies
    catch: Pro is for personal, non-commercial use. 20 models count double, and most closed models are billed from your balance.
    tiers:
      - name: Pro
        price: 12
        currency: USD
        quota: 60M input tokens per week, output free on included models
        limits: 100 images per day on 4 image models
api:
  openai: https://api.nano-gpt.com/api/v1
  anthropic: true
sources:
  - https://nano-gpt.com/pricing
  - https://nano-gpt.com/subscription
  - https://docs.nano-gpt.com/api-reference/endpoint/subscription-usage
  - https://nano-gpt.com/legal/privacy-policy
  - https://nano-gpt.com/legal/terms-of-service
checked: 2026-12-23
---

Pay-as-you-go use is generally at list prices. Pro adds 5% off eligible paid text models. The weekly allowance resets every
Monday at 00:00 UTC, and cached input counts in full. Closed models (Claude, GPT, Gemini, Grok), video, voice and web search
are billed from your balance. Choosing a specific provider also switches a request to pay-as-you-go.

The terms limit Pro to personal, non-commercial use by one person. Reselling, commercial products and apps that serve other
people need pay-as-you-go.

### Included models

GLM-5.4, 5.3 and 5.3-Flash, MiniMax M4 and M3.1 Flash, Kimi K2.6 and K2.7 Code, DeepSeek V4.1 Flash and V4 Pro, MiMo-V2.6-Pro
and Flash, Qwen3.8-27B and Flash, Tencent Hy4 and Hy4 Flash, Nemotron 3 Ultra, and many more.

**Double rate (20 models):** Amazon Ergo 1.0, DeepSeek Latest, DeepSeek V4 Pro (April preview and 0813), GLM-5, 5.1, 5.2, 5.4
and Latest, Kimi K2.7 Code, Kimi K3.1 Pro Abliterated, MiniMax M4 and Latest, and Tencent Hy4, thinking variants included.
GLM-5.3 and DeepSeek V4.1 Flash count once.

### API notes

- The OpenAI base URL also serves `/messages` and `/responses`.
- Use `https://api.nano-gpt.com/api/subscription/v1` to keep requests on the subscription only.

### Deposits and privacy

- First card deposit starts at $1, then $5. Crypto starts at $0.10.
- One free model is available on the web only, not through the API.
- NanoGPT says it does not train on your input or output. Upstream providers have their own terms, and a few have made no
  verified promise.
