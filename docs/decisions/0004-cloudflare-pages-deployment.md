# 0004. Cloudflare Pages Root-Path Deployment

- **Date:** 2026-12-18

## Context

Primary hosting moved from the GitHub Pages project subpath (`/my-portfolio/`) to **Cloudflare Pages** at the root path (`/`). With `base: '/my-portfolio/'` in `vite.config.ts`, the built `dist/index.html` requested `/my-portfolio/assets/*`. On Cloudflare Pages, those files do not exist under `/my-portfolio/assets/`, so Cloudflare Pages' SPA fallback returned `index.html` (`Content-Type: text/html`) and browsers rejected the module script and stylesheet due to MIME type mismatch.

## Decision

Set `base: '/'` in `vite.config.ts`, build for production via `npm run build` (`tsc -b && vite build`) outputting static assets to `dist/` without generating `dist/404.html`, and leave the legacy `gh-pages` scripts and devDependency in `package.json` untouched.

## Rationale

- **Root-relative asset emission:** Setting `base: '/'` emits `/assets/*` references in `dist/index.html` and sets `import.meta.env.BASE_URL` to `'/'`, which `RouterProvider` and `RouterLink` (`src/lib/router.tsx`, `src/lib/router-context.ts`) already support without runtime code changes.
- **Vitest config compatibility:** Keeping `vite.config.ts` as a plain `defineConfig({ ... })` object preserves compatibility with `mergeConfig(viteConfig, ...)` in `vitest.config.ts`.
- **Automatic Cloudflare Pages SPA fallback:** Omitting `dist/404.html` lets Cloudflare Pages serve `dist/index.html` automatically for unknown client-side routes such as `/projects/repairshop`, `/projects/sap`, and `/projects/ppe-landing-page`.
- **Minimal package footprint:** Leaving `package.json` and `package-lock.json` unmodified avoids unnecessary churn while switching hosting target.

## Consequences

- **Positive:** Clean root-path deployment on Cloudflare Pages with `npm run build` -> `dist/`, no extra Wrangler/redirects config needed, and working client-side deep-link reloads.
- **Negative / Trade-offs:** The unedited `predeploy` and `deploy` scripts in `package.json` now build with `base: '/'`, so they no longer target the `/my-portfolio/` GitHub Pages subpath unless `--base=/my-portfolio/` is passed explicitly or the scripts are removed in a later cleanup.

## Status

Accepted
