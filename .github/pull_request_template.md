## Summary

<!-- Describe what changed and why. Link related tasks from docs/TASKS.md if applicable. -->

## Verification Checklist

- [ ] `npm run lint` passes with zero errors or warnings
- [ ] `npm run format:check` passes
- [ ] `npm test -- --run` passes without skipped or weakened assertions
- [ ] `npm run build` (`tsc -b && vite build`) succeeds cleanly

## Configuration & Environment

- [ ] No real secrets, tokens, or `.env` / `.env.local` files are committed
- [ ] Changes to `src/config/site.ts` or `.env.example` are documented (leave N/A if unchanged)
- [ ] No unapproved npm dependencies were added to `package.json`

## UI & Accessibility (if applicable)

- [ ] Checked responsive behavior across mobile and desktop viewports
- [ ] Verified semantic HTML landmarks, heading hierarchy, `alt` text, and keyboard focus states

## Documentation

- [ ] Updated `docs/TASKS.md` (and `docs/ARCHITECTURE.md`, `docs/GLOSSARY.md`, `CHANGELOG.md`, or an ADR in `docs/decisions/` when applicable)
