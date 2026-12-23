---
name: AIHubMix
url: https://aihubmix.com/models/free
summary: Model gateway with a large free catalog that opens up after one small top-up
free:
  - name: Trial calls
    kind: trial
    quota: 10 calls in total across all free models, no expiry
    requires: [account]
    access: any
    models: [glm, minimax, mimo, qwen, gemma, nemotron, other]
    modelId: coding-glm-5.3-free
    training: varies
    catch: The terms bar commercial use of the platform without AIHubMix's written consent.
  - name: Free models after a top-up
    kind: ongoing
    quota: 100 requests and 1M tokens a day, 10 requests a minute, shared by all free models
    requires: [account, deposit]
    access: any
    models: [glm, minimax, mimo, qwen, gemma, nemotron, other]
    modelId: coding-glm-5.3-free
    training: varies
    catch: Needs one top-up of $1 or more. The terms bar commercial use without written consent. Newer GLM models allow only 50 requests a day.
api:
  openai: https://aihubmix.com/v1
  anthropic: https://aihubmix.com
sources:
  - https://aihubmix.com/models/free
  - https://docs.aihubmix.com/en/api/Data-Pravicy
  - https://aihubmix.com/legal/terms
checked: 2026-12-23
changes:
  - date: 2026-12-23
    kind: free
    note: Free catalog is down to 41 models from 76; GPT, Gemini, Kimi, gpt-oss and Hy3 are gone, GLM 5.4 is new
---

No card is needed for the trial calls. The daily quota never expires after the one-time top-up and resets every day. Every free
model works with Chat Completions, Messages and Responses, and free model IDs end in `-free`.

### Free models with lower limits

These allow 50 requests a day and 5 a minute:

- `coding-glm-5.4-free`, `coding-glm-5.3-free`, `coding-glm-5.3-flash-free`, `coding-glm-5-turbo-free`
- `qwen3.6-plus-preview-free`

### Free models at the full quota

- **GLM:** `coding-glm-5.2-free`, `coding-glm-5.1-free`, `coding-glm-5-free`, `coding-glm-4.7-free`, `coding-glm-4.6-free`,
  `glm-5.3-free`, `glm-latest-free`, `glm-4.7-flash-free`
- **MiniMax:** `coding-minimax-m3-free`, `coding-minimax-m2.7-free`, `coding-minimax-m2.5-free`, `coding-minimax-m2.1-free`,
  `coding-minimax-m2-free`
- **MiMo:** `xiaomi-mimo-v2.6-pro-free`, `xiaomi-mimo-v2.6-flash-free`, `mimo-v2-flash-free`
- **Gemma and Nemotron:** `gemma-4-31b-it-free`, `gemma-4-26b-a4b-it-free`, `nemotron-3.5-lightning-free`,
  `nemotron-3.5-super-vl-free`, `nemotron-3-nano-omni-30b-a3b-reasoning-free`
- **Others:** `dots-3-note-preview-free`, `flint-v1.1-free`, `intellect-4-free`, `intern-s2-free`, `north-mini-code-free`,
  `ernie-5.5-flash-preview-free` and more

### Data and terms

AIHubMix says it does not store prompts or responses by default, but each upstream vendor has its own policy and some may train
on your data. Section 12.2 of its terms says you may not access the platform "for any commercial purpose without our express
written consent".
