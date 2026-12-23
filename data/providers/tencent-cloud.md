---
name: Tencent Cloud TokenHub
url: https://cloud.tencent.com/document/product/1823/130060
summary: Token Plans for Tencent's Hy models and other Chinese models, with separate international and mainland offers
plans:
  - name: Token Plan (international)
    url: https://www.tencentcloud.com/document/product/1300/81315
    access: ai-tools
    tools: [claude-code, codex, cursor, cline, opencode]
    models: [hunyuan, glm, kimi, deepseek, minimax, mimo]
    api:
      openai: https://tokenhub-intl.tencentcloudmaas.com/plan/v3
      anthropic: https://tokenhub-intl.tencentcloudmaas.com/plan/anthropic
    catch: Supported AI tools only, no scripts or app backends. One plan per root account.
    tiers:
      - name: Lite
        price: 7
        currency: USD
        quota: 1,000 credits per month
      - name: Standard
        price: 17
        currency: USD
        quota: 2,600 credits per month
      - name: Pro
        price: 51
        currency: USD
        quota: 7,900 credits per month
      - name: Max
        price: 103
        currency: USD
        quota: 15,900 credits per month
  - name: Universal Token Plan (mainland)
    access: ai-tools
    tools: [claude-code, codex, cursor, cline, opencode]
    models: [hunyuan, glm, kimi, deepseek, minimax, mimo, step]
    api:
      openai: https://tokenhub.tencentmaas.com/plan/v3
      anthropic: https://tokenhub.tencentmaas.com/plan/anthropic
    catch: No refunds. Scripts, app backends and batch calls are banned and can get the key blocked.
    mainlandChina: true
    tiers:
      - name: Lite
        price: 39
        currency: CNY
        quota: 780 points per month
      - name: Standard
        price: 99
        currency: CNY
        quota: 1,980 points per month
      - name: Pro
        price: 299
        currency: CNY
        quota: 5,980 points per month
      - name: Max
        price: 599
        currency: CNY
        quota: 11,980 points per month
  - name: Hy Token Plan (mainland)
    access: ai-tools
    tools: [claude-code, codex, cursor, cline, opencode]
    models: [hunyuan]
    api:
      openai: https://tokenhub.tencentmaas.com/plan/v3
      anthropic: https://tokenhub.tencentmaas.com/plan/anthropic
    catch: Text only, no refunds. Scripts, app backends and batch calls are banned and can get the key blocked.
    mainlandChina: true
    tiers:
      - name: Lite
        price: 28
        currency: CNY
        quota: 560 points per month
      - name: Standard
        price: 78
        currency: CNY
        quota: 1,560 points per month
      - name: Pro
        price: 238
        currency: CNY
        quota: 4,760 points per month
      - name: Max
        price: 468
        currency: CNY
        quota: 9,360 points per month
free:
  - kind: trial
    url: https://cloud.tencent.com/document/product/1823/130053
    quota: 1M tokens for each language and multimodal-understanding model, valid 1 year
    requires: [account, real-name-id, unknown]
    access: unknown
    models: [hunyuan, glm, kimi, deepseek, minimax, mimo]
    until: 2026-12-31
    catch: Once per main account per model. The year starts when you claim, and a first call claims it automatically.
    mainlandChina: true
sources:
  - https://www.tencentcloud.com/document/product/1300/81315
  - https://cloud.tencent.com/document/product/1823/130060
  - https://cloud.tencent.com/document/product/1823/130053
  - https://cloud.tencent.com/document/product/1823/130058
checked: 2026-11-20
---

The mainland pages were read again on December 23, 2026. The international page could not be read that day, so its facts are
from November 20, 2026.

### International plan

Runs in the Singapore region. The plan is shared with sub-accounts and uses its own `sk-tp-` key. Models: Auto, Hy4, Hy4 flash,
GLM-5.3-Flash, GLM-5.2, Kimi K3, Kimi-K2.6, DeepSeek-V4.1-Flash-1017, DeepSeek-V4-Pro and V4-Flash, MiniMax-M3 and
MiMo-V2.6-Flash. Kilo Code, TRAE, CodeBuddy and OpenClaw also work.

### Mainland plans

One account can hold one Universal plan and one Hy plan at the same time, with one shared API key. You can upgrade but not
downgrade. Renew before the plan expires: after that the key stops working and unused points are lost. Higher tiers get more
concurrency, but no numbers are published.

- **Universal models:** `tc-code-latest` (Auto), `hy4`, `hy4-flash`, `glm-5.4`, `glm-5.3`, `glm-5.3-flash`, `glm-5.2`,
  `kimi-k3.1-pro`, `kimi-k3`, `kimi-k2.8-preview`, `kimi-k2.7-code`, `deepseek-v4.1-flash-1214`, `deepseek-v4.1-flash-1017`,
  `deepseek-v4-pro-0813`, `minimax-m4`, `minimax-m4-highspeed`, `minimax-m3.1-flash`, `minimax-m3`, `mimo-v2.6-flash` and
  `step-5`.
- **Hy models:** `hy4`, `hy4-flash` and `hy3`.
- **Leaving soon:** `hy3` on December 30, 2026 and `kimi-k2.7-code` on January 7, 2027.

### Free trial

Claim it from Model Square (the button is "新用户福利免费体验") or let your first call claim it. This round runs until December 31,
2026, and Tencent may extend or change it. If you do not turn on post-paid billing, the service stops when the free quota is
used up. Tencent asks for real-name verification before you use TokenHub.
