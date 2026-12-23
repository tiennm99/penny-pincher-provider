---
name: AMD Token Factory
url: https://developer.amd.com.cn/radeon/tokenfactory
summary: AMD's free trial API for open models running on Radeon GPUs, offered on its China site
free:
  - kind: ongoing
    url: https://amd-aim.github.io/radeon-cloud-docs/guides/token-factory/
    quota: Daily points cap that differs by account, about 20 requests a minute
    requires: [account, unknown]
    access: any
    models: [deepseek, glm, qwen, mimo, hunyuan, gemma, other]
    modelId: DeepSeek-V4.1-Flash
    training: never
    catch: Trial service, not for production. Prompts and outputs are logged for about two days, and some new accounts wait for review.
    mainlandChina: true
api:
  openai: https://developer.amd.com.cn/radeon/api/v1
  anthropic: https://developer.amd.com.cn/radeon/api
sources:
  - https://amd-aim.github.io/radeon-cloud-docs/guides/token-factory/
  - https://amd-aim.github.io/radeon-cloud-docs/api/rate-limits/
  - https://amd-aim.github.io/radeon-cloud-docs/api/usage/
  - https://amd-aim.github.io/radeon-cloud-docs/api/terms/
  - https://amd-aim.github.io/radeon-cloud-docs/models/overview/
  - https://developer.amd.com/ai-developer-program/
checked: 2026-12-23
changes:
  - date: 2026-12-23
    kind: free
    note: Catalog now also lists Qwen4-35B-A3B, Qwen3.8-Flash-Next and Hy4-flash
  - date: 2026-12-11
    kind: ended
    note: Inkling-2-Mini was retired; AMD suggests Qwen4-35B-A3B instead
---

You sign in with an AMD AI Developer Program account from the China site: mobile number, email, ModelScope, CSDN or GitHub.
The model page itself now shows only a sign-in screen, but the public docs list the models and limits.

### Limits

| Limit | Scope | Typical value |
|---|---|---|
| Requests per minute | Account | 20 |
| Requests per minute | API key | 30 |
| Requests per minute | IP address | 120 |
| Concurrent requests | API key | 8 |
| Daily usage cap | Account | In points, resets 00:00 Beijing time |

Points are not money and are separate from GPU credits. Read your own cap with `GET /v1/usage`; the docs show 10 points a day,
but only as an example. On Qwen3.8-Flash-Next, only one request of 128K tokens or more can run at a time.

### Points per million tokens

| Model ID | Context | Input | Output |
|---|---|---|---|
| `DeepSeek-V4.1-Flash` (1017) | 1M | 0.28 | 0.56 |
| `DeepSeek-V4-Flash` (0731) | 1M | 0.14 | 0.28 |
| `GLM-5.3-Flash` | 262K | 0.14 | 0.28 |
| `MiMo-V2.6-Flash` | 1M | 0.14 | 0.28 |
| `Hy4-flash` | 1M | 0.14 | 0.28 |
| `Qwen3.8-Flash-Next` | 262K | 0.03666 | 0.07333 |
| `Qwen4-35B-A3B` | 1M | 0.035 | 0.07 |
| `Qwen3.8-27B` | 262K | 0.035 | 0.07 |
| `Gemma-4-31B-IT` | 262K | 0.035 | 0.07 |
| `MiniCPM-V-4.7-35B-A3B`, `MiniCPM-V-4.7-1B` | 262K | 0.035 | 0.07 |
| `MiniCPM5-2B` | 131K | 0.035 | 0.07 |

There are also decision models (Clef, d3, d3-flash), OmniVoice for speech and MinerU2.5-Pro for documents. Models change with
little notice, and popular ones are often busy.

### Rules

One person, one key. Reselling, sharing keys and putting the API behind a proxy for others are not allowed. AMD says it does
not train on your data, but do not send anything confidential.

### Outside China

The global Radeon Cloud site has no Token Factory. AMD AI Developer Program members are offered "instant API access through
Token Lab", with no published limits.
