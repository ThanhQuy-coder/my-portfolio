# Coding & Testing Conventions

These conventions reflect the active configuration in `tsconfig.app.json`, `tsconfig.node.json`, `eslint.config.js`, `.prettierrc`, `vitest.config.ts`, and the existing `src/` implementation.

## Naming Conventions

| Artifact                             | Convention                   | Existing Examples                                                          |
| :----------------------------------- | :--------------------------- | :------------------------------------------------------------------------- |
| Feature, UI, config, and lib files   | `kebab-case`                 | `project-card.tsx`, `mock-projects.ts`, `badge.tsx`, `site.ts`, `utils.ts` |
| App entry component & its test       | `PascalCase`                 | `src/app/App.tsx`, `src/app/App.test.tsx`                                  |
| React components, interfaces, types  | `PascalCase`                 | `ProjectCard`, `ProjectCaseStudy`, `SiteConfig`, `BadgeVariant`            |
| Functions, variables, config objects | `camelCase`                  | `cn`, `siteConfig`, `mockProjects`, `readEnv`                              |
| Public env variables                 | `VITE_` + `UPPER_SNAKE_CASE` | `VITE_SITE_NAME`, `VITE_OWNER_NAME`                                        |

## Imports & Module Resolution

- Use the `@/*` path alias (mapped to `./src/*`) for cross-directory imports (e.g., `@/components/ui`, `@/config/site`, `@/lib/utils`).
- Use relative imports (`./` or `../`) within the same directory or feature module (e.g., `../types` inside `src/features/projects/`).
- Follow `verbatimModuleSyntax`: always use `import type` when importing types or interfaces.

## TypeScript Strict Rules

Both `tsconfig.app.json` and `tsconfig.node.json` enforce:

- `"strict": true` — explicit types at module boundaries, no implicit `any`.
- **Ban `any`:** Use `unknown` with runtime narrowing or union/generic types instead.
- `"noUncheckedIndexedAccess": true` — array indexing (`arr[0]`) returns `T | undefined`; always narrow or guard before passing to props (see `sampleProject` handling in `src/app/router.tsx`).
- `"noUnusedLocals": true` and `"noUnusedParameters": true` — remove dead imports and variables.
- `"noFallthroughCasesInSwitch": true` and `"noUncheckedSideEffectImports": true`.

## CSS & Tailwind CSS v4

- Tailwind CSS v4 is loaded via `@import 'tailwindcss';` in `src/index.css` using `@tailwindcss/vite` (no `tailwind.config.js`).
- Compose conditional or merged classes with `cn()` from `@/lib/utils` (`clsx` + `tailwind-merge`).
- Define reusable UI variants via lookup maps (see `variantClasses` in `src/components/ui/badge.tsx`) rather than duplicating markup.
- Avoid inline `style={{ ... }}` unless dynamic runtime measurements require it.

## Testing Conventions (Vitest + React Testing Library)

- Place component/unit tests alongside source files as `*.test.tsx` or `*.spec.ts` (configured in `vitest.config.ts`).
- Global setup in `src/test/setup.ts` registers `@testing-library/jest-dom/vitest` matchers and runs `cleanup()` after each test.
- Import `describe`, `it`, `expect`, and test utilities explicitly from `vitest` and `@testing-library/react` (globals are not enabled).
- Prefer accessible queries (`getByRole`, `getByLabelText`, `getByText`) over `getByTestId` in assertions; reserve `data-testid` for structural disambiguation when needed.
- Never silently skip or weaken assertions; verify `npm test -- --run` passes after the final edit.

## Basic Accessibility (a11y)

- Use semantic HTML landmarks (`<header>`, `<main>`, `<section>`, `<article>`).
- Keep one `<h1>` per page and maintain sequential heading levels (`h1` → `h2` → `h3`; see `HomePlaceholderPage` and `CardTitle`).
- Associate section headings with `aria-labelledby` where appropriate (`aria-labelledby="sample-project-heading"`).
- Provide descriptive `alt` text for meaningful images and empty `alt=""` for decorative visuals.
- Ensure all interactive controls are native elements (`<a>`, `<button>`) with visible keyboard focus states.

## Formatting & Linting

- Prettier (`.prettierrc`): `semi: true`, `singleQuote: true`, `tabWidth: 2`, `trailingComma: "all"`, `printWidth: 100`.
- ESLint (`eslint.config.js`): flat config with `@eslint/js`, `typescript-eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh` (Vite preset), and `eslint-config-prettier`.
- Keep UI component files compatible with `react-refresh/only-export-components` (export components and TypeScript types cleanly).

## Allowed Libraries Policy

Current verified dependencies in `package.json`:

- **Production:** `react`, `react-dom`, `clsx`, `tailwind-merge`
- **Development / Tooling:** `vite`, `@vitejs/plugin-react`, `tailwindcss`, `@tailwindcss/vite`, `typescript`, `@types/react`, `@types/react-dom`, `@types/node`, `vitest`, `jsdom`, `@testing-library/react`, `@testing-library/dom`, `@testing-library/jest-dom`, `@testing-library/user-event`, `eslint`, `@eslint/js`, `globals`, `typescript-eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `prettier`, `eslint-config-prettier`

**Rule:** Do not install any new npm package (including routers, icon packs, or animation libraries) without explicit owner approval and an ADR if it introduces an architectural dependency.
