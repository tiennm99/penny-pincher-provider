---
name: InferAll
url: https://inferall.ai/pricing
summary: Gateway with free open models served through NVIDIA NIM, plus paid access to closed models
free:
  - name: No card
    url: https://inferall.ai/docs/rate-limits
    kind: ongoing
    quota: 25 trial calls, then 25 calls a day
    requires: [account]
    access: any
    models: [nemotron, glm, kimi, qwen, minimax, other]
    modelId: nvidia/nemotron-3-ultra-550b-a55b
    catch: Shared across all your keys and models. Resets at 00:00 UTC; over the limit you get HTTP 402.
  - name: $5 activation
    url: https://inferall.ai/docs/rate-limits
    kind: ongoing
    quota: 50 chat calls a day
    requires: [account, deposit]
    access: any
    models: [nemotron, glm, kimi, qwen, minimax, other]
    modelId: nvidia/nemotron-3-ultra-550b-a55b
    catch: Needs a one-time $5 payment, which becomes balance for paid models.
api:
  openai: https://api.inferall.ai/v1
  anthropic: https://api.inferall.ai
sources:
  - https://inferall.ai/pricing
  - https://inferall.ai/docs/rate-limits
  - https://inferall.ai/models
  - https://api.inferall.ai/v1/models
  - https://inferall.ai/docs
  - https://inferall.ai/security
checked: 2026-12-23
changes:
  - date: 2026-12-23
    kind: free
    note: Qwen4 35B-A3B joined the free models. Mistral Large 4 and Step 5 Preview are no longer in the free model list
---

Run by Kindly Robotics, Inc.

### Free models

- `nvidia/nemotron-3-ultra-550b-a55b`
- `nvidia/nemotron-3.5-super-vl-120b-a12b`
- `nvidia/nemotron-3.5-lightning-30b-a3b`
- `nvidia/nemotron-3.5-bolt-e4b`
- `nvidia/nemotron-3-nano-omni-30b-a3b-reasoning`
- `moonshotai/kimi-k3.1-pro`
- `z-ai/glm-5.3-flash`
- `minimaxai/minimax-m3.1-flash`
- `qwen/qwen4-35b-a3b`
- `poolside/laguna-xs-2.1`
- `thinkingmachines/inkling-2-mini`, `thinkingmachines/inkling-2-small`

A translation model and a calibration model are free too. The pricing page still names Mistral Large 4, but the model list does
not have it. NVIDIA retires NIM models on its own schedule.

The [model page](https://inferall.ai/models) and the model API list the same 14 free models. If a free model answers with a 402
before you reach the limit, the site says you may have started a checkout and must finish it first.

### Setup

- Automatic routing may answer with another model. Send `X-Inferall-Routing: exact` to prevent it.
- In Claude Code, set `ANTHROPIC_MODEL` and `ANTHROPIC_DEFAULT_HAIKU_MODEL` to a free model ID. Without credits, plain Claude
  model names are refused.

### Paid tiers

The $5 activation also adds $5 a month of paid-model usage. Starter ($9/month) allows 2,000 chat requests a day on the free
models. Pro ($29/month) allows 5,000 and includes $20 a month of paid-model usage.

### Privacy

The gateway logs request metadata. It says not storing prompts and answers is its intent, but that this is not yet verified.
Free models run on NVIDIA NIM, whose trial terms say use is logged.
