---
name: AxForge
url: https://axforge.ai/free-llm-api/
summary: Open models served from Sweden and Spain, with monthly free tokens and coding plans in euros
free:
  - kind: ongoing
    quota: 3M tokens every 30 days, shared by 10 chat models
    requires: [account, card]
    access: any
    models: [qwen, deepseek, glm, mimo, gemma, nemotron, other]
    modelId: glm-5.3-flash
    training: never
    catch: The card is only checked, not charged. One call at a time, and paid calls go first.
api:
  openai: https://api.axforge.ai/v1
  anthropic: https://api.axforge.ai
sources:
  - https://axforge.ai/free-llm-api/
  - https://axforge.ai/pricing/
  - https://coder.axforge.ai/
  - https://axforge.ai/terms.html
  - https://axforge.ai/privacy.html
  - https://axforge.ai/legal-notice/
checked: 2026-12-23
changes:
  - date: 2026-12-23
    kind: added
    note: Added to the list
---

Run by AxForge LTD (Cork, Ireland) on its own machines in Stockholm and Málaga. Each card unlocks the free tokens once in 12
months, and prepaid cards do not work. The terms call the allowance a launch offer that may change with notice.

### Coder plans, in euros

| Plan | Price a month | Tokens a month | Calls at once |
|---|---|---|---|
| Noob | €6 | 200M | 4 |
| Coder | €12 | 400M | 4 |
| Pro | €24 | 800M | 4 |

Plan tokens replace the free ones and do not carry over. They work with `qwen3.8-27b`, `mimo-v2.6-flash` and `glm-5.3-flash` in
Claude Code, Codex, Cline, OpenCode and other tools, and include web search for your agent. From 00:00 to 07:00 CET, tokens count
30% less.

### Free models

Qwen3.8 27B, Qwen3.8 Flash Next, Qwen4 35B, DeepSeek-V4.1-Flash, GLM-5.3-Flash, MiMo-V2.6-Flash, Gemma 4 26B, Inkling 2 Mini,
Nemotron 3.5 Lightning and Phi-4.

### Privacy

Prompts and completions are never written to disk, logs or backups, and never train models.
