---
name: BuildItOmi (Arka API)
url: https://arka.builditomi.com
summary: Arka 1.3 Max, which it describes as its own model, over an OpenAI-compatible API, with a one-time token grant
free:
  - kind: trial
    url: https://arka.builditomi.com/keys
    quota: 10M tokens, once per account
    requires: [account]
    access: any
    models: [other]
    modelId: arka-1.3-max
    training: never
    catch: The grant does not refill. After it, usage is $0.10 per 1M tokens in and $0.40 per 1M out.
api:
  openai: https://api.builditomi.com/v1
  anthropic: https://api.builditomi.com
sources:
  - https://arka.builditomi.com/docs
  - https://arka.builditomi.com/limits
  - https://arka.builditomi.com/billing
  - https://api.builditomi.com/v1/models
  - https://builditomi.com/legal/privacy
checked: 2027-01-01
changes:
  - date: 2027-01-01
    kind: added
    note: Added the one-time grant of 10M tokens for Arka 1.3 Max
---

BuildItOmi describes Arka 1.3 Max as its own, proprietary model. It reads text, images and audio and writes text, with
262,144 tokens of context. Sign up with an account; no card and no phone number are needed.

### Models

| Model ID | Price per 1M tokens (input / output) | Context |
|---|---|---|
| `arka-1.3-max` | $0.10 / $0.40 | 262K |

It works on `/v1/chat/completions`, `/v1/responses` (Codex) and `/v1/messages` (Claude Code). BuildItOmi says requests and answers are
not stored.
