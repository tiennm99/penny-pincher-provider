---
name: OpenRouter
url: https://openrouter.ai
summary: Gateway to hundreds of models from many providers behind one API key, with a rotating set of free ones
free:
  - name: Free models
    kind: ongoing
    quota: 50 requests a day, 20 a minute
    requires: [account]
    access: any
    models: [nemotron, gemma, glm, other]
    modelId: openrouter/free
    training: varies
    catch: One daily cap covers all free models, and free models can disappear at short notice.
  - name: Free models after buying credits
    kind: ongoing
    quota: 1,000 requests a day, 20 a minute
    requires: [account, deposit]
    access: any
    models: [nemotron, gemma, glm, other]
    modelId: openrouter/free
    training: varies
    catch: Needs at least $10 of credits bought over the life of the account.
api:
  openai: https://openrouter.ai/api/v1
  anthropic: https://openrouter.ai/api
sources:
  - https://openrouter.ai/docs/api_reference/limits
  - https://openrouter.ai/docs/faq
  - https://openrouter.ai/pricing
  - https://openrouter.ai/api/v1/models
  - https://openrouter.ai/docs/guides/privacy/provider-logging
checked: 2026-12-23
changes:
  - date: 2026-12-23
    kind: free
    note: GLM 5.3 and INTELLECT-4 are now in the free list; GLM 5.3 free retires on January 7, 2027
---

Free models carry the `:free` suffix. Requests that use your own provider key (BYOK) do not count against the free-model cap.
A negative credit balance blocks free models too.

### Free models

| Model | Model ID |
|---|---|
| Free Models Router (picks one for you) | `openrouter/free` |
| GLM 5.3 (until Jan 7, 2027) | `z-ai/glm-5.3:free` |
| Nemotron 3 Ultra | `nvidia/nemotron-3-ultra-550b-a55b:free` |
| Nemotron 3.5 Super VL | `nvidia/nemotron-3.5-super-vl:free` |
| Nemotron 3.5 Lightning | `nvidia/nemotron-3.5-lightning:free` |
| Nemotron 3 Nano Omni | `nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free` |
| Gemma 4 31B | `google/gemma-4-31b-it:free` |
| Gemma 4 26B A4B | `google/gemma-4-26b-a4b-it:free` |
| INTELLECT-4 | `prime-intellect/intellect-4:free` |
| Flint 1.1 | `recursive/flint-v1.1:free` |
| ScaleDown Toolcall | `scaledown/toolcall:free` |
| Particle-1 | `particle-ai/particle-1:free` |
| LFM3-1.7B | `liquid/lfm-3-1.7b:free` |

### Tips

- If you list a paid model as a fallback after a `:free` one, the fallback is billed.
- Privacy settings have a separate switch for free models that may train on your prompts. Turning it off removes the providers
  that train, so some free models stop working.
- Pay-as-you-go credit purchases carry a 5.5% platform fee.
