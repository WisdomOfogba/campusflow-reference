# AI context: CampusFlow

Read this file before doing any work in this repository. Claude Code loads it through `CLAUDE.md`.

## Project purpose

CampusFlow is a responsive web app that helps university students plan and finish coursework. It shows tasks, deadlines and the class schedule in one calm view. It is built during an AI-assisted development workshop, one structured prompt at a time.

## This repository

**`campusflow-reference`, the instructor reference repository.** It shares all infrastructure with `campusflow-workshop` (skills, docs, assets, primitives) and **contains the complete CampusFlow application**, built by running the engineering sequence (`campusflow-workshop/prompts/01`–`07`). Status and verification are recorded in `prompts/README.md`. It is the teaching example and **one** possible outcome. Students build their own version from the starter pack with `prompts/BUILD_PROMPTS.md` and aren't expected to reproduce it exactly. Never copy its feature code into the starter repository.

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

**Two prompt sets, one set of rules.**
- **Step-by-step build prompts** (`prompts/BUILD_PROMPTS.md`) are what students use. Small, numbered steps recreate an app like the reference (`campusflow-reference`). Students edit each prompt before running it.
  - When a student's prompt states different colours, fonts, layout, spacing or component style, **their choice takes precedence** over the default direction above. OFL fonts via `next/font/google`, two families at most.
  - A student's choices never override the restrictions below or the accessibility floor: WCAG 2.2 AA contrast, visible focus, keyboard access and 44 px touch targets.
  - Students are not expected to match the reference application.
- **Engineering sequence** (`prompts/00`–`07`): the long, advanced prompts that originally built the reference with the default direction.

## Important restrictions

- No backend, database, API routes or authentication.
- No shadcn/ui components or CLI. No icon sets other than Heroicons. No emoji as icons.
- No new dependency without a reason recorded in `docs/TECH_STACK.md` (exact version pinned).
- No secrets in code or commits. `.env*` files are git-ignored.
- Commits and PRs use the repository owner's human Git identity only. Never add AI attribution: no AI author or co-author, no `Co-Authored-By` AI trailers, no "Generated with Claude Code", and no session URLs. `.claude/settings.json` sets `attribution` to empty for Claude Code.
- Inspiration material (`public/inspirations/`) is study-only and must never be used in the UI.
- Don't add assets without a verified licence and an entry in `docs/ASSET_MANIFEST.md`. Never fabricate assets or sources.
- Do only what the current prompt or step asks. Don't build features ahead of it. When a prompt asks for a plan first, stop and wait for the student's approval before writing code.

## How Claude should work here

1. **Find the prompt.** Each task corresponds to a prompt in the canonical `campusflow-workshop/prompts/` folder: a step in `BUILD_PROMPTS.md` or one of the engineering prompts (`01`–`07`). Follow it, stay within its scope, and where it asks for a plan or approval, stop and wait.
2. **Use the skills.** `campusflow-design` for any UI (it applies the student's own design choices when their prompt states them), `campusflow-ui-review` to review it, `campusflow-code-quality` before finishing, `campusflow-asset-research` for assets. Generic skills are listed in `docs/SKILLS_INVENTORY.md`.
3. **Inspect, plan, execute, verify, report.** Read existing code before changing it, and propose a short plan for non-trivial work.
4. **Verify with evidence.** Run `npm run check` and `npm run build`, and exercise UI changes in a browser. Report what passed, what failed and what was skipped.
5. **Keep docs in sync.** If you change tokens, dependencies, skills or assets, update the matching doc. Shared files must be updated identically in both repositories (see `docs/SHARED_RESOURCES.md`).
6. **Never claim completion you haven't verified.**
