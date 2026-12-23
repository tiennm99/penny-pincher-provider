---
name: Tencent Cloud TokenHub
url: https://cloud.tencent.com/document/product/1823/130060
summary: Token Plans for Tencent's Hy models and other Chinese models, with separate international and mainland offers
plans:
  - name: Token Plan (international)
    url: https://www.tencentcloud.com/document/product/1300/81315
    access: ai-tools
    tools: [claude-code, codex, cursor, cline, opencode]
    models: [hunyuan, glm, kimi, deepseek, minimax, mimo, step]
    api:
      openai: https://tokenhub-intl.tencentcloudmaas.com/plan/v3
      anthropic: https://tokenhub-intl.tencentcloudmaas.com/plan/anthropic
    catch: No refunds. Supported AI tools only, no scripts or app backends. One plan per root account.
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
  - name: International trial
    kind: trial
    url: https://www.tencentcloud.com/document/product/1300/80423
    quota: 1M tokens for each language model; valid 1 year in the docs, 90 days on the promo page
    requires: [account, deposit, unknown]
    access: unknown
    models: [hunyuan, glm, kimi, deepseek, minimax]
    until: 2026-12-31
    catch: Each claim freezes $30 of your balance for a Hunyuan model or $10 for others, and fails if you have less.
  - name: Mainland trial
    kind: trial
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
  - https://www.tencentcloud.com/document/product/1300/80423
  - https://cloud.tencent.com/document/product/1823/130060
  - https://cloud.tencent.com/document/product/1823/130053
  - https://cloud.tencent.com/document/product/1823/130058
checked: 2026-12-23
changes:
  - date: 2026-12-23
    kind: access
    note: The international Token Plan now has GLM-5.4, Kimi K3.1 Pro, MiniMax M4 and Step 5
  - date: 2026-12-23
    kind: free
    note: "Added the international trial: 1M tokens per language model, to claim by December 31, 2026"
---

### International plan

Runs in the Singapore region. The plan is shared with sub-accounts and uses its own `sk-tp-` key. Kilo Code, TRAE, CodeBuddy and OpenClaw
also work. You can upgrade but not downgrade, and unused credits are lost at the end of each month.

- **Models:** `auto`, `hy4`, `hy4-flash`, `glm-5.4`, `glm-5.3-flash`, `glm-5.2`, `kimi-k3.1-pro`, `kimi-k3`, `kimi-k2.8-preview`,
  `kimi-k2.6`, `deepseek-v4.1-flash-1214`, `deepseek/deepseek-v4-pro`, `minimax-m4`, `minimax-m4-highspeed`,
  `minimax-m3.1-flash`, `minimax-m3`, `mimo-v2.6-flash` and `step-5`.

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

### International free trial

Claim it in the Model Gallery ("New User Free Trial") or let your first call claim it, once per root account per model. The frozen
balance is released after you delete all of that model's endpoints. If post-paid billing is off, the service stops when the quota
is used up. The docs, updated December 2, 2026, say the quota lasts 1 year, but the
[promo page](https://www.tencentcloud.com/act/pro/tokenhub) says 90 days, so check the console.

### Mainland free trial

Claim it from Model Square (the button is "新用户福利免费体验") or let your first call claim it. This round runs until December 31,
2026, and Tencent may extend or change it. If you do not turn on post-paid billing, the service stops when the free quota is
used up. Tencent asks for real-name verification before you use TokenHub.
