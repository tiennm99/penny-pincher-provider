# Adding or fixing a provider

Each provider is one file, `data/providers/<id>.md`: YAML facts at the top, free-form markdown notes below. The README
tables and the site are generated from these files, so never edit the tables in `README.md` by hand.

## Steps

1. Copy a similar file, for example `data/providers/groq.md` (free only) or `data/providers/command-code.md` (plans and a
   free offer). The file name is the id used in page and compare links, so do not rename it later.
2. Fill in the facts from the provider's **official** pages and list those pages under `sources`.
3. Set `checked` to the day you read them. It means every fact in the file was re-read that day.
4. Run `npm run readme` and `npm run verify`.

## Rules for the facts

`src/lib/data/schema.js` defines every field, allowed value and length limit, and `npm run data:check` enforces them.

- **One offer, one set of facts.** A provider can have several plans and free offers. Never mix facts of two offers.
- **Tiers with different model families are separate `plans` entries.** Every tier of a plan is shown with that plan's
  `models`, so a cheap tier must not inherit a model only the expensive tier has.
- Shared compare links are built from the names of plans, tiers and free offers. Renaming one breaks old links to it.
- **Do not turn silence into a promise.** If a page does not say whether a card is needed, add `unknown` to `requires`.
  Leave `training` out unless the terms or docs answer it.
- **Keep the provider's own unit** in `quota` and `limits`. Do not convert credits, requests or tokens. Write
  `not published` when there is no number, and `unofficial: true` when the number comes from somewhere else.
- **`price` is the regular monthly price.** Promo prices go in `promo`; an unpublished price is `null`.
- **`access`** says where the offer may be used: `any` (your own code), `ai-tools` (coding tools only), `own-app` (the
  provider's app only) or `unknown`.
- **`until`** is the last usable day in UTC.
- **`catch`** is the one thing a visitor would want to know before signing up.
- **`changes`** gets an entry for each price, quota, access or free-offer change a user would act on. It feeds the
  "What changed" page and the RSS feed.
- Exact model versions, per-model limits and yearly prices go in the notes.

Only the maintainer adds `referral` links.

## Keeping it fresh

```sh
npm run data:stale   # offers ending soon, and the oldest checks first
npm run data:links   # official and source links that look dead
```

The site marks a provider "May be out of date" 46 days after its last check, and "Not re-checked recently" after 90.

## Order

The free list shows ongoing offers first, then trials, then promos. Within each, the least signup comes first: no signup,
an account, a phone number or ID, then a card or deposit. Offers with limited availability come last.
`data/order.json` holds the maintainer's order, which is the default for plans and the tie-breaker for free offers.
Providers it does not name come last.
