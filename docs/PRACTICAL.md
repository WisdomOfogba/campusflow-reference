# Workshop practical: outline

This is an **outline**. Exercise details, timings and expected outputs are finalised as each prompt is written (prompts are added to `prompts/` one at a time).

## Before the session (students)

1. Install Node.js ≥ 20.9, Git and Claude Code.
2. Clone `campusflow-workshop`, then run `npm install` and `npm run dev`. You should see the starter page at http://localhost:3000.
3. Open the repo in Claude Code and run `/skills` (or ask "what skills are available?"). You should see the CampusFlow skills listed.
4. Read `README.md`, `AI_CONTEXT.md` and `docs/PROJECT_BRIEF.md`.

## Session plan

| # | Exercise | Prompt | Skills exercised | Student deliverable | Check against reference |
| --- | --- | --- | --- | --- | --- |
| 0 | Tour the infrastructure: what AI context, skills and prompts are, and why each exists | `00-infrastructure.md` (read only; already run) | — | Notes: what would go wrong without AI_CONTEXT.md? | — |
| 1 | Design research: study the references and turn observations into decisions | `01-design-research.md` | `ui-research`, `campusflow-asset-research` | Research notes and chosen patterns | Compare with the reference's research notes |
| 2 | Design system: finalise tokens, type scale and component states | `02-design-system.md` | `campusflow-design`, `frontend-design` | Updated `globals.css` and `DESIGN_GUIDELINES.md` | Token diff vs reference |
| 3 | Project setup: app shell, routes and types | `03-project-setup.md` | `campusflow-code-quality` | Routes and types compile | Route list matches |
| 4 | UI implementation: dashboard, navigation, task cards and detail view | `04-ui-implementation.md` | `campusflow-design`, `emil-design-eng`, `vercel-composition-patterns` | Static UI at 3 breakpoints | Screenshots vs reference |
| 5 | Functionality: task CRUD, filtering and persistence | `05-functionality.md` | `vercel-react-best-practices` | Working features | Behaviour checklist |
| 6 | Debugging: diagnose seeded or real bugs systematically | `06-debugging.md` | `systematic-debugging` | Root-cause write-up and fix | — |
| 7 | Quality review: a11y, UI review, code review | `07-quality-review.md` | `campusflow-ui-review`, `accessibility`, `web-design-guidelines`, `verification-before-completion` | Review report and fixes | Reference passes the same review |

## Teaching points per exercise (to expand)

- **Prompt anatomy**: objective, context, constraints, implementation steps and acceptance criteria. Compare a vague prompt with a structured one.
- **Context engineering**: how `AI_CONTEXT.md`, skills and docs reduce repeated instructions.
- **Verification**: "done" means lint, typecheck and build pass and the result is checked in the browser, with evidence.
- **Licensing and ethics**: why the inspiration folder has URLs and not screenshots.
- **Scope control**: keeping each prompt's change small and reviewable.

## Facilitator notes

- The reference repository shows the expected end state of each exercise. Don't share it with students before an exercise ends.
- If a student's AI session drifts out of scope (for example, adds a backend), use it as a teaching moment about constraints.
