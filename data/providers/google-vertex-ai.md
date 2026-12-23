---
name: Google Cloud Vertex AI
url: https://cloud.google.com/vertex-ai
summary: Google Cloud's enterprise home for Gemini and partner models, now called Gemini platform
free:
  - name: Express mode
    url: https://docs.cloud.google.com/gemini/platform/models/start/express-mode
    kind: trial
    quota: 90 days, 10 requests a minute on Gemini 2.5 models
    requires: [account]
    access: any
    models: [gemini]
    modelId: gemini-2.5-flash-lite
    training: never
    catch: Only for @gmail.com accounts new to Google Cloud. Access stops after 90 days unless you enable billing.
  - name: $300 Welcome credit
    url: https://docs.cloud.google.com/free/docs/free-cloud-features
    kind: trial
    status: ended
    quota: $300 of Google Cloud credit for 90 days
    requires: [account, card]
    access: any
    models: [gemini]
    training: never
    catch: Sign-ups or upgrades from Nov 16, 2026 cannot spend it on Gemini platform. It never covers Claude.
sources:
  - https://cloud.google.com/terms/google-cloud-express
  - https://docs.cloud.google.com/gemini/platform/resources/zero-data-retention
  - https://docs.cloud.google.com/gemini/platform/models/start/express-mode
  - https://docs.cloud.google.com/free/docs/free-cloud-features
checked: 2026-12-23
changes:
  - date: 2026-11-16
    kind: ended
    note: The $300 credit no longer pays for Gemini platform on new sign-ups or upgrades
---

Express mode needs no credit card or billing details. For new users it is the only free way to use Gemini on this platform.
Its terms allow business use only and forbid processing personal data.

### Express mode models

| Model | Requests a minute |
|---|---|
| `gemini-2.5-pro` | 10 |
| `gemini-2.5-flash` | 10 |
| `gemini-2.5-flash-lite` | 10 |
| `gemini-2.5-flash-image` | 10 |
| `gemini-3.1-pro-preview` | Dynamic |
| `gemini-3-flash-preview` | Dynamic |
| `gemini-3-pro-image` | Dynamic |
| `gemini-3.1-flash-image` | Dynamic |

Call `https://aiplatform.googleapis.com/v1/publishers/google/models/MODEL_ID:streamGenerateContent` with your API key in the
`x-goog-api-key` header. Express mode has no Gemini Live API.

### Welcome credit

The $300 credit still works for other Google Cloud services. It also does not pay for the Gemini API in AI Studio or for partner
models sold as a managed API, such as Claude. Those need a paid billing account.
