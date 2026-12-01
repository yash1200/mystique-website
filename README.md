<p align="center">
  <img src="static/brand/mystique-mark.svg" width="64" height="64" alt="Mystique logo" />
</p>

<h1 align="center">Mystique website</h1>

<p align="center">
  The landing page for <a href="https://github.com/yash1200/mystique">Mystique</a>, a fast desktop client for PostgreSQL, CockroachDB, MySQL, MariaDB, TiDB, SQLite, MongoDB and Amazon DocumentDB.
</p>

## Stack

- SvelteKit with Svelte 5 (runes)
- Tailwind CSS v4
- `@sveltejs/adapter-static`: every page is prerendered to plain HTML at build time

## Develop

You need Node 22+ (CI uses 26) and pnpm (the version is pinned in `package.json`).

```bash
pnpm install
pnpm dev          # http://localhost:5173
```

Other scripts:

```bash
pnpm check        # svelte-check + TypeScript
pnpm lint         # prettier + eslint
pnpm format       # prettier --write
```

## Build

```bash
pnpm build        # writes the static site to build/
pnpm preview      # serve the build locally
```

`build/` is a static site that any static host can serve, such as GitHub Pages, Netlify, Cloudflare Pages or S3.

- `index.html` is the prerendered landing page, with all content in the HTML.
- `404.html` is the SPA fallback for unknown paths.

To serve the site from a subpath, set `BASE_PATH` when building, for example `BASE_PATH=/mystique-website pnpm build`. Locally it is empty.

Every push to `main` runs `.github/workflows/deploy.yml`, which builds on Node 26 with `BASE_PATH` set to the repo name and publishes `build/` to GitHub Pages. You can also run it by hand from the Actions tab.

## Project layout

| Path                        | What it holds                                                                                                          |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `src/routes/+page.svelte`   | The whole landing page: nav, hero, features, databases, downloads                                                      |
| `src/routes/layout.css`     | `@font-face` rules, design tokens, card utilities, reveal styles and hero entrance keyframes                           |
| `src/routes/+layout.svelte` | Imports `layout.css`, sets the favicon and preloads Geist                                                              |
| `src/routes/+layout.ts`     | `prerender = true`                                                                                                     |
| `src/lib/reveal.ts`         | Scroll fade-in action (IntersectionObserver); elements on screen at load are never hidden                              |
| `src/lib/fonts/`            | Self-hosted Geist and Geist Mono (latin, woff2)                                                                        |
| `src/app.html`              | Title, description, canonical URL and Open Graph/Twitter tags                                                          |
| `static/`                   | Hero screenshot (AVIF at 800/1400/2400, JPEG at 800/1400/full; the full JPEG is the OG image), brand marks, robots.txt |

## Releasing a new app version

Download links point to versioned files on the app's GitHub release, so bump `VERSION` at the top of `src/routes/+page.svelte` after each Mystique release. The file names must match the release assets:

```bash
gh release view -R yash1200/mystique --json assets -q '.assets[].name'
```

## Brand

The logo, colours and tone follow the app's brand guide in [`mystique/static/brand`](https://github.com/yash1200/mystique/tree/main/static/brand). Use the dog mark as supplied and don't redraw it. Production connections are always shown in amber. Don't use purple or the Inter font.

## License

MIT, same as [Mystique](https://github.com/yash1200/mystique/blob/main/LICENSE).
