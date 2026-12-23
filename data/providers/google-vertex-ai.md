---
name: Google Cloud Vertex AI
url: https://cloud.google.com/vertex-ai
summary: Google Cloud's enterprise home for Gemini and partner models, now called Gemini platform
free:
  - name: Express mode
    url: https://docs.cloud.google.com/gemini/platform/models/start/express-mode
    kind: trial
    quota: 90 days; requests per minute on Gemini 3 models are dynamic
    requires: [account]
    access: any
    models: [gemini]
    modelId: gemini-3-flash-preview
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
  - https://docs.cloud.google.com/gemini/platform/models/model-versions
checked: 2026-12-23
changes:
  - date: 2026-11-16
    kind: ended
    note: The $300 credit no longer pays for Gemini platform on new sign-ups or upgrades
  - date: 2026-10-20
    kind: access
    note: Google's retirement date for Gemini 2.5 Pro, Flash and Flash-Lite passed; use the Gemini 3 previews
---

Express mode needs no credit card or billing details. For new users it is the only free way to use Gemini on this platform.
Its terms allow business use only and forbid processing personal data.

### Express mode models

| Model | Requests a minute |
|---|---|
| `gemini-3.1-pro-preview` | Dynamic |
| `gemini-3-flash-preview` | Dynamic |
| `gemini-3-pro-image` | Dynamic |
| `gemini-3.1-flash-image` | Dynamic |
| `gemini-2.5-flash-image` (retires March 15, 2027) | 10 |

The express mode page still lists `gemini-2.5-pro`, `gemini-2.5-flash` and `gemini-2.5-flash-lite` at 10 requests a minute, but
Google's model pages give October 20, 2026 as their retirement date. Newer models such as Gemini 3.8 Flash are not on the list.

Call `https://aiplatform.googleapis.com/v1/publishers/google/models/MODEL_ID:streamGenerateContent` with your API key in the
`x-goog-api-key` header. Express mode has no Gemini Live API.

### Welcome credit

The $300 credit still works for other Google Cloud services. It also does not pay for the Gemini API in AI Studio or for partner
models sold as a managed API, such as Claude. Those need a paid billing account.
