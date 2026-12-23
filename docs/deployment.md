# Deployment

The site is a SvelteKit app prerendered to static files. Every push to `main` publishes it to two hosts, each building it
independently from the same source.

| Target | URL | Deployed by |
| --- | --- | --- |
| GitHub Pages | <https://tiennm99.github.io/penny-pincher-provider> | `.github/workflows/github-pages.yml` |
| Cloudflare Pages | <https://penny-pincher-provider.pages.dev> | Cloudflare's Git integration |

The only difference is where the site sits on its domain. `BASE_PATH` sets that at build time: the workflow sets
`/penny-pincher-provider`, and Cloudflare leaves it empty. Canonical links always point at GitHub Pages (`SITE.url` in
`src/lib/site.js`), so search engines treat the two copies as one site.

## GitHub Pages setup

One repo setting, once: **Settings → Pages → Source → GitHub Actions**. The workflow checks the data, README, lint, types
and tests before it builds, so a bad provider file never reaches the site. Pull requests run the same checks and do not
deploy.

## Cloudflare Pages setup

The Pages project is connected to this repository through Cloudflare's Git integration. There is deliberately no Actions
workflow for it, since that would deploy a second time on every push.

Project **Settings → Build**:

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Build system version | v3 |

The output directory comes from `pages_build_output_dir` in `wrangler.jsonc`, and the Node version from `.nvmrc`.
`wrangler pages deploy` is rejected for a Git-connected project; push to `main` instead.

## Building locally

```sh
npm ci
npm run dev        # live reload, including edits to data/providers/
npm run verify     # every check the workflow runs, plus a build
```

To preview the GitHub Pages build, set the same base path for both commands:

```sh
BASE_PATH=/penny-pincher-provider npm run build
BASE_PATH=/penny-pincher-provider npm run preview
```

## Notes

- `404.html` is SvelteKit's fallback page. Both hosts serve it for unknown routes.
- Dated offers and promo prices drop out in the visitor's browser on the day after they end, without a rebuild. The
  README does not update by itself; it is regenerated when the data changes.
- `static/share.png` is the link preview image, 1200×630.
