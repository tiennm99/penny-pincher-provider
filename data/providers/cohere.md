---
name: Cohere
url: https://dashboard.cohere.com/api-keys
summary: Command, North and Aya models plus rerank and embeddings, with a free trial key for testing
free:
  - kind: ongoing
    url: https://docs.cohere.com/docs/rate-limits
    quota: 1,000 API calls a month, 20 requests a minute per chat model
    requires: [account]
    access: any
    models: [other]
    modelId: command-a-plus-05-2026
    training: opt-out
    catch: Trial keys may not be used for production or commercial work.
api:
  openai: https://api.cohere.ai/compatibility/v1
sources:
  - https://docs.cohere.com/docs/rate-limits
  - https://docs.cohere.com/docs/going-live
  - https://docs.cohere.com/docs/models
  - https://docs.cohere.com/docs/compatibility-api
  - https://cohere.com/pricing
  - https://cohere.com/enterprise-data-commitments
checked: 2026-12-23
---

A trial key is created for you when you sign up. You can turn off training on your prompts in the dashboard settings. Logged
prompts and outputs are deleted after 30 days, with some exceptions.

### Trial limits

| Endpoint | Trial limit |
|---|---|
| Chat, per model | 20 requests/min |
| Rerank | 10 requests/min |
| Embed | 2,000 inputs/min |
| Embed (images) | 5 inputs/min |
| Audio transcriptions | 20 requests/min, 1,000 requests/month |

### Chat models

Command A+, Command A, Command A Reasoning, Command A Translate, Command A Vision, Command R+, Command R, Command R7B and North
Mini Code. Cohere also documents the Aya Expanse and Aya Vision models.

Newer models such as Command A Reasoning stay at trial limits even with a paid production key. Contact Cohere to use them in
production.
