---
name: find-free-providers
description: Find LLM API providers that offer free models, using models.dev as the lead list, validate each one against the provider's own model list and pricing/docs pages, and suggest which to add to (or refresh in) data/providers/. Use when asked to find new free providers, check whether a named provider has free models, check models.dev, or re-check the free models of providers already listed.
---

# Find free providers

models.dev (<https://models.dev>, data at <https://models.dev/api.json>, source
`github.com/sst/models.dev`) lists providers and per-model prices. It is a lead
list, not proof: it lags behind providers, keeps old promos, and records no
access rules (card, top-up, plan, client-only). Every suggestion must be
confirmed on the provider's own pages.

## 1. Collect candidates

```sh
python3 -I .claude/skills/find-free-providers/scripts/free-models.py --help
```

- Named providers: `--providers kilo,zenmux,cline-pass` (models.dev ids).
- New leads only: `--new-only --min-free 2`.
- `--json` for machine-readable output; `--include-deprecated` to see ended promos.

A provider shows `LISTED (...)` with the data files that already mention its name, id
or domain; check the match is the same product (an `opencode.ai` hit may be
Console, not Go). `NEW` means no match.

Drop obvious noise before validating:
- `$0` entries that are really plan-included models (`*-coding-plan`,
  `*-token-plan` providers) or routers that bill the routed model
  (`openrouter/auto`); a coding plan goes under `plans`, not `free`.
- Models with no price filled in rather than a real `$0` price.

## 2. Validate each candidate on the provider's own sources

For each provider, record a source URL and quote for every claim:

1. **Live model list:** `curl -s <api-base>/models` (base from the script's
   `api:` line). Confirm the free model ids exist; many providers list more free
   models than models.dev (`:free` / `-free` suffix, or `$0` pricing fields).
2. **Pricing and docs pages:** free models, daily/RPM limits, end dates of
   promos.
3. **Access rules:** sign-up only, card, minimum credit or top-up, paid plan,
   API vs. client-only (some free models work only inside the vendor's IDE/CLI;
   those do not count as a free API).
4. **Data terms:** logging, retention, training on prompts (privacy policy,
   per-model notes).
5. **Red flags:** anonymous operator, no terms or privacy policy, models that do
   not match the marketing, or closed models sold far below list price (likely
   resold subscriptions).

Many sites are JavaScript apps: a plain fetch returns only the title. Render
them with a headless browser tool if one is available, or ask the user for the
page text.

## 3. Suggest, then wait

Show the user one table: provider, verdict (add / refresh / skip), free models
and limits, access rule, caveats, and source links. Give a one-line reason for
every skip. Do not edit any data file until the user picks what to add.

## 4. Add the approved entries

Follow `docs/contributing.md`: one file per provider in `data/providers/`.

- Copy the shape of `data/providers/groq.md`; put limit tables, end dates per
  model and setup tips in the notes.
- When a re-check changes a price, quota, access rule or free offer, show the user
  the old value, the new value, a short quote and its URL, and add a `changes` entry.
- Set `checked` only when the official pages were really read that day.
- Add a referral only when the user supplies it, in `referral.url`.
- Add the id to `data/order.json` only when the user gives it a place.
- Run `npm run readme` and `npm run verify`.
- Commit and push only when the user asks.

To choose what to re-check, start from `npm run data:stale`.
