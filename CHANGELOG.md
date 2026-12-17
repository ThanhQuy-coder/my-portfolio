# Changelog

All notable changes to **DevPortfolio** will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Changed

- Switched default Vite `base` from `'/my-portfolio/'` to `'/'` for Cloudflare Pages root-path deployment, updated deployment documentation, and recorded [ADR-0004](./docs/decisions/0004-cloudflare-pages-deployment.md) (superseding [ADR-0003](./docs/decisions/0003-github-pages-deployment.md)).

### Added

- Minimal Vite + React 19 + TypeScript (strict) + Tailwind CSS v4 + Vitest + ESLint + Prettier project skeleton (`src/app/`, `src/features/projects/`, `src/components/ui/`, `src/config/site.ts`, `src/lib/utils.ts`, and `App` smoke test).
- Project documentation and AI Agent workflow suite (`README.md`, `AGENTS.md`, `GEMINI.md`, `CLAUDE.md`, `CONTRIBUTING.md`, `docs/`, `.agents/prompts/`, `.agents/skills/`).
- GitHub Actions CI workflow (`.github/workflows/ci.yml`) and Pull Request template (`.github/pull_request_template.md`).
- Full **Architectural System Blueprint** portfolio UI with dark-default and light themes, bilingual (`EN | VI`) switcher, zero-dependency History API routing (`/`, `/projects/:slug`, 404), interactive SVG system topology and per-project architecture diagrams, verified Case Study data for `RepairShop`, `SAP`, and `PPE.LandingPage`, expanded unit/integration tests, and [ADR-0002](./docs/decisions/0002-client-side-routing.md).
- GitHub Pages deployment support via `gh-pages` (`base: '/my-portfolio/'` in `vite.config.ts`, `BASE_URL`-aware History API router, `predeploy` `dist/404.html` SPA fallback, `npm run deploy`, and [ADR-0003](./docs/decisions/0003-github-pages-deployment.md)).
