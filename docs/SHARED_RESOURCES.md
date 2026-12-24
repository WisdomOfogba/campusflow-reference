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
| Tech stack | `docs/TECH_STACK.md` |
| UI resources | `docs/UI_RESOURCES.md` |
| Skills inventory | `docs/SKILLS_INVENTORY.md` |
| Asset manifest | `docs/ASSET_MANIFEST.md` |
| Project brief | `docs/PROJECT_BRIEF.md` |
| Practical guide (60-minute Customisation Challenge, facilitator notes) | `docs/PRACTICAL.md` |
| This inventory | `docs/SHARED_RESOURCES.md` |
| Production assets | `public/assets/**` |
| Inspiration reference list | `public/inspirations/references.md` and the `.gitkeep` placeholders (image/video files under `public/inspirations/` are local-only and git-ignored; see below) |
| Tooling config | `eslint.config.mjs`, `next.config.ts`, `tsconfig.json`, `.gitignore` |
| Dependency versions | `package.json` `dependencies`, `devDependencies`, `engines`, `scripts` (only `name` differs) and `package-lock.json` (only the name fields differ) |
| App icons | `src/app/icon.svg`, `src/app/apple-icon.png` |
| Design primitives and utilities from Prompt 00 | `src/components/ui/bento-grid.tsx`, `src/components/ui/animated-modal.tsx`, `src/hooks/use-outside-click.ts`, `src/lib/utils.ts` |

## Shared, with one repository-specific section

| Resource | What differs |
| --- | --- |
| `AI_CONTEXT.md` | Only the "This repository" section (starter vs reference role). Everything else is identical. |

## Repository-specific

| Resource | `campusflow-workshop` | `campusflow-reference` |
| --- | --- | --- |
| `README.md` | Student onboarding | Instructor and reference usage |
| `prompts/` | **Canonical** prompt files and index: engineering sequence `00`–`07` and the practical challenge pack `practical/P1`–`P6` | `prompts/README.md` only: a pointer to the canonical location (no copies, so they can't drift) plus the build log of the engineering sequence |
| `package.json` `name` | `campusflow-workshop` | `campusflow-reference` |
| `src/app/page.tsx` and feature code | Starter placeholder page (students replace it in the challenge). **Must not gain completed features** from the reference. | The complete application (engineering sequence 01–07 executed; see `prompts/README.md`) |
| `src/types/`, `src/styles/` | READMEs only (students add their own types in the challenge, P3) | `src/types/index.ts` with the app's types; `src/styles/` README only |
| `docs/DESIGN_RESEARCH.md` | Absent; created only if a student runs Prompt 01 for self-study | Outcome of Prompt 01; used as a teaching example |
| `docs/DESIGN_GUIDELINES.md` | **Provisional** default direction. In the challenge, students record their own direction in `docs/MY_DESIGN.md` instead; Prompt 02 (self-study) finalises the default | **Final** design system (Prompt 02 outcome) |
| `src/app/globals.css`, `src/app/layout.tsx` | Provisional tokens and starter layout | Final tokens; layout wraps pages in the app shell |
| Exercise outcomes: `docs/DEBUGGING_DEMO.md`, `docs/QUALITY_REVIEW.md`, application code in `src/app/*`, `src/components/{app-shell,tasks,schedule,courses,dashboard,settings}`, `src/components/ui/{dialog,confirm-body}.tsx`, `src/lib/{task-store,tasks,dates,courses,mock-data,navigation,announcer}.ts`, `src/hooks/{use-tasks,use-media-query}.ts`, `src/types/index.ts` | **Absent**: students create their own work in the challenge (or in Prompts 03–07 for self-study) | Present: the instructor's expected outcome |
| Student challenge outputs: `docs/MY_DESIGN.md`, `docs/MY_CHALLENGE.md`, student pages and components | Created by each student during the Customisation Challenge (absent in the published starter) | Absent: the reference isn't a challenge submission |
| `scripts/verification/` | Absent | Browser verification scripts for Prompts 05–07 |
| `docs/SLIDE_CONTENT.md` | Absent | Instructor presentation outline |
| Private reference screenshots | None in the repository (students follow the URLs) | None in the repository: the instructor keeps private copies in `campusflow-private-references/` outside both repositories |

## Sync procedure

1. Make shared changes in one repository, then copy the same files to the other **in the same working session**.
2. Check the **shared** files for drift from a parent folder containing both clones (this should print nothing):
   ```bash
   for f in .claude AGENTS.md CLAUDE.md .gitignore eslint.config.mjs next.config.ts tsconfig.json \
            docs/TECH_STACK.md docs/UI_RESOURCES.md docs/SKILLS_INVENTORY.md docs/ASSET_MANIFEST.md \
            docs/PROJECT_BRIEF.md docs/PRACTICAL.md docs/SHARED_RESOURCES.md public src/app/icon.svg \
            src/app/apple-icon.png src/components/ui/bento-grid.tsx src/components/ui/animated-modal.tsx \
            src/hooks/use-outside-click.ts src/lib/utils.ts; do
     diff -rq "campusflow-workshop/$f" "campusflow-reference/$f"
   done
   ```
   `package.json` and `package-lock.json` must differ only in `name`. Everything listed under "Repository-specific" is expected to differ.
3. If a design, skill or stack decision changes, update the shared doc in **both** repositories before writing code that depends on it.
4. Never copy reference feature code into the workshop repository.
