# 0002. Zero-Dependency History API Client-Side Routing

- **Date:** 2026-12-16

## Context

Each portfolio Case Study (`RepairShop`, `SAP`, `PPE.LandingPage`) needs a shareable canonical URL (`/projects/repairshop`, `/projects/sap`, `/projects/ppe-landing-page`), browser Back/Forward navigation, direct URL loading on static edge hosting (Cloudflare Pages), keyboard focus management, and an explicit Not Found state for unknown paths. The repository currently installs only React, React DOM, `clsx`, and `tailwind-merge` as runtime dependencies and aims to stay lean without unnecessary external libraries.

## Decision

Implement a lightweight, zero-dependency client-side router using the browser History API (`window.history.pushState`, `replaceState`, and `popstate` events) in `src/lib/router.tsx` / `src/lib/router-context.ts`, paired with route matching in `src/app/router.tsx` and dedicated page components under `src/app/pages/`.

## Rationale

- **Minimal footprint:** Four static routes (`/`, `/projects/:slug`, and Not Found fallback) do not require nested loaders, dynamic code-split router manifests, or external router packages.
- **Native browser semantics:** `RouterLink` renders real `<a href>` elements so middle-click, modifier keys, screen readers, and SEO crawlers work naturally while left-clicks intercept via `pushState`.
- **Accessibility & deep linking:** Route changes manage document titles, hash anchors (`/#systems`, `/#contact`), scroll restoration, and focus movement onto the destination `<h1>`.
- **Static hosting alignment:** Cloudflare Pages serves `index.html` automatically for unknown static file paths when no `404.html` overrides SPA fallback, allowing direct URL loads of `/projects/:slug`.

## Consequences

- **Positive:** Zero added runtime bundle weight or `package.json` dependency churn; full TypeScript strict safety across `ProjectSlug` routes.
- **Negative / Trade-offs:** If the portfolio later expands into deeply nested layouts, search-param schemas, or route-level data loaders, migrating `RouterProvider` and `RouterLink` to `react-router` or `@tanstack/react-router` will require a dedicated ADR.

## Status

Accepted
