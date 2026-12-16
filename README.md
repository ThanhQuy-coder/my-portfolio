# DevPortfolio

Personal portfolio web application for a Backend / Full-stack Software Engineer, built to present engineering experience, technical profile, and Architecture Case Studies (distributed systems, microservices, and full-stack web) to recruiters and Tech Leads.

## Tech Stack

- **Core:** React `19.3.x`, TypeScript `6.0.x` (strict mode), Vite `8.4.x`
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`), `clsx`, `tailwind-merge`
- **Architecture:** Feature-based Modular Frontend (Static Data-Driven, zero backend runtime dependency)
- **Testing:** Vitest `5.1.x`, React Testing Library `16.3.x`, `@testing-library/jest-dom`, `jsdom`
- **Code Quality:** ESLint `10.17.x` (flat config), `typescript-eslint`, Prettier `3.10.x`
- **Hosting:** Static build deployed primarily to Cloudflare Pages (GitHub Pages supported as fallback)

## Prerequisites

- **Node.js:** `^20.19.0 || >=22.13.0` (Node.js `22 LTS` recommended; verified locally on `v22.18.0`)
- **npm:** `10.x` (bundled with Node.js)

## Getting Started

1. Clone the repository (`TODO(owner): replace <portfolio-repo> with this portfolio repository name`):

   ```bash
   git clone https://github.com/ThanhQuy-coder/<portfolio-repo>.git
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

| Command                | Description                                                               |
| :--------------------- | :------------------------------------------------------------------------ |
| `npm run dev`          | Start the Vite development server with HMR                                |
| `npm run build`        | Type-check (`tsc -b`) and produce the production static bundle in `dist/` |
| `npm run preview`      | Preview the production build locally                                      |
| `npm run lint`         | Run ESLint across the repository                                          |
| `npm run format`       | Format supported files in place with Prettier                             |
| `npm run format:check` | Check formatting without modifying files                                  |
| `npm test`             | Run Vitest in watch mode                                                  |
| `npm test -- --run`    | Run the Vitest test suite once (used in CI)                               |

## Project Structure

```text
.
├── .agents/                # Workspace AI prompts and workflow skills
├── .github/                # CI workflow and PR template
├── docs/                   # Architecture, conventions, glossary, tasks, ADRs
└── src/
    ├── app/                # Application entry, root layout, router placeholder, smoke test
    ├── components/ui/      # Reusable UI primitives (Card, Badge)
    ├── config/             # Environment-backed site configuration (site.ts)
    ├── features/projects/  # Case study types, static mock data, ProjectCard
    ├── lib/                # Shared utilities (cn)
    └── test/               # Vitest + RTL setup
```

## Deployment

### Primary: Cloudflare Pages

1. Connect the repository in Cloudflare Pages and target the `main` branch.
2. Set **Build command** to `npm run build` and **Build output directory** to `dist`.
3. Configure any public `VITE_*` environment variables in Cloudflare Pages project settings.
4. No custom Vite `base` path change is needed when serving from the root domain (`/`).

### Fallback: GitHub Pages

If deploying to a GitHub Pages project subpath (`https://<user>.github.io/<repo>/`), configure `base: '/<repo>/'` in `vite.config.ts` and record an ADR before enabling a Pages workflow (`TODO(owner): confirm whether a GitHub Pages fallback workflow is needed`).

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
- [Contributing Guide](./CONTRIBUTING.md)
- [Changelog](./CHANGELOG.md)
- [AI Agent Guide](./AGENTS.md)

## License

This project is licensed under the [MIT License](./LICENSE).

## Owner Action Items

- `TODO(owner)`: Provide the final portfolio repository URL, live production domain, and optional LinkedIn profile link.
- `TODO(owner)`: Replace sample entries in `src/features/projects/data/mock-projects.ts` with official Architecture Case Studies from the project repositories listed above.
