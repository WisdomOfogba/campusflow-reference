---
name: campusflow-code-quality
description: CampusFlow code conventions and the quality gate to run before claiming any change is done — lint, typecheck, build, scope and dependency checks, and a self-review of the diff. Use when writing or refactoring CampusFlow TypeScript/React code, before committing, when asked "is this ready?", or when reviewing code quality in this repository.
license: MIT (project-specific skill, CampusFlow workshop)
metadata:
  project: CampusFlow
  version: "0.1.0"
---

# CampusFlow code quality

## Conventions (summary — full list in `references/conventions.md`)

- Next.js App Router, TypeScript strict, Tailwind CSS v4. Server Components by default;
  add `"use client"` only to components that need state, effects or browser APIs, and keep
  them as low in the tree as possible.
- Files and folders: `kebab-case.tsx`; components: `PascalCase` named exports; hooks:
  `use-*.ts` exporting `useCamelCase`.
- Imports via the `@/` alias. Styling via Tailwind utilities and project tokens; merge
  classes with `cn()` from `@/lib/utils`.
- **No backend, no authentication, no database.** State lives in the client (React state,
  `localStorage` where a prompt asks for persistence).
- **Dependencies are a decision**, not a reflex: check `docs/TECH_STACK.md`; add a row there
  with the reason for every new package. Pin exact versions.
- Never commit secrets or `.env*` files.

## Quality gate — run before saying "done"

```bash
npm run lint        # ESLint (next/core-web-vitals + typescript)
npm run typecheck   # next typegen && tsc --noEmit
npm run build       # production build must succeed
```

Then:

1. Review your own diff (`git diff`) — remove debug code, commented-out blocks, unused
   imports and accidental files.
2. Check scope: did the change stay within the current prompt's boundaries? The starter
   repo must not gain features that a later prompt asks students to build.
3. For UI changes, run the `campusflow-ui-review` skill.
4. Exercise the change in the browser (the `webapp-testing` skill) — a passing build does
   not prove the feature works.
5. Report results with evidence (commands + output summary). If anything failed or was
   skipped, say so plainly.

## Related skills

- `vercel-react-best-practices` — performance rules for React/Next.js.
- `vercel-composition-patterns` — component API design.
- `systematic-debugging` — when a check fails, find the root cause before fixing.
- `verification-before-completion` — evidence before claims.
- Built-in `/code-review` — deeper correctness review of a diff.
