# Contributing Guide

Thank you for contributing to **DevPortfolio**. Follow these conventions so changes remain consistent, verifiable, and easy to review.

## Branch Naming

Always branch off `main` using lowercase kebab-case with one of the following prefixes:

- `feat/<short-slug>` — new UI sections, case study views, or features
- `fix/<short-slug>` — bug fixes, layout fixes, or broken link/accessibility repairs
- `docs/<short-slug>` — updates to `README.md`, `AGENTS.md`, `docs/`, or `.agents/`
- `chore/<short-slug>` — tooling, CI, dependency maintenance, or refactoring

## Commit Convention

Use [Conventional Commits](https://www.conventionalcommits.org/):

```text
<type>(<optional-scope>): <short imperative summary>
```

Common types: `feat`, `fix`, `docs`, `refactor`, `test`, `chore`, `ci`.

Examples:

- `feat(projects): add architecture trade-offs section to case study card`
- `docs(architecture): document github pages base path fallback`
- `test(app): cover missing env fallback in SiteConfig`

## Pull Request Workflow

1. Keep PRs focused on a single feature, fix, or documentation update.
2. Fill out [.github/pull_request_template.md](./.github/pull_request_template.md).
3. Update `docs/TASKS.md`, `docs/GLOSSARY.md`, `CHANGELOG.md`, or add an ADR in `docs/decisions/` if your change alters architecture, domain models, or dependencies.
4. Target the `main` branch and ensure GitHub Actions CI passes before merging.

## Required Checks Before Merge

Run all checks locally after your final edit and verify every command exits with code `0`:

```bash
npm run lint
npm run format:check
npm test -- --run
npm run build
```
