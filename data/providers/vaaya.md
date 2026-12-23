---
name: Vaaya
url: https://vaaya.ai/free-llm-api
summary: Pay-per-call wallet for AI agents, with a free daily allowance on four open models
free:
  - name: Free models
    kind: ongoing
    quota: 200K tokens a day, 30 requests a minute
    requires: [account, linked-account]
    access: any
    models: [deepseek, gpt-oss, gemma]
    modelId: vaaya/free
    training: never
    catch: Needs a GitHub account at least 90 days old. A newer one needs a one-time $1 payment.
  - name: Welcome credit
    kind: trial
    url: https://vaaya.ai/pricing
    quota: $1 for a personal account
    requires: [account]
    access: any
    models: [claude, gpt, gemini, deepseek, other]
    training: never
    catch: Subject to signup checks.
api:
  openai: https://vaaya.ai/api/llm/v1
sources:
  - https://vaaya.ai/free-llm-api
  - https://vaaya.ai/pricing
  - https://vaaya.ai/terms
  - https://vaaya.ai/privacy
checked: 2026-12-23
changes:
  - date: 2026-12-23
    kind: added
    note: Added to the list
---

Run by Vaaya Inc. (Delaware, USA). No card is needed. The count resets at midnight India time (18:30 UTC). Vaaya emails you
before the limits change or the free allowance ends. Free models are not available in mainland China.

### Free models

| Model ID | Context |
|---|---|
| `deepseek/deepseek-v4.1-flash:free` (what `vaaya/free` uses) | 1M |
| `openai/gpt-oss-120b:free` | 131K |
| `google/gemma-4-26b-a4b-it:free` | 262K |
| `openai/gpt-oss-20b:free` | 131K |

The same key also gives 1M embedding tokens, 30 minutes of transcription and 5,000 characters of speech a day.

### Privacy

Prompts are not used to train models, and Vaaya says the company running the free models does not keep them. Vaaya says
it does not store LLM requests, but keeps metadata and a short scrubbed start of your first message. Accounts flagged for abuse can
have full requests kept for 7 days.
