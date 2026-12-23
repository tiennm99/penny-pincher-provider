---
name: Qoder
url: https://qoder.com/pricing
summary: Coding agent for desktop, IDEs and terminal, with monthly credits and a short free trial
plans:
  - name: Lite
    access: own-app
    models: [other]
    training: opt-out
    catch: Works only in Qoder's own apps, and offers a smaller set of models than Pro. Credits do not roll over.
    tiers:
      - name: Lite
        price: 10
        currency: USD
        quota: 1,000 Credits per month
        promo:
          price: 4.9
          until: null
          note: First month of a first subscription
  - name: Pro
    access: own-app
    models: [qwen, deepseek, glm, kimi, minimax]
    training: opt-out
    catch: Works only in Qoder's own apps. Credits do not roll over.
    tiers:
      - name: Pro
        price: 20
        currency: USD
        quota: 2,000 Credits per month
        promo:
          price: 9.9
          until: null
          note: First month of a first subscription
free:
  - kind: trial
    url: https://docs.qoder.com/account/pricing
    quota: 300 Credits, valid 14 days
    requires: [account, unknown]
    access: own-app
    models: [qwen, deepseek, glm, kimi, minimax]
    training: opt-out
    catch: One trial per person, subject to verification. Afterwards you keep basic models with unpublished limits.
sources:
  - https://qoder.com/pricing
  - https://docs.qoder.com/account/pricing
  - https://docs.qoder.com/Credits
  - https://docs.qoder.com/user-guide/chat/model-tier-selector
  - https://qoder.com/privacy-policy
  - https://qoder.com/product-service
checked: 2026-12-23
changes:
  - date: 2026-12-23
    kind: added
    note: Added to the list
---

Qoder works as a desktop app, an IDE, a JetBrains plugin, a CLI and on mobile. It is run by Bright Zenith Private Limited in
Singapore. Pro+ costs $60 for 6,000 Credits and Ultra $200 for 20,000. Paid users can buy 1,500 more Credits for $20, valid one
month. The free trial starts by itself after your first sign-in. Trial and paid
users can also claim 100 Credits a day by hand, each valid 30 days; no end date is given. Prices are without tax.

### Models and credit rates

These are the reference rates for the models you can pick. Lite gets a "curated selection", listed only in the app.

| Model | Rate |
|---|---|
| Kimi-K3.1-Pro | 1.0x |
| GLM-5.3, Kimi-K2.8-Preview | 0.8x |
| Qwen3.8-Max, DeepSeek-V4-Pro | 0.5x |
| Qwen4-Max | 0.4x |
| Qwen3.8-Flash, DeepSeek-Flash, GLM-5.3-Flash, MiniMax-M3.1-Flash | 0.1x |

The "Efficient" setting, where Qoder picks a small model, is free for paid users for a limited time with no end date given. Qoder
estimates about 7 to 12 Credits for one agent request in the editor.

### Privacy

Qoder may use your content, with personal data removed, to develop its services. Turning off **Share & Improve** stops this for
new content, but the privacy policy says that choice depends on your plan.
