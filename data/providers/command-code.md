---
name: Command Code
url: https://commandcode.ai/pricing
summary: Coding agent (CLI, desktop, VS Code) with credit plans, plus an API for open and closed models
plans:
  - name: Go
    access: own-app
    models: [deepseek, glm, kimi, qwen, minimax, gpt, grok, mimo, hunyuan, step, mistral, nemotron, other]
    training: varies
    catch: Works only inside Command Code, may show ads, and has no Claude or Gemini. Price excludes a processing fee.
    tiers:
      - name: Go
        price: 1
        currency: USD
        quota: Up to $10 of model usage
        limits: $3 per 5 hours, $6 per week
  - name: Command Code
    access: any
    tools: [claude-code, codex, opencode]
    models: [deepseek, glm, kimi, qwen, minimax, claude, gpt, gemini, grok, mimo, hunyuan, step, mistral, nemotron, other]
    training: varies
    catch: Prices exclude a processing fee, and "up to" credits depend on the model. Claude Opus and Fable need Max.
    tiers:
      - name: GOAT
        price: 10
        currency: USD
        quota: Up to $100 of model usage
        limits: Up to $20 per 5 hours, $50 per week
      - name: Pro
        price: 20
        currency: USD
        quota: Up to $110 of model usage
        limits: Up to $22 per 5 hours, $55 per week
      - name: Max 10×
        price: 100
        currency: USD
        quota: $150 of model usage
        limits: $45 per 5 hours, $90 per week
      - name: Max 20×
        price: 200
        currency: USD
        quota: $300 of model usage
        limits: $90 per 5 hours, $180 per week
free:
  - kind: ongoing
    url: https://commandcode.ai/docs/provider
    quota: 4 free models, 1,000 requests a day each
    requires: [account, deposit]
    access: any
    models: [other]
    modelId: recursive/flint-v1.1:free
    training: yes
    catch: Your account must hold at least $1 of credits before a session starts.
api:
  openai: https://api.commandcode.ai/provider/v1
  anthropic: https://api.commandcode.ai/provider
sources:
  - https://commandcode.ai/pricing
  - https://commandcode.ai/docs/resources/pricing-limits
  - https://commandcode.ai/docs/plans/goat
  - https://commandcode.ai/docs/moat
  - https://commandcode.ai/docs/provider
checked: 2026-12-23
changes:
  - date: 2026-12-23
    kind: free
    note: Free models are now Glyph Cluster, Crux Alpha, Flint 1.1 and Beam 1.0 Contributor, 1,000 requests a day each
---

Each model on Go, GOAT and Pro has its own allowance, drawn from one shared pool. GOAT gives the full $100 on DeepSeek V4.1
Flash, GLM-5.3 Flash and Ling 3.1 Flash, $60 on GLM-5.3 and Kimi K3.1 Pro, $15–20 on most others and $10 on Claude Sonnet.
Go may show ads. Top-up credits never expire and skip the 5-hour and weekly limits.

### Models by plan

- **Go:** open models plus a few closed ones (GPT-6 Luna, Grok 4.5, Qwen 4 Max).
- **GOAT:** adds GLM-5.4, Step 5, Claude Sonnet 5.6 and Haiku 5.5, Gemini 3.8 Flash and Grok 4.7.
- **Pro:** adds more Claude, GPT and Gemini.
- **Max:** adds Claude Opus and Fable.

### MOAT membership

**$10/month or $60/year.** A separate membership, not a quota: up to 70% off list price on requests paid with credits
(GLM-5.3 Flash 70%, DeepSeek V4.1 Flash and GLM-5.3 60%, Kimi K3.1 Pro 50%), with no usage windows.

### Free models

Requests cost no credits. Limits are per account and reset at 00:00 UTC.

| Model ID | Daily limit | Free until |
|---|---|---|
| `stealth/glyph-cluster:free` | 1,000 requests | Stealth preview lasts |
| `stealth/crux-alpha:free` | 1,000 requests | Jan 5, 2027 00:00 UTC |
| `recursive/flint-v1.1:free` | 1,000 requests | Free tier lasts |
| `reflection/beam-contributor:free` | 1,000 requests | Free tier lasts |

All four may keep prompts and outputs and train on them; they refuse to run with `CMD_ZDR=1`.

### API notes

Claude models answer on `/v1/messages` only; most others use `/chat/completions` or `/responses`. From Dec 23, 2026 23:59 UTC,
GOAT, Pro and Max API requests must carry a session ID. Claude Code, Codex, OpenCode, Kilo Code, Crush and Goose already
send one.
