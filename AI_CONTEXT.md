# AI context: CampusFlow

Read this file before doing any work in this repository. Claude Code loads it through `CLAUDE.md`.

## Project purpose

CampusFlow is a responsive web app that helps university students plan and finish coursework. It shows tasks, deadlines and the class schedule in one calm view. It is built during an AI-assisted development workshop, one structured prompt at a time.

## This repository

**`campusflow-reference`, the instructor reference repository.** It shares all infrastructure with `campusflow-workshop` (skills, docs, assets, primitives) and **contains the complete CampusFlow application**, built by running the engineering sequence (`campusflow-workshop/prompts/01`–`07`). Status and verification are recorded in `prompts/README.md`. It is the teaching example and **one** possible outcome. Students in the Customisation Challenge aren't expected to reproduce it. Never copy its feature code into the starter repository.

## Target users

University students with several courses, frequent deadlines and limited time. They use laptops for planning and phones between classes. See `docs/PROJECT_BRIEF.md` for personas.

## Main product requirements

Dashboard (today first), task CRUD, filtering and sorting, task detail view, weekly schedule, responsive navigation, and browser-only persistence. Accessible (WCAG 2.2 AA), light and dark, reduced-motion aware. Full list: `docs/PROJECT_BRIEF.md`.

## Technology stack

Next.js 16.5 (App Router), React 19.3, TypeScript 5 (strict), Tailwind CSS 4.3 (CSS-first `@theme`), `motion` 15, `@heroicons/react` 2, `clsx` and `tailwind-merge`. Package manager: npm. Details and rationale: `docs/TECH_STACK.md`.

Next.js 16 differs from older versions. Read `AGENTS.md` and the docs in `node_modules/next/dist/docs/` before using Next.js APIs.

## Project conventions

- Structure: `src/app` (routes), `src/components/ui` (design primitives), `src/components/<feature>`, `src/hooks`, `src/lib`, `src/types`.
- Server Components by default. Use `"use client"` only where needed.
- `kebab-case` files, `PascalCase` component exports, `use-*` hooks, `@/` imports.
- Style with Tailwind utilities and the tokens in `src/app/globals.css`, merged with `cn()` from `@/lib/utils`.
- Full conventions: `.claude/skills/campusflow-code-quality/references/conventions.md`.

## Design direction

"Ink and highlighter": calm ink-blue structure, soft paper surfaces, and one highlighter-yellow accent that marks completion and focus. Figtree for UI text and Bricolage Grotesque for display. Heroicons only. Aceternity UI is the component source (copied and adapted, never via the shadcn CLI). Motion only when it explains a change. See `docs/DESIGN_GUIDELINES.md` and `docs/UI_RESOURCES.md`.

**Two workflows, one set of rules.**
- **Engineering sequence** (`prompts/00`–`07`) implements the default direction above. It is the worked example, and it is what `campusflow-reference` contains.
- **Customisation Challenge** (`prompts/practical/P1`–`P6`, the workshop's practical hour): students choose their **own** visual direction and record it in `docs/MY_DESIGN.md`.
  - Once a student has approved that file, it takes precedence over the default direction for palette, typography (OFL fonts via `next/font/google`, two families at most), layout, spacing, radii and component style.
  - It never overrides the restrictions below or the accessibility floor: WCAG 2.2 AA contrast, visible focus, keyboard access and 44 px touch targets.
  - Students are not expected to match the reference application.

## Important restrictions

- No backend, database, API routes or authentication.
- No shadcn/ui components or CLI. No icon sets other than Heroicons. No emoji as icons.
- No new dependency without a reason recorded in `docs/TECH_STACK.md` (exact version pinned).
- No secrets in code or commits. `.env*` files are git-ignored.
- Commits and PRs use the repository owner's human Git identity only. Never add AI attribution: no AI author or co-author, no `Co-Authored-By` AI trailers, no "Generated with Claude Code", and no session URLs. `.claude/settings.json` sets `attribution` to empty for Claude Code.
- Inspiration material (`public/inspirations/`) is study-only and must never be used in the UI.
- Don't add assets without a verified licence and an entry in `docs/ASSET_MANIFEST.md`. Never fabricate assets or sources.
- Engineering sequence: don't implement features ahead of the prompt that introduces them. Customisation Challenge: implement only the student's chosen feature (P4), after they approve the plan.

## How Claude should work here

1. **Find the prompt.** Each task corresponds to a prompt in the canonical `campusflow-workshop/prompts/` folder: either the engineering sequence (`01`–`07`) or the practical pack (`practical/P1`–`P6`). Follow its objectives, constraints and acceptance criteria, and stay within its scope. Where a prompt asks for the student's approval (design brief, feature plan), stop and wait for it.
2. **Use the skills.** `campusflow-design` for any UI (it applies `docs/MY_DESIGN.md` when one has been approved), `campusflow-ui-review` to review it, `campusflow-code-quality` before finishing, `campusflow-asset-research` for assets. Generic skills are listed in `docs/SKILLS_INVENTORY.md`.
3. **Inspect, plan, execute, verify, report.** Read existing code before changing it, and propose a short plan for non-trivial work.
4. **Verify with evidence.** Run `npm run check` and `npm run build`, and exercise UI changes in a browser. Report what passed, what failed and what was skipped.
5. **Keep docs in sync.** If you change tokens, dependencies, skills or assets, update the matching doc. Shared files must be updated identically in both repositories (see `docs/SHARED_RESOURCES.md`).
6. **Never claim completion you haven't verified.**
