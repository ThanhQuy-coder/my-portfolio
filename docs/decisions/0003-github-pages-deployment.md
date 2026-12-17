# 0003. GitHub Pages Subpath Deployment via gh-pages

- **Date:** 2026-12-16

## Context

The repository is hosted at `https://github.com/ThanhQuy-coder/my-portfolio.git` and needs to be published statically to GitHub Pages under the repository subpath `/my-portfolio/` (`https://thanhquy-coder.github.io/my-portfolio/`). Because GitHub Pages serves project sites from a subpath and returns `404.html` for unknown client-side URLs (such as `/my-portfolio/projects/repairshop`), both asset URLs and the History API router must support the subpath base, and `dist/404.html` must mirror `dist/index.html` for direct deep-link reloads.

## Decision

Configure `base: '/my-portfolio/'` in `vite.config.ts`, make `RouterProvider` and `RouterLink` (`src/lib/router.tsx`, `src/lib/router-context.ts`) read `import.meta.env.BASE_URL`, install `gh-pages` as a `devDependency`, and add `predeploy` (`npm run build` + copying `dist/index.html` to `dist/404.html`) and `deploy` (`gh-pages -d dist`) scripts in `package.json`.

## Rationale

- **`import.meta.env.BASE_URL` integration:** Stripping and prepending the Vite base path inside the router keeps internal route definitions clean (`/`, `/projects/:slug`) while generating valid `/my-portfolio/...` browser URLs and `<a href>` attributes.
- **Explicit `predeploy` `404.html` copy:** Allows direct reloads on `/my-portfolio/projects/repairshop`, `/my-portfolio/projects/sap`, and `/my-portfolio/projects/ppe-landing-page` on GitHub Pages without altering standard `npm run build` output for root-domain hosts.
- **CLI `gh-pages` deployment:** Enables one-command publishing (`npm run deploy`) directly to the `gh-pages` branch without waiting for extra CI workflow setup.

## Consequences

- **Positive:** Single-command reproducible deployment (`npm run deploy`) to `https://thanhquy-coder.github.io/my-portfolio/` with deep-link support.
- **Negative / Trade-offs:** Deploying to a root custom domain or Cloudflare Pages root path later requires changing `base` in `vite.config.ts` back to `'/'` (or parameterizing it via an environment variable) and omitting `404.html` on Cloudflare Pages.

## Status

Superseded by [ADR-0004](./0004-cloudflare-pages-deployment.md)
