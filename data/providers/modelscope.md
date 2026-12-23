---
name: ModelScope
url: https://modelscope.cn/docs/model-service/API-Inference/limits
summary: Alibaba's model community (魔搭) with a free API for open models, paid for with daily points
free:
  - kind: ongoing
    quota: 250 Magicubes a day, at about 0.5 to 2 per call
    requires: [account, linked-account, real-name-id, unknown]
    access: any
    models: [deepseek, kimi, qwen, glm, minimax, step, mistral, other]
    modelId: Qwen/Qwen3.8-27B
    catch: Not for commercial or high-concurrency use. Only one request at a time is assured.
    mainlandChina: true
api:
  openai: https://api-inference.modelscope.cn/v1
  anthropic: https://api-inference.modelscope.cn
sources:
  - https://modelscope.cn/docs/model-service/API-Inference/limits
  - https://modelscope.cn/docs/magicube/intro
  - https://api-inference.modelscope.cn/v1/models
checked: 2026-12-23
---

You need a verified email and a linked Alibaba Cloud account that has passed real-name verification.

### Magicubes

| Source | Amount | Valid for |
|---|---|---|
| Sign in | 200 a day | That day |
| Linked Alibaba Cloud account | 50 a day | That day |
| Verify email, write a bio, customize profile | 50 each, once | 90 days |

| Model size | Cost per call |
|---|---|
| Lightweight | About 0.5 |
| Standard | About 1 |
| Flagship | About 2 |

The points closest to expiry are spent first. The model page shows the estimated cost in the code example.

### Models

The live list includes DeepSeek V4 Pro, V4 Flash and V4.1 Flash, Kimi K3.1 Pro, Qwen3.5, Qwen3.8 and Qwen4-35B, GLM-5.2 and GLM-4.7-Flash,
MiniMax-M3, Step-3.5-Flash, Step-3.7-Flash and Step-5-Preview, LongCat-Flash-Lite, ERNIE 4.5, and Intern-S1 and S2. Older models are removed over
time, so check the
[model list](https://api-inference.modelscope.cn/v1/models) before you hard-code an ID.
