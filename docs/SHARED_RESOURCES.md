# Shared resources inventory

CampusFlow uses two repositories that must never drift apart on design, skills or technology decisions.

| Repository | Role | URL |
| --- | --- | --- |
| `campusflow-workshop` | Student starter (incomplete by design); canonical home of prompts | https://github.com/WisdomOfogba/campusflow-workshop |
| `campusflow-reference` | Instructor reference (complete app, built from the same prompts) | https://github.com/WisdomOfogba/campusflow-reference |

## Shared: identical copies in both repositories

| Resource | Path |
| --- | --- |
| Claude Code settings | `.claude/settings.json` |
| All skills (10 third-party + 4 CampusFlow) | `.claude/skills/**` |
| Next.js agent notes | `AGENTS.md`, `CLAUDE.md` |
| Design guidelines | `docs/DESIGN_GUIDELINES.md` |
| Tech stack | `docs/TECH_STACK.md` |
| UI resources | `docs/UI_RESOURCES.md` |
| Skills inventory | `docs/SKILLS_INVENTORY.md` |
| Asset manifest | `docs/ASSET_MANIFEST.md` |
| Project brief | `docs/PROJECT_BRIEF.md` |
| Practical outline | `docs/PRACTICAL.md` |
| This inventory | `docs/SHARED_RESOURCES.md` |
| Production assets | `public/assets/**` |
| Inspiration references | `public/inspirations/**` |
| Tooling config | `eslint.config.mjs`, `next.config.ts`, `tsconfig.json`, `.gitignore` |
| Dependency versions | `package.json` `dependencies`, `devDependencies`, `engines`, `scripts` (only `name` differs) and `package-lock.json` (only the name fields differ) |
| Theme tokens and fonts | `src/app/globals.css`, `src/app/layout.tsx`, `src/app/icon.svg`, `src/app/apple-icon.png` |
| Design primitives and utilities | `src/components/ui/**`, `src/hooks/use-outside-click.ts`, `src/lib/utils.ts` |

## Shared, with one repository-specific section

| Resource | What differs |
| --- | --- |
| `AI_CONTEXT.md` | Only the "This repository" section (starter vs reference role). Everything else is identical. |

## Repository-specific

| Resource | `campusflow-workshop` | `campusflow-reference` |
| --- | --- | --- |
| `README.md` | Student onboarding | Instructor and reference usage |
| `prompts/` | **Canonical** prompt files and index | `prompts/README.md` only: a pointer to the canonical location (no copies, so they can't drift) |
| `package.json` `name` | `campusflow-workshop` | `campusflow-reference` |
| `src/app/page.tsx` and feature code | Starter placeholder only. **Must not gain completed features** outside the workshop. | Starter placeholder now; the complete application is added as prompts 01–07 are run. |
| `src/types/`, `src/styles/` READMEs | Same now | May fill with real code |

## Sync procedure

1. Make shared changes in one repository, then copy the same files to the other **in the same working session**.
2. Check for drift from a parent folder containing both clones:
   ```bash
   diff -rq campusflow-workshop campusflow-reference \
     -x node_modules -x .next -x .git -x prompts -x README.md -x AI_CONTEXT.md \
     -x package.json -x package-lock.json -x next-env.d.ts -x page.tsx
   ```
   For a starter-stage repository this should print nothing. Once the reference has app code, expect differences only under `src/app/` and `src/components/<feature>/`.
3. If a design, skill or stack decision changes, update the shared doc in **both** repositories before writing code that depends on it.
4. Never copy reference feature code into the workshop repository.
