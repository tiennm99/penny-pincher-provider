---
name: OpenCode
url: https://opencode.ai/go
summary: Low-cost Go plans for curated coding models, plus rotating free models inside OpenCode
plans:
  - name: OpenCode Go
    access: ai-tools
    tools: [opencode, claude-code, codex]
    models: [glm, kimi, minimax, qwen, deepseek, mimo, hunyuan, step, grok, gpt, claude, gemini, other]
    api:
      openai: https://opencode.ai/inference/go/openai/v1
      anthropic: https://opencode.ai/inference/go/anthropic/v1
    training: varies
    catch: Clients must send a session ID and their own user agent. All models draw on one shared allowance.
    tiers:
      - name: Go
        price: 10
        currency: USD
        quota: $15 to $200 of usage per month, depending on the model
        limits: 20% of the month per 5 hours, 50% per week
      - name: Go Plus
        price: 40
        currency: USD
        quota: $60 to $400 of usage per month, depending on the model
        limits: 20% of the month per 5 hours, 50% per week
      - name: Go Teams
        price: 20
        currency: USD
        perSeat: true
        quota: Go limits plus $5 per month on every model
        limits: 20% of the month per 5 hours, 50% per week
free:
  - kind: ongoing
    url: https://opencode.ai/docs/console/models/
    quota: Daily request limit, number not published
    requires: [account, unknown]
    access: own-app
    models: [deepseek, hunyuan, mimo, nemotron, other]
    modelId: deepseek-v4.1-flash-free
    api:
      openai: https://opencode.ai/inference/openai/v1
    training: varies
    catch: Free chat models work only from OpenCode, and each is free for a limited time.
sources:
  - https://opencode.ai/go
  - https://opencode.ai/docs/go/
  - https://opencode.ai/docs/console/models/
checked: 2026-12-23
changes:
  - date: 2026-12-23
    kind: access
    note: Go Teams now starts from one member instead of two
  - date: 2026-12-23
    kind: access
    note: Go adds GLM-5.4, MiniMax M4, Kimi K3.2 Flash, Step 5, LongCat-2.5 and Muse Ember 1.1
  - date: 2026-12-23
    kind: free
    note: Free models add Tidepool Alpha and Flint 1.1; Seaglass Alpha and Flint 40B are gone
---

Each Go model has its own monthly dollar limit, which is what you would get by using only that model. The weekly limit resets
on Monday at 00:00 UTC. Past the limit you can keep using free models, or turn on **Use balance** to spend Console credit. Prices
exclude VAT or sales tax.

### Longer terms

| Plan | 3 months | 6 months | 12 months |
|---|---|---|---|
| Go | $28.50 | $55.50 | $108 |
| Go Plus | $114 | $222 | $432 |

Go Teams is monthly only. Refunds are possible within 14 days if you used half or less of the allowance.

### Go limits by model

Requests per 5 hours are OpenCode's own estimates.

| Model | Requests per 5 h, Go / Plus | Monthly limit, Go / Plus |
|---|---|---|
| Hy4 flash | 60,700 / 121,000 | $100 / $200 |
| DeepSeek V4.1 Flash 1214 | 43,300 / 86,700 | $100 / $200 |
| Muse Ember 1.1 | 41,200 / 165,000 | $60 / $240 |
| MiMo-V2.6-Flash | 30,100 / 60,200 | $60 / $120 |
| LongCat-2.5 | 11,400 / 45,700 | $60 / $240 |
| GLM-5.3-Flash | 6,320 / 18,900 | $60 / $180 |
| Qwen3.8 Flash | 5,400 / 16,200 | $30 / $90 |
| Qwen3.7 Plus | 4,310 / 12,900 | $60 / $180 |
| DeepSeek V4.1 Flash 1214 Fast | 4,300 / 17,200 | $20 / $80 |
| GPT-6 Luna | 4,230 / 16,900 | $15 / $60 |
| MiniMax M3.1 Flash | 3,880 / 15,500 | $20 / $80 |
| Claude Haiku 5.5 | 3,850 / 15,400 | $15 / $60 |
| MiMo-V2.6-Pro | 3,260 / 13,000 | $15 / $60 |
| MiniMax M3 | 3,210 / 9,620 | $60 / $180 |
| Hy4 | 2,710 / 10,800 | $60 / $240 |
| Kimi K3.2 Flash | 2,650 / 10,600 | $15 / $60 |
| GLM-5.3 | 2,640 / 5,280 | $200 / $400 |
| GPT-5.6 Luna | 2,050 / 8,200 | $15 / $60 |
| DeepSeek V4 Pro | 1,040 / 4,180 | $15 / $60 |
| MiniMax M4 | 790 / 3,160 | $15 / $60 |
| Kimi K3.1 Pro | 588 / 1,180 | $60 / $120 |
| Qwen4 Max | 463 / 1,850 | $15 / $60 |
| Step 5 | 426 / 1,700 | $15 / $60 |
| GLM-5.4 | 198 / 792 | $15 / $60 |
| Grok 4.7 | 169 / 676 | $15 / $60 |
| Qwen3.8 Max | 162 / 647 | $15 / $60 |
| Gemini 4 Argon | 142 / 566 | $15 / $60 |
| Kimi K3.1 Pro Fast | 117 / 468 | $20 / $80 |
| GLM-5.3 Fast | 105 / 418 | $20 / $80 |
| Kimi K3 | 98 / 392 | $15 / $60 |

Beam Contributor, Iceman Contributor Free and SubQ Savant 1.4 Free have no limit for now. Beam and Iceman may use your prompts to
improve the model. Grok 4.7, Muse Ember 1.1, Beam and SubQ are limited to some regions. Decision and embedding models get $10
on Go and $40 on Go Plus.

### Go setup

- Model format in OpenCode is `opencode-go/<model-id>`. The list is at `https://opencode.ai/inference/go/v1/models`.
- Other clients should send a stable `x-opencode-session`. Decision and embedding calls do not need it and work from scripts.
- Validated clients: Claude Code, Codex, Hermes, ZCode, Pi, jcode, OpenClaw, Kilo Code CLI and MiMo Code. DeepSeek Harness,
  GitHub Copilot Chat and Kimi Code have session problems.
- DeepSeek and LongCat need **Global** under Regions in Settings, Privacy. Paid endpoints that train are blocked by default.

### Free Console models

Model format in OpenCode is `opencode/<model-id>`.

| Model ID | Notes |
|---|---|
| `deepseek-v4.1-flash-free` | Zero retention, no training |
| `hy4-flash-free` | Zero retention, no training |
| `muse-ember-1.1-free` | No training, kept 30 days, limited regions |
| `subq-savant-1.4-free` | No training, requests may be reviewed for misuse, own daily limit |
| `mimo-v2.6-flash-free` | Feedback-collection period |
| `big-pickle` | Stealth model, data may be used to improve it |
| `tidepool-alpha-free` | Stealth model, data kept and used to improve it |
| `iceman-free` | Stealth model, data kept and used to improve it |
| `flint-v1.1-free` | Data may be used to improve it, kept 30 days |
| `nemotron-3.5-lightning-free` | NVIDIA trial endpoint, logged |
| `nemotron-3.5-super-vl-free` | NVIDIA trial endpoint, logged |
| `jev-1.13-free` | Decision model, not chat |
