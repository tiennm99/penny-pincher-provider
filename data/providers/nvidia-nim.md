---
name: NVIDIA NIM
url: https://build.nvidia.com
summary: Free hosted endpoints for trying open models, for NVIDIA Developer Program members
free:
  - kind: ongoing
    url: https://build.nvidia.com/models
    quota: not published
    requires: [account, unknown]
    access: any
    models: [kimi, minimax, glm, step, nemotron, other]
    modelId: nvidia/nemotron-3-ultra-550b-a55b
    training: yes
    catch: Trial use only, not production. Do not send personal or confidential data.
api:
  openai: https://integrate.api.nvidia.com/v1
sources:
  - https://build.nvidia.com/models
  - https://developer.nvidia.com/nim
  - https://integrate.api.nvidia.com/v1/models
  - https://forums.developer.nvidia.com/t/nvidia-nim-faq/300317
  - https://assets.ngc.nvidia.com/products/api-catalog/legal/NVIDIA%20API%20Trial%20Terms%20of%20Service.pdf
checked: 2026-12-23
changes:
  - date: 2026-12-23
    kind: free
    note: Mistral Large 4, Gemma 4 31B and Muse Glimmer 30B are gone from the free list; Inkling 2 Small and Mini joined
---

NVIDIA does not publish a fixed quota. Its FAQ says the rate varies by model and by how many people are using it, and that your
own limits show in your account menu on build.nvidia.com. Users commonly report 40 requests a minute. A forum moderator says
there is no official way to get the free limit raised. Older reports say no credit card is needed; the pages read for this entry do not say.

### Free chat models

- Kimi K3.1 Pro: `moonshotai/kimi-k3.1-pro`
- MiniMax M3.1 Flash: `minimaxai/minimax-m3.1-flash`
- GLM 5.3 Flash: `z-ai/glm-5.3-flash`
- Step 5 Preview: `stepfun-ai/step-5-preview`
- Nemotron 3 Ultra: `nvidia/nemotron-3-ultra-550b-a55b`
- Nemotron 3.5 Super VL: `nvidia/nemotron-3.5-super-vl-120b-a12b`
- Nemotron 3.5 Lightning: `nvidia/nemotron-3.5-lightning-30b-a3b`
- Nemotron 3.5 Bolt E4B: `nvidia/nemotron-3.5-bolt-e4b`
- Nemotron 3 Nano Omni: `nvidia/nemotron-3-nano-omni-30b-a3b-reasoning`
- Inkling 2 Small and Mini: `thinkingmachines/inkling-2-small`, `thinkingmachines/inkling-2-mini`
- Laguna XS 2.1: `poolside/laguna-xs-2.1`

Filter the model page by "Free Endpoint" for the live list. Models marked "Partner Endpoint" run on other companies' paid services.

### Privacy

The trial terms let NVIDIA log prompts and outputs and use them to improve its products, including AI models.
