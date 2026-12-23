---
name: OpenAI Codex
url: https://chatgpt.com/codex/pricing/
summary: OpenAI's coding agent, included in every ChatGPT plan, with limited use on the free one
plans:
  - name: ChatGPT
    access: own-app
    tools: [codex]
    models: [gpt]
    training: opt-out
    catch: Chats and Codex share one allowance with 5-hour and weekly limits, and API use is billed separately.
    tiers:
      - name: Plus
        price: 20
        currency: USD
        quota: 17-180 GPT-6.2 Sol messages per 5 hours (estimate)
        limits: Weekly limit also applies, size not published
free:
  - kind: ongoing
    url: https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan
    quota: Limited Codex use, amount not published
    requires: [account, unknown]
    access: own-app
    models: [gpt]
    training: opt-out
    catch: OpenAI calls it limited trial access, and you may be asked to verify a phone number.
sources:
  - https://chatgpt.com/codex/pricing/
  - https://learn.chatgpt.com/docs/pricing
  - https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan
  - https://help.openai.com/en/articles/6950777-what-is-chatgpt-plus
  - https://help.openai.com/en/articles/5722486-how-your-data-is-used-to-improve-model-performance
checked: 2026-12-23
changes:
  - date: 2026-12-23
    kind: added
    note: Added to the list
---

Codex runs in the terminal, the desktop app, IDE extensions and the web. You sign in with ChatGPT instead of an API key. The Go
plan also has only limited trial access to Codex. Pro starts at $100 a month and has a weekly limit but no 5-hour limit.

OpenAI also lets Plus users share their allowance with participating tools through Sign in with ChatGPT. It does not work as a
general API key.

### Plus estimates per 5 hours

These are OpenAI's estimates for local messages, not fixed limits.

| Model | Messages |
|---|---|
| GPT-6.3 Astra | 18-150 |
| GPT-6.2 Sol | 17-180 |
| GPT-6.1 Terra | 35-285 |
| GPT-6 Luna | 350-3,000 |

### Privacy

OpenAI may train on personal accounts, Codex included. Turn off **Improve the model for everyone** under Settings, Data controls.
