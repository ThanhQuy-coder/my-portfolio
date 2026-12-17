# Architecture Overview

**DevPortfolio** uses a **Feature-based Modular Frontend** architecture that is **Static Data-Driven** with zero backend runtime dependency. All portfolio metadata and Architecture Case Studies are typed at compile time in TypeScript and bundled by Vite into static assets for edge hosting.

## Data & Build Flow

```mermaid
flowchart LR
  Data["Static Data and Site Config (src/config/site.ts, src/features/projects/data/projects.ts)"] --> Features["Feature Modules (src/features/projects/)"]
  Lib["Core Utilities (src/lib/{utils,i18n,theme,router})"] --> UI["UI Primitives (src/components/ui/)"]
  Lib --> Features
  UI --> Features
  UI --> AppShell
  Features --> AppShell["App Shell, Pages, and Router (src/app/)"]
  Data --> AppShell
  AppShell --> Entry["DOM Entry (src/main.tsx, index.html)"]
  Entry --> Build["Vite Static Build (dist/, base: /my-portfolio/)"]
  Build --> Deploy["Static Hosting (GitHub Pages via gh-pages, Cloudflare Pages alternative)"]
```

## Directory Roles (`src/`)

| Directory / File         | Responsibility                                                                                  | Current Exports / Contents                                                                                                |
| :----------------------- | :---------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------ |
| `src/app/`               | Application root, layout shell, route matcher, pages, and integration tests                     | `App`, `AppLayout`, `AppRouter`, `pages/{home-page,case-study-page,not-found-page}.tsx`, `App.test.tsx`                   |
| `src/features/projects/` | Verified case study domain types, repository-grounded data, interactive SVG diagrams, and tests | `ProjectCaseStudy`, `projects`, `getProjectBySlug`, `SystemTopologyStage`, `ArchitectureDiagram`, `ProjectBand`           |
| `src/components/ui/`     | Reusable, domain-agnostic UI primitives                                                         | `SegmentedControl`, `SectionHeading`, `PosterWordmark`, `PolaroidFrame`, `MarqueeBand`, `Card` (+ subcomponents), `Badge` |
| `src/config/`            | Typed environment configuration backed by `import.meta.env`                                     | `SiteConfig`, `siteConfig` in `src/config/site.ts`                                                                        |
| `src/lib/`               | Framework-level helpers (`cn`, bilingual i18n, dark/light theme, History API router)            | `utils.ts`, `i18n.tsx`, `i18n-context.ts`, `theme.tsx`, `theme-context.ts`, `router.tsx`, `router-context.ts`             |
| `src/test/`              | Test harness setup for Vitest + React Testing Library                                           | `setup.ts` (`@testing-library/jest-dom/vitest`, `cleanup`)                                                                |
| `src/main.tsx`           | Browser mount point (`#root`) importing `src/index.css` and `App`                               | Root render inside `<StrictMode>`                                                                                         |
| `src/vite-env.d.ts`      | Vite client types and `ImportMetaEnv` declarations                                              | Typed `VITE_*` environment variables                                                                                      |

## Dependency Boundaries

Imports flow strictly upward toward `src/app/`. Lower layers must never import from higher or domain-specific layers:

| Layer                  | Allowed Internal Imports                                                               | Forbidden Imports                                |
| :--------------------- | :------------------------------------------------------------------------------------- | :----------------------------------------------- |
| `src/lib/`             | External utility packages (`clsx`, `tailwind-merge`) and React                         | `components/`, `features/`, `config/`, `app/`    |
| `src/config/`          | `import.meta.env` only                                                                 | `components/`, `features/`, `app/`, `lib/`       |
| `src/components/ui/`   | `src/lib/*`                                                                            | `src/features/`, `src/config/`, `src/app/`       |
| `src/features/<name>/` | `src/components/ui`, `src/lib/*`, `src/config/*`, files inside the same feature        | `src/app/`, private internals of another feature |
| `src/app/`             | `src/features/*` (public `index.ts`), `src/components/ui`, `src/config/*`, `src/lib/*` | —                                                |

### Boundary Guidelines

1. **Keep UI primitives domain-free:** `SegmentedControl`, `SectionHeading`, `PosterWordmark`, `PolaroidFrame`, `MarqueeBand`, `Badge`, and `Card` accept generic props and styling tokens, never `ProjectCaseStudy`.
2. **Expose features through barrels:** `src/app/` imports from `@/features/projects` (`src/features/projects/index.ts`) rather than reaching into internal feature subfolders.
3. **Centralize environment reads:** Only `src/config/site.ts` reads `import.meta.env`; components and features consume `siteConfig`.

## Static Build & Deployment

- **Type-check & bundle:** `npm run build` executes `tsc -b` (project references for `tsconfig.app.json` and `tsconfig.node.json`) followed by `vite build` with `base: '/my-portfolio/'`, emitting static files into `dist/`.
- **Primary host — GitHub Pages (`gh-pages`):** `src/lib/router.tsx` reads `import.meta.env.BASE_URL` so routes (`/`, `/projects/:slug`) resolve cleanly under `/my-portfolio/`. Running `npm run deploy` executes `predeploy` (building `dist/` and copying `dist/index.html` to `dist/404.html` for SPA deep-link reloads) and publishes `dist/` to the `gh-pages` branch (`https://thanhquy-coder.github.io/my-portfolio/`).
- **Alternative host — Cloudflare Pages:** Serving from a root domain (`/`) requires switching `base` back to `'/'` in `vite.config.ts` and running `npm run build` (`dist/` without `404.html`).
- **Architectural Decisions:** Significant structural changes are recorded under [docs/decisions/](./decisions/0001-record-architecture-decisions.md), [ADR-0002 (Client-Side Routing)](./decisions/0002-client-side-routing.md), and [ADR-0003 (GitHub Pages Deployment)](./decisions/0003-github-pages-deployment.md).
