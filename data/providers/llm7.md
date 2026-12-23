---
name: LLM7.io
url: https://llm7.io
summary: Pay-as-you-go model gateway that still answers some calls without an API key
free:
  - kind: ongoing
    status: limited
    quota: not published
    unofficial: true
    requires: [none]
    access: unknown
    models: [mistral, gpt-oss, gemma]
    modelId: gpt-oss:20b
    catch: Keyless access is undocumented, can vanish without notice, and stops for about a day once a small token allowance is used.
api:
  openai: https://api.llm7.io/v1
sources:
  - https://llm7.io
  - https://docs.llm7.io/guides/models-api
  - https://api.llm7.io/v1/models
checked: 2026-12-23
changes:
  - date: 2026-12-23
    kind: free
    note: Codestral is gone and Gemma 3 27B moved to the pro tier; Gemma 4 31B joined the low-cost tier
---

The docs ask for an API key from `dash.llm7.io` and publish no free-tier terms. Paid use starts with a $5 top-up by card or crypto.

### What worked without a key on Dec 23, 2026

| Model ID | Result |
|---|---|
| `fast` | Answered, routed to `mistral-Nemo-Instruct-2407` |
| `mistral-Nemo-Instruct-2407` | Answered |
| `gpt-oss:20b` | Answered |
| `gemma4:31b` | Answered |
| `default` | Refused: "Your free token allowance has been reached", retry in about 24 hours |

These three models form the low-cost `turbo` tier. Nearly everything else is `pro`. Do not build anything on the keyless access.
