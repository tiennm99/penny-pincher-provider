---
name: Poolside
url: https://poolside.ai/models
summary: Maker of the open-weight Laguna coding models, free on its own API for a limited time
free:
  - kind: promo
    url: https://docs.poolside.ai/api/overview
    quota: not published
    requires: [account, unknown]
    access: any
    models: [other]
    modelId: poolside/laguna-s-2.1
    training: opt-out
    catch: Free "for a limited time" with no end date given. Your content may be used for training unless you opt out.
api:
  openai: https://inference.poolside.ai/v1
sources:
  - https://poolside.ai/models
  - https://docs.poolside.ai/api/overview
  - https://docs.poolside.ai/get-started/log-in
  - https://docs.poolside.ai/get-started/supported-models
  - https://poolside.ai/legal/eula
checked: 2026-12-23
---

### Free models

| Model ID | Best for |
|---|---|
| `poolside/laguna-s-2.1` | Long agentic coding tasks |
| `poolside/laguna-xs-2.1` | Fast coding and quick iteration |

The models support 1M (S) and 256K (XS) tokens of context. Poolside's docs point to OpenRouter for paid access "with a larger
context window", so the free API may allow less.

### Setup

Create an API key on [Poolside Platform](https://platform.poolside.ai), or run `pool login` in Poolside's own CLI and choose
"Use Poolside Platform for free". Thinking is on by default and can be turned off per request. The docs have setup guides for
Cline, OpenCode, Kilo Code, GitHub Copilot, Goose and others.

You can also try a model without signing up at [chat.poolside.ai](https://chat.poolside.ai/).

### Privacy

To opt out of training, use **Training Opt-Out** in User Settings. Content you send as feedback, or that is flagged for safety
review, may still be used.
