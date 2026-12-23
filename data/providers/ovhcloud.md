---
name: OVHcloud AI Endpoints
url: https://www.ovhcloud.com/en/public-cloud/ai-endpoints/catalog/
summary: French cloud with open models you can call without any signup, at a very low request rate
free:
  - kind: ongoing
    url: https://docs.ovhcloud.com/en/guides/public-cloud/ai-machine-learning/ai-endpoints-getting-started
    quota: 2 requests a minute per IP address and model
    requires: [none]
    access: any
    models: [qwen, deepseek, gpt-oss, gemma, llama, mistral, nemotron, other]
    modelId: gpt-oss-120b
    catch: Two requests a minute is too slow for coding agents. An API key lifts the limit but needs a payment method.
api:
  openai: https://oai.endpoints.kepler.ai.cloud.ovh.net/v1
sources:
  - https://docs.ovhcloud.com/en/guides/public-cloud/ai-machine-learning/ai-endpoints-getting-started
  - https://oai.endpoints.kepler.ai.cloud.ovh.net/v1/models
  - https://www.ovhcloud.com/en/public-cloud/ai-endpoints/catalog/
checked: 2026-12-23
changes:
  - date: 2026-12-23
    kind: free
    note: DeepSeek-V4.1-Flash is now served as DeepSeek-V4.1-Flash-1017; update the model ID
---

Leave out the API key to use the free anonymous access. With a key from a Public Cloud project the limit is 400 requests a
minute per project and model, billed per token. Projects in Discovery mode (no payment method) cannot use a key.

### Chat models

- **Qwen:** `Qwen3.5-397B-A17B`, `Qwen3.8-27B`, `Qwen3.6-27B`, `qwen3.6-35b-a3b`, `Qwen3.5-9B`
- **Vision:** `Qwen2.5-VL-72B-Instruct`, `qwen3-vl-30b-a3b`
- **DeepSeek:** `DeepSeek-V4.1-Flash-1017`
- **OpenAI:** `gpt-oss-120b`, `gpt-oss-20b`
- **Others:** `gemma-4-26b-a4b`, `Meta-Llama-3_3-70B-Instruct`, `Mistral-Small-3.2-24B-Instruct-2506`, `nemotron3-nano-30b`,
  `nemotron3-omni-30b`, `laguna-xs-2.1`

The same endpoint also lists Whisper, embeddings, text to speech and Stable Diffusion XL.
