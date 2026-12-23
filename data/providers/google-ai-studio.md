---
name: Google AI Studio
url: https://aistudio.google.com/
summary: Google's developer platform for the Gemini API, with a free tier that needs no billing account
free:
  - kind: ongoing
    quota: not published
    requires: [account]
    access: any
    models: [gemini, gemma]
    modelId: gemini-3.8-flash
    training: yes
    catch: Chat model limits show only inside AI Studio. Some projects need a phone device check. Top Gemini models are paid only.
api:
  openai: https://generativelanguage.googleapis.com/v1beta/openai/
sources:
  - https://aistudio.google.com/docs/pricing
  - https://aistudio.google.com/docs/rate-limits
  - https://aistudio.google.com/docs/billing
  - https://aistudio.google.com/docs/verification
  - https://aistudio.google.com/docs/deprecations
  - https://aistudio.google.com/docs/terms
checked: 2026-12-23
changes:
  - date: 2026-12-18
    kind: free
    note: Gemini Helium was released and is free of charge on the free tier
  - date: 2026-12-01
    kind: free
    note: Gemini 2.5 Pro now routes to 3.8 Flash and Gemini 2.5 Flash routes to 3.5 Flash-Lite
---

Limits are per project and depend on your usage tier. The daily request count resets at midnight Pacific time.

### Published free limits

Google publishes free-tier numbers only for some special-purpose models, not for the Flash, Helium, Hydrogen or Gemma chat models:

| Model | Requests/min | Tokens/min | Requests/day |
|---|---|---|---|
| Gemini Decision 1 and 2 (classification and scoring) | 200 | 50K | 10,000 |
| Gemini Transcribe 1 | 30 | 100K | 300 |
| Gemini Live 1 | 5 | 65K | 20 |

### Free models

- **Text:** Gemini Helium, Gemini 4 Hydrogen, Gemini 3.8 Flash, 3.6 Flash, 3.5 Flash-Lite, 3.1 Flash-Lite, 3 Flash Preview and
  Gemma 4. Gemini 2.5 Flash-Lite is free too, but only for accounts that already used a Gemini 2.5 model.
- **Audio and live:** the Gemini Live, Live Translate, Transcribe and Flash TTS models.
- **Other:** Gemini Decision, Gemini Embedding and Gemini Robotics ER 2.

Paid only: Gemini 4 Carbon, Gemini 4 Neon, Gemini 3.1 Pro Preview, and the image, video and music models.

### Retired names

Gemini 4 Argon routes to 4 Carbon, 3.7 Flash to 3.8 Flash and 3.5 Flash to 3.6 Flash. Gemini 3.1 Flash-Lite shuts down on
May 7, 2027.

### Verification

Extra projects, and projects made outside AI Studio, may return `403 FREE_TIER_VERIFICATION_REQUIRED` until you scan a QR code
with a phone. No phone number is shared.

### Privacy

On the free tier Google may use prompts and responses to improve its products, and people may read them. Accounts in the EEA,
Switzerland and the UK get the paid-tier data terms, but apps offered to users there must use the paid tier.
