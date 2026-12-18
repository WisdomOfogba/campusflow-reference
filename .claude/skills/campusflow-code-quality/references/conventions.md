# CampusFlow code conventions

## Project layout

```
src/
  app/            Routes (App Router). page.tsx / layout.tsx / loading.tsx / error.tsx
  components/
    ui/           Design-system primitives (Aceternity-derived, adapted). No business logic.
    <feature>/    Feature components (e.g. tasks/, calendar/) — created during the workshop.
  hooks/          Reusable client hooks (use-*.ts).
  lib/            Pure utilities and data helpers (no React).
  types/          Shared TypeScript types.
  styles/         Extra CSS only when Tailwind cannot express it.
```

## TypeScript
- `strict` is on — no `any`; prefer `unknown` + narrowing. No non-null `!` without a comment.
- Model domain data with explicit types in `src/types/` (e.g. `type TaskStatus = "todo" | "in-progress" | "done"`).
- Props: `type FooProps = { … }` above the component; extend native props with `ComponentPropsWithoutRef<"button">` where relevant.

## React / Next.js
- Server Components by default. `"use client"` at the top of interactive leaves only.
- React 19: pass `ref` as a prop (no `forwardRef`); use `useId` for ARIA ids.
- Derive state instead of syncing it with effects. Effects are for synchronising with external systems.
- Lists use stable ids for `key`, never the array index for mutable lists.
- Use `next/image` for images and `next/link` for internal navigation.
- Read the Next.js docs bundled in `node_modules/next/dist/docs/` for version-specific APIs (see `AGENTS.md`).

## Styling
- Tailwind utilities + tokens from `src/app/globals.css`. No inline `style` except for truly dynamic values.
- `cn()` for conditional classes. Keep class lists readable; extract a component before a class list exceeds ~3 lines.
- Every interactive element has hover, `focus-visible`, active and disabled styles.

## Accessibility (enforced in review)
- Semantic HTML first; ARIA only to fill gaps.
- Every icon-only control has `aria-label`.

## Git
- Small, focused commits with conventional prefixes: `feat:`, `fix:`, `chore:`, `docs:`, `refactor:`, `style:`.
- Never commit `.env*`, `node_modules/`, `.next/`.
- Commit as the repository owner's human Git identity. No AI author, co-author or session-URL trailers, and no AI attribution in PR descriptions.
