# DevPortfolio

Personal portfolio web application for **Thanh Quy** (Backend & Full-stack Software Engineer), built to present engineering experience, technical architecture, and verified Case Studies (`RepairShop`, `SAP`, `PPE.LandingPage`) to recruiters and Tech Leads.

## Tech Stack

- **Core:** React `19.3.x`, TypeScript `6.0.x` (strict mode), Vite `8.4.x`
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`), `clsx`, `tailwind-merge`
- **Architecture:** Feature-based Modular Frontend (Static Data-Driven, zero backend runtime dependency)
- **Testing:** Vitest `5.1.x`, React Testing Library `16.3.x`, `@testing-library/jest-dom`, `jsdom`
- **Code Quality:** ESLint `10.17.x` (flat config), `typescript-eslint`, Prettier `3.10.x`
- **Hosting:** Static build deployed via `gh-pages` to GitHub Pages (Cloudflare Pages supported as alternative)

## Prerequisites

- **Node.js:** `^20.19.0 || >=22.13.0` (Node.js `22 LTS` recommended; verified locally on `v22.18.0`)
- **npm:** `10.x` (bundled with Node.js)

## Getting Started

1. Clone the repository:

   ```bash
   git clone https://github.com/ThanhQuy-coder/my-portfolio.git
   cd my-portfolio
   ```

2. Install dependencies:

   ```bash
   npm ci
   ```

3. Configure local environment variables (optional—`src/config/site.ts` ships with safe defaults):

   ```bash
   cp .env.example .env.local
   ```

   Update the `VITE_*` fields in `.env.local` with your profile details. Never store secrets in `VITE_*` variables because Vite embeds them into the static client bundle.

4. Start the development server:

   ```bash
   npm run dev
   ```

## Available Scripts

| Command                | Description                                                                                            |
| :--------------------- | :----------------------------------------------------------------------------------------------------- |
| `npm run dev`          | Start the Vite development server with HMR                                                             |
| `npm run build`        | Type-check (`tsc -b`) and produce the production static bundle in `dist/`                              |
| `npm run preview`      | Preview the production build locally                                                                   |
| `npm run deploy`       | Build via `predeploy` (with `dist/404.html` SPA fallback) and publish `dist/` to the `gh-pages` branch |
| `npm run lint`         | Run ESLint across the repository                                                                       |
| `npm run format`       | Format supported files in place with Prettier                                                          |
| `npm run format:check` | Check formatting without modifying files                                                               |
| `npm test`             | Run Vitest in watch mode                                                                               |
| `npm test -- --run`    | Run the Vitest test suite once (used in CI)                                                            |

## Project Structure

```text
.
├── .agents/                # Workspace AI prompts and workflow skills
├── .github/                # CI workflow and PR template
├── docs/                   # Architecture, conventions, glossary, tasks, ADRs
└── src/
    ├── app/                # Application entry, root layout, pages, router matcher, tests
    ├── components/ui/      # Reusable UI primitives (SegmentedControl, SectionHeading, Card, Badge)
    ├── config/             # Environment-backed site configuration (site.ts)
    ├── features/projects/  # Verified case study types, data, interactive SVG diagrams, ProjectBand
    ├── lib/                # Shared utilities (cn, i18n, theme, History API router)
    └── test/               # Vitest + RTL setup
```

## Deployment

### Primary: GitHub Pages (`gh-pages`)

- `vite.config.ts` sets `base: '/my-portfolio/'`, and the History API router (`src/lib/router.tsx`) reads `import.meta.env.BASE_URL` so deep links resolve under `/my-portfolio/`.
- Running `npm run deploy` executes `predeploy` (`npm run build` + copying `dist/index.html` to `dist/404.html` for SPA fallback) and pushes `dist/` to the `gh-pages` branch (`https://thanhquy-coder.github.io/my-portfolio/`).
- Recorded in [ADR-0003](./docs/decisions/0003-github-pages-deployment.md).

### Alternative: Cloudflare Pages (Root Domain)

If deploying to a root domain on Cloudflare Pages (`/`), set `base: '/'` in `vite.config.ts` (instead of `'/my-portfolio/'`), use `npm run build` with output directory `dist` (without `404.html`), and configure public `VITE_*` variables in project settings.

## Project Repositories

Featured engineering projects maintained under [ThanhQuy-coder](https://github.com/ThanhQuy-coder) (more repositories will be added over time):

- [RepairShop](https://github.com/ThanhQuy-coder/RepairShop.git)
- [SAP](https://github.com/ThanhQuy-coder/SAP)
- [PPE.LandingPage](https://github.com/ThanhQuy-coder/PPE.LandingPage.git)

## Documentation

- [Architecture Overview](./docs/ARCHITECTURE.md)
- [Coding & Testing Conventions](./docs/CONVENTIONS.md)
- [Domain Glossary](./docs/GLOSSARY.md)
- [Task Tracker & Session Log](./docs/TASKS.md)
- [Architecture Decision Records (ADRs)](./docs/decisions/0001-record-architecture-decisions.md)
- [ADR-0002: Client-Side Routing](./docs/decisions/0002-client-side-routing.md)
- [ADR-0003: GitHub Pages Deployment](./docs/decisions/0003-github-pages-deployment.md)
- [Contributing Guide](./CONTRIBUTING.md)
- [Changelog](./CHANGELOG.md)
- [AI Agent Guide](./AGENTS.md)

## License

This project is licensed under the [MIT License](./LICENSE).

## Owner Action Items

- `TODO(owner)`: Verify GitHub Pages source branch (`gh-pages`) in repository Settings -> Pages and set `VITE_SITE_URL` once the custom or production domain is finalized.
- `TODO(owner)`: Add optional LinkedIn profile or CV PDF link if desired.
