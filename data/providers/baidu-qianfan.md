---
name: Baidu Qianfan
url: https://cloud.baidu.cn/doc/qianfan/s/Imi2rpirg
summary: Baidu's model platform (百度千帆); the chat models in its new-user free quota have been retired
free:
  - kind: trial
    status: ended
    quota: 1M tokens on each of 17 listed models, valid 3 months
    requires: [account, unknown]
    access: any
    models: [other, deepseek, kimi, qwen]
    catch: Every chat model on the quota list has been retired. Only two embedding models are still in the model list.
api:
  openai: https://qianfan.baidubce.com/v2
  anthropic: https://qianfan.baidubce.com/anthropic
sources:
  - https://cloud.baidu.cn/doc/qianfan/s/Imi2rpirg
  - https://cloud.baidu.cn/doc/qianfan/s/zmh4stou3
  - https://cloud.baidu.cn/doc/qianfan/s/rmh4stp0j
  - https://cloud.baidu.cn/doc/qianfan/s/Dmrabu8b6
checked: 2026-12-23
changes:
  - date: 2026-10-29
    kind: ended
    note: Baidu retired ERNIE 4.5 Turbo, the last chat models covered by the new-user free quota
---

Baidu's quota page still says a first activation grants the free tokens automatically, for online inference only (not batch).
But its retirement page gives a passed retirement date for every chat model on that list, and none of them is in the current
model list.

### Models on the quota list

| Model | Retired |
|---|---|
| Kimi-K2-Instruct | Mar 26, 2026 |
| DeepSeek-R1 (250120) | Apr 28, 2026 |
| DeepSeek-R1-250528, V3-250324, V3.1-250821, V3.1-Think-250821 | Jun 30, 2026 |
| ERNIE-X1-Turbo-32K, qianfan-sug-8k | Jun 30, 2026 |
| Qwen3-235B-A22B-Instruct-2507, Qwen3-30B-A3B-Instruct-2507 | Jul 2, 2026 |
| Qwen3-Coder-30B-A3B-Instruct, Qwen3-Coder-480B-A35B-Instruct | Jul 2, 2026 |
| ERNIE-4.5-Turbo-128K, 32K and VL | Oct 29, 2026 |
| bge-large-en, bge-large-zh (embeddings) | Still listed |

If you already have an account, the model's page in Model Square (模型广场) shows any free quota left.

### Paid option

Baidu also sells [Token Plan Personal](https://cloud.baidu.cn/doc/qianfan/s/Dmrabu8b6) (Token Plan 个人版), from ¥9.9 a month.
It is for interactive use in coding and agent tools only; scripts and app backends are banned. It uses its own API key and
base URLs, not the ones above.
