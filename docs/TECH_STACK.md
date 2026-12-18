# Tech stack

Shared between `campusflow-workshop` and `campusflow-reference`. Both repositories must keep **identical** dependency versions. Change one, change both, and update this file.
Versions were chosen on 2026-12-18 from npm `latest` dist-tags and the official `create-next-app` 16.5.3 defaults.

## Runtime and tooling

| Tool | Version | Notes |
| --- | --- | --- |
| Node.js | ≥ 20.9.0 (`engines`); built with 22.x | Minimum required by Next.js 16.5.3 |
| npm | 10.x | Package manager. Commit `package-lock.json`; don't mix in pnpm or yarn. |

## Dependencies

| Package | Version | Type | Why it's here |
| --- | --- | --- | --- |
| `next` | 16.5.3 | runtime | App Router framework. Current stable (`latest`). |
| `react`, `react-dom` | 19.3.1 | runtime | Versions paired with Next 16.5.3 by `create-next-app` |
| `motion` | 15.0.3 | runtime | Animation runtime required by Aceternity components (`motion/react`). React 18/19 peer. |
| `@heroicons/react` | 2.2.0 | runtime | The project's only icon set |
| `clsx` | 2.1.1 | runtime | Conditional classes for `cn()` |
| `tailwind-merge` | 3.7.3 | runtime | Tailwind class conflict resolution for `cn()`; v3 supports Tailwind v4 |
| `tailwindcss` | 4.3.3 | dev | Styling. CSS-first configuration via `@theme` in `src/app/globals.css`; no `tailwind.config.js`. |
| `@tailwindcss/turbopack` | 4.3.3 | dev | Tailwind integration for Turbopack, as scaffolded by `create-next-app` 16.5 (configured in `next.config.ts`). Replaces the older PostCSS plugin setup. |
| `typescript` | ^5 | dev | Strict mode. TypeScript 7 (native) exists on npm, but Next 16.5 scaffolds TS 5, so we stay on 5. |
| `eslint` | ^10 | dev | Flat config (`eslint.config.mjs`) |
| `eslint-config-next` | 16.5.3 | dev | `core-web-vitals` + `typescript` presets |
| `@types/node`, `@types/react`, `@types/react-dom` | ^20 / ^19 / ^19 | dev | Types |

`npm install` reported 0 vulnerabilities on 2026-12-18.

## Next.js configuration notes

`next.config.ts` (scaffold defaults kept):
- `cacheComponents: true` and `partialPrefetching: true`, the Next 16.5 defaults.
- `turbopack.rules["*.css"]` routes CSS through `@tailwindcss/turbopack`.

`AGENTS.md` is generated and maintained by Next.js (`next dev` re-adds it). It tells agents to read the version-matched docs in `node_modules/next/dist/docs/` before writing Next.js code. Keep it committed.

## Scripts

| Script | Command | Purpose |
| --- | --- | --- |
| `dev` | `next dev` | Local development (Turbopack) |
| `build` | `next build` | Production build. Must pass before any "done" claim. |
| `start` | `next start` | Serve the production build |
| `lint` | `eslint` | Lint |
| `typecheck` | `next typegen && tsc --noEmit` | Generates route types (`LayoutProps`, `PageProps`), then type-checks |
| `check` | `npm run lint && npm run typecheck` | Quick quality gate |

## Deliberately excluded

| Not used | Reason |
| --- | --- |
| shadcn/ui and its CLI | Project decision: Aceternity UI is the visual component source. We copy and adapt manually, without `components.json`. |
| `@tabler/icons-react`, `lucide-react` | One icon set only (Heroicons). |
| `@radix-ui/*` | Not needed yet. Must be justified here before adding (for example, if accessible tabs or popovers can't reasonably be hand-built). |
| Backend, database, API routes, auth (NextAuth/Clerk/etc.) | Out of scope for the workshop. Data stays client-side. |
| State libraries (Redux, Zustand) | React state and context are enough for the workshop's scope. |
| Test runner | Not part of the infrastructure. Prompt 07 decides whether to add Playwright or Vitest. |

## Adding a dependency

1. Check whether existing packages or a few lines of code solve it.
2. Check licence (MIT/Apache/BSD/ISC preferred), maintenance and bundle size.
3. Install with an exact version (`npm install --save-exact <pkg>@<version>`).
4. Add a row above with the reason, and apply the same change to the other repository.
