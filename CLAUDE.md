# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

A curated list of free LLM APIs and cheap AI coding plans. The facts live in data files; the README tables and a static
SvelteKit site (search, filters, compare, change log) are generated from them.

## Layout

- `data/providers/<id>.md`: one provider per file, YAML facts plus markdown notes. The only place to edit facts.
- `data/order.json`: the maintainer's order. Change it only when the user asks.
- `data/tools.json`: non-provider links such as AgentKit.
- `data/readme-template.md`: README text around the tables. `README.md` is generated; never edit it by hand.
- `src/lib/data/schema.js`: every field, allowed value and length limit.
- `src/lib/finder.js`, `compare.js`, `offers.js`: filter, sort and compare logic, covered by tests.
- `src/routes/`: the site. `scripts/`: data, README and link checks.

## Commands

- `npm run dev`: local site. `npm run readme`: regenerate `README.md`. `npm run verify`: every check plus a build.
- `npm run data:stale`: what to re-check next. `npm run data:links`: links that look dead.

## Rules

- Follow [docs/contributing.md](docs/contributing.md) when adding or changing a provider. To find or validate free
  providers, use the `find-free-providers` skill (`.claude/skills/find-free-providers/`).
- Filters must match a single offer. Never combine facts from two offers of one provider.
- Show missing facts as missing ("not stated", "not checked"). No scores, ratings or converted quotas.
- Referral links go on provider names and buttons. Copy them exactly, never invent one, and keep the one-line disclosure
  in the site footer and the README. A referral must not affect sorting or filters.
- Hosting and builds: [docs/deployment.md](docs/deployment.md).
