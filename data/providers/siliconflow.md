---
name: SiliconFlow
url: https://siliconflow.cn/pricing
summary: Chinese platform for open text, image, audio and video models, with small models free on the China site
free:
  - name: International starter credit
    url: https://www.siliconflow.com/pricing
    kind: trial
    quota: $1 credit
    requires: [account, unknown]
    access: any
    models: [glm, kimi, deepseek, qwen, minimax, gemma, gpt-oss, other]
    api:
      openai: https://api.siliconflow.com/v1
      anthropic: https://api.siliconflow.com
  - name: Free small models (China site)
    url: https://siliconflow.cn/pricing
    kind: ongoing
    quota: Selected small models at ¥0, from 1,000 RPM and 50,000 TPM
    requires: [account, real-name-id, unknown]
    access: any
    models: [qwen, glm, deepseek, hunyuan]
    modelId: Qwen/Qwen3-8B
    api:
      openai: https://api.siliconflow.cn/v1
      anthropic: https://api.siliconflow.cn
    training: never
    catch: Real-name verification is needed to use all the free models.
    mainlandChina: true
sources:
  - https://siliconflow.cn/pricing
  - https://docs.siliconflow.cn/docs/userguide/faqs/rate-limit-and-upgradation
  - https://docs.siliconflow.cn/docs/release-notes/overview
  - https://docs.siliconflow.cn/docs/legals/privacy-policy
  - https://docs.siliconflow.cn/docs/usercases/use-siliconcloud-in-ClaudeCode
  - https://www.siliconflow.com/pricing
checked: 2026-12-23
changes:
  - date: 2026-12-23
    kind: free
    note: GLM-5.3-Flash is no longer free on the China site. It is listed at ¥0.80 / ¥2.80 per 1M tokens
  - date: 2026-12-10
    kind: access
    note: China-site API keys made before Dec 9, 2026 20:00 stop working on Jan 1, 2027. Create a new key
  - date: 2026-12-04
    kind: free
    note: The free Xing4.0-29B model was scheduled for removal
---

**Replace old keys now.** On Dec 10, 2026 SiliconFlow reported an attack that may have exposed some API keys on siliconflow.cn. Keys
created before Dec 9, 2026 20:00 must be replaced and stop working on Jan 1, 2027. The international site was not affected.

### Free models on the China site

- **Chat:** Qwen3-8B, Qwen3.5-4B, Qwen2.5-7B-Instruct, GLM-4-9B-0414, GLM-Z1-9B-0414, DeepSeek-R1-0528-Qwen3-8B
- **Translation:** Hunyuan-MT-7B
- **OCR:** DeepSeek-OCR, PaddleOCR-VL-1.5
- **Embedding and rerank:** bge-m3, bge-large-en-v1.5, bge-large-zh-v1.5, bge-reranker-v2-m3
- **Image and speech:** Kolors, SenseVoiceSmall. XingChenGSR V1.0 is also free but goes offline on Dec 25, 2026.

Free models have fixed rate limits unless the model page says it uses dynamic limits, which change with load. IDs that start with
`Pro/` are the paid versions.

### Off-peak prices

DeepSeek V4.1 Flash and V4 Flash cost half as much from 02:00 to 08:00 on the China site.

### Data

The China-site privacy policy says API data is not used for training. We did not check the international site's policy.
