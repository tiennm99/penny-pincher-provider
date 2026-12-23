---
name: TokenRouter
url: https://www.tokenrouter.com/
summary: AI gateway with OpenAI, Anthropic and Gemini formats behind one key, plus a few free models
free:
  - kind: ongoing
    url: https://www.tokenrouter.com/models/deepseek/deepseek-v4.1-flash-1214-free/
    quota: not published
    requires: [account, unknown]
    access: any
    models: [deepseek, nemotron]
    modelId: deepseek/deepseek-v4.1-flash-1214-free
    training: varies
    catch: Concurrency depends on your balance, and the docs do not say what a zero balance gets. The free model ID changes with each DeepSeek snapshot.
api:
  openai: https://api.tokenrouter.com/v1
sources:
  - https://www.tokenrouter.com/models
  - https://www.tokenrouter.com/models/deepseek/deepseek-v4.1-flash-1214-free/
  - https://www.tokenrouter.com/docs/rate-limits-concurrency/
  - https://www.tokenrouter.com/docs/privacy-policy
  - https://www.tokenrouter.com/blog
checked: 2026-12-23
changes:
  - date: 2026-12-23
    kind: free
    note: The free DeepSeek model is now deepseek/deepseek-v4.1-flash-1214-free. It replaces the 1017 snapshot.
---

### Free models

Both cost $0 per 1M input and output tokens:

- `deepseek/deepseek-v4.1-flash-1214-free`: self-hosted by TokenRouter. Works on `/v1/chat/completions` and `/v1/responses`.
- `nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free`: works on `/v1/chat/completions` only.

### Limits

No request or token quota is published for the free models. For all models, the number of requests you can run at once depends on
your balance: 5 for a balance above $0 and up to $10, 10 for $10–30, 15 for $30–100, and more above that. The table has no row
for an empty balance, so it is unclear if the free models work without a top-up.

### Promos

- TokenRouter sometimes makes a newly launched self-hosted model free for a short time. GLM 5.3 was free for all accounts until
  September 4, 2026. Watch the [blog](https://www.tokenrouter.com/blog).
- The site shows a top-up offer: pay for 8, get 2 free. No end date is shown.

### Data

TokenRouter says it does not train on your content or store prompts by default. It cannot promise the same for every model
provider it routes to.
