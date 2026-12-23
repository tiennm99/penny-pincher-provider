---
name: Baidu Qianfan
url: https://cloud.baidu.cn/doc/qianfan/s/Dmrabu8b6
summary: Baidu's model platform (百度千帆), with a low-cost monthly plan for AI coding tools
plans:
  - name: Token Plan Personal
    access: ai-tools
    tools: [claude-code, codex, cursor, cline, opencode]
    models: [glm, deepseek, other]
    api:
      openai: https://qianfan.baidubce.com/v2/tokenplan/personal
      anthropic: https://qianfan.baidubce.com/anthropic/tokenplan/personal
    catch: Scripts and app backends are banned and can get the key blocked. No refunds or downgrades.
    mainlandChina: true
    tiers:
      - name: Mini
        price: 9.9
        currency: CNY
        quota: 10M tokens or 1,400 points per month
        limits: 5-hour and 7-day point limits are lifted for now
        promo:
          price: 4.9
          until: 2026-12-31
          note: Points billing only. Order by 23:59 Beijing time
      - name: Lite
        price: 39
        currency: CNY
        quota: 42M tokens or 11,500 points per month
        limits: 5-hour and 7-day point limits are lifted for now
        promo:
          price: 19.9
          until: 2027-01-14
          note: First purchase, points billing only. Ends 23:59 Beijing time
      - name: Standard
        price: 100
        currency: CNY
        quota: 22,000 points per month
        limits: 5-hour and 7-day point limits are lifted for now
        promo:
          price: 49.9
          until: 2027-01-14
          note: First purchase only. Ends 23:59 Beijing time
      - name: Pro
        price: 200
        currency: CNY
        quota: 230M tokens or 45,000 points per month
        limits: 5-hour and 7-day point limits are lifted for now
        promo:
          price: 99.9
          until: 2027-01-14
          note: First purchase, points billing only. Ends 23:59 Beijing time
      - name: Max
        price: 600
        currency: CNY
        quota: 700M tokens or 165,000 points per month
        limits: 5-hour and 7-day point limits are lifted for now
        promo:
          price: 299.9
          until: 2027-01-14
          note: First purchase, points billing only. Ends 23:59 Beijing time
free:
  - kind: trial
    url: https://cloud.baidu.cn/doc/qianfan/s/Imi2rpirg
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
  - date: 2026-12-23
    kind: added
    note: Added Token Plan Personal, a monthly plan for coding tools from ¥9.9
  - date: 2026-10-29
    kind: ended
    note: Baidu retired ERNIE 4.5 Turbo, the last chat models covered by the new-user free quota
---

### Token Plan Personal

Token Plan 个人版. When you buy, you pick one of two ways to count usage, and you can later move from tokens to points but not back:

- **Tokens:** input, output and cached tokens all count the same. Standard has no token version.
- **Points (积分):** each model has its own rate for input, cached and output tokens. The ERNIE models, DeepSeek V4.1 Flash 1017,
  Unlimited-OCR-2 and Baidu search work only with points.

**Models:** GLM-5.3, GLM-5.3-Flash, DeepSeek V4 Pro 0813 (going offline soon), DeepSeek V4.1 Flash 1017, ERNIE 5.5 Flash Preview,
ERNIE Light DT 1.0 and Unlimited-OCR-2. Send the model name, or use `qianfan-code-latest` and pick the model in the console.

Each account can hold one plan. It needs its own API key and the base URLs listed for the plan. When the quota runs out you wait
for the next period; your balance is not charged. Renewing on points billing is also cheaper until January 14, 2027: Standard ¥69.9,
Pro ¥139.9, Max ¥459.9.

### New-user free quota (ended)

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
