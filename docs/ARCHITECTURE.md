# Architecture Overview

**DevPortfolio** uses a **Feature-based Modular Frontend** architecture that is **Static Data-Driven** with zero backend runtime dependency. All portfolio metadata and Architecture Case Studies are typed at compile time in TypeScript and bundled by Vite into static assets for edge hosting.

## Data & Build Flow

```mermaid
flowchart LR
  Data["Static Data and Site Config (src/config/site.ts, src/features/*/data/)"] --> Features["Feature Modules (src/features/projects/)"]
  UI["UI Primitives and Utilities (src/components/ui/, src/lib/utils.ts)"] --> Features
  UI --> AppShell
  Features --> AppShell["App Shell and Router (src/app/App.tsx, layout.tsx, router.tsx)"]
  Data --> AppShell
  AppShell --> Entry["DOM Entry (src/main.tsx, index.html)"]
  Entry --> Build["Vite Static Build (dist/)"]
  Build --> Deploy["Static Hosting (Cloudflare Pages primary, GitHub Pages fallback)"]
```

## Directory Roles (`src/`)

| Directory / File         | Responsibility                                                    | Current Exports / Contents                                              |
| :----------------------- | :---------------------------------------------------------------- | :---------------------------------------------------------------------- |
| `src/app/`               | Application root, layout shell, routing entry, and smoke test     | `App`, `AppLayout`, `AppRouter` (`HomePlaceholderPage`), `App.test.tsx` |
| `src/features/projects/` | Case study domain types, static mock data, and feature UI         | `ProjectCaseStudy`, `ProjectStatus`, `mockProjects`, `ProjectCard`      |
| `src/components/ui/`     | Reusable, domain-agnostic UI primitives                           | `Card` (+ subcomponents), `Badge`, `BadgeVariant`                       |
| `src/config/`            | Typed environment configuration backed by `import.meta.env`       | `SiteConfig`, `siteConfig` in `src/config/site.ts`                      |
| `src/lib/`               | Framework-level helper utilities with no domain knowledge         | `cn()` class merger in `src/lib/utils.ts`                               |
| `src/test/`              | Test harness setup for Vitest + React Testing Library             | `setup.ts` (`@testing-library/jest-dom/vitest`, `cleanup`)              |
| `src/main.tsx`           | Browser mount point (`#root`) importing `src/index.css` and `App` | Root render inside `<StrictMode>`                                       |
| `src/vite-env.d.ts`      | Vite client types and `ImportMetaEnv` declarations                | Typed `VITE_*` environment variables                                    |

## Dependency Boundaries

Imports flow strictly upward toward `src/app/`. Lower layers must never import from higher or domain-specific layers:

| Layer                  | Allowed Internal Imports                                                               | Forbidden Imports                                |
| :--------------------- | :------------------------------------------------------------------------------------- | :----------------------------------------------- |
| `src/lib/`             | External utility packages (`clsx`, `tailwind-merge`) only                              | `components/`, `features/`, `config/`, `app/`    |
| `src/config/`          | `import.meta.env` only                                                                 | `components/`, `features/`, `app/`, `lib/`       |
| `src/components/ui/`   | `src/lib/*`                                                                            | `src/features/`, `src/config/`, `src/app/`       |
| `src/features/<name>/` | `src/components/ui`, `src/lib/*`, `src/config/*`, files inside the same feature        | `src/app/`, private internals of another feature |
| `src/app/`             | `src/features/*` (public `index.ts`), `src/components/ui`, `src/config/*`, `src/lib/*` | —                                                |

### Boundary Guidelines

1. **Keep UI primitives domain-free:** `Badge` and `Card` accept generic props and styling variants (`BadgeProps`, `CardProps`), never `ProjectCaseStudy`.
2. **Expose features through barrels:** `src/app/` imports from `@/features/projects` (`src/features/projects/index.ts`) rather than reaching into internal feature subfolders.
3. **Centralize environment reads:** Only `src/config/site.ts` reads `import.meta.env`; components and features consume `siteConfig`.

## Static Build & Deployment

- **Type-check & bundle:** `npm run build` executes `tsc -b` (project references for `tsconfig.app.json` and `tsconfig.node.json`) followed by `vite build`, emitting static files into `dist/`.
- **Primary host — Cloudflare Pages:** Serves from root (`/`), requires no Vite `base` override. Build command: `npm run build`; output directory: `dist`. Public `VITE_*` variables are configured in Cloudflare Pages settings.
- **Fallback host — GitHub Pages:** Deploying under a repository subpath (`/<repo>/`) requires setting `base` in `vite.config.ts` (`TODO(owner): decide whether a GitHub Pages subpath configuration and deploy workflow are needed`).
- **Architectural Decisions:** Significant structural changes are recorded as ADRs under [docs/decisions/](./decisions/0001-record-architecture-decisions.md).
