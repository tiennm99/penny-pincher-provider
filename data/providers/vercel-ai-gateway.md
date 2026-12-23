---
name: Vercel AI Gateway
url: https://vercel.com/docs/ai-gateway
summary: One endpoint for many providers at list price, with a cheap open-model pass and a monthly free credit
plans:
  - name: Token Pass
    url: https://vercel.com/docs/ai-gateway/token-pass
    access: any
    tools: [claude-code, codex, cline, opencode]
    models: [glm, kimi, deepseek, other]
    training: never
    catch: The full allowance applies to GLM 5.3 only. After it runs out, normal keys spend your gateway credits.
    tiers:
      - name: Token Pass
        price: 5
        currency: USD
        quota: Up to $100 of list-price usage
        limits: 20% of the monthly allowance per 5 hours
      - name: Token Pass Plus
        price: 20
        currency: USD
        quota: Up to $200 of list-price usage
        limits: No 5-hour window
free:
  - kind: ongoing
    url: https://vercel.com/docs/ai-gateway/pricing
    quota: $5 of credit a month
    requires: [account, card]
    access: any
    models: [other]
    training: varies
    catch: Only eligible models, with lower rate limits. Buying credits ends the monthly free credit.
api:
  openai: https://ai-gateway.vercel.sh/v1
  anthropic: https://ai-gateway.vercel.sh
sources:
  - https://vercel.com/docs/ai-gateway/pricing
  - https://vercel.com/docs/ai-gateway/token-pass
  - https://vercel.com/docs/ai-gateway/getting-started
  - https://vercel.com/docs/ai-gateway/rate-limits
  - https://vercel.com/docs/ai-gateway/faq
  - https://ai-gateway.vercel.sh/v1/models
checked: 2026-12-23
changes:
  - date: 2026-12-23
    kind: added
    note: Token Pass and Token Pass Plus added to this entry
---

### Token Pass allowance by model

The price is per team, not per user. All featured models share one monthly allowance. This is how much list-price usage it covers
if you spend it all on one model:

| Model | Token Pass | Token Pass Plus |
|---|---|---|
| GLM 5.3 | $100 | $200 |
| DeepSeek V4.1 Flash (also 1017 and 1214) | $50 | $100 |
| Kimi K3, Kimi K3.1 Pro | $25 | $50 |
| GLM 5.3 Flash | $25 | $50 |
| Amazon Ergo 1.0 | $25 | $50 |

- Unused allowance does not roll over. The first month is prorated, for both price and allowance.
- To avoid extra charges, create an API key with "Restrict to Token Pass only". It then fails instead of using your credits.
- Available on Hobby and Pro teams, not Enterprise. Prices exclude tax, and cancelling gives no refund for the current month.
- Reselling, pooling or proxying access to third parties is not allowed.

### Free credit

The credit starts with your first request. Using it needs a valid payment method on the team. Vercel does not publish the free
rate limits; its
[model list](https://vercel.com/ai-gateway/models?freeTier=true) has a filter for eligible models. Bringing your own provider key
needs purchased credits.

### Models priced at $0

| Model ID | Data use |
|---|---|
| `reflection/beam-contributor` | May be used to improve the provider's models |
| `nvidia/nemotron-3.5-lightning-free` | May be kept to improve the model |
| `stealth/glyph-cluster` | Kept by the provider |
| `recursive/flint-v1.1` | No statement in the listing |
| `scaledown/toolcall` | No statement in the listing. Only picks tool calls, never returns text |

### Setup

For Claude Code, run `npx vercel@latest ai-gateway setup --agent claude-code`, or set
`ANTHROPIC_BASE_URL=https://ai-gateway.vercel.sh/claude-code`. The gateway also has OpenResponses and Cohere-compatible APIs.
