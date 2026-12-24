# Workshop practical: CampusFlow Customisation Challenge

Shared between `campusflow-workshop` and `campusflow-reference` (see `docs/SHARED_RESOURCES.md`).

## Session format (two hours)

| Part | Time | What happens | Material |
| --- | --- | --- | --- |
| **1. Teaching** | 60 min | Vibe coding · AI coding tools · prompt engineering · context engineering · project instructions and skills · the AI-assisted development workflow · reviewing generated code · debugging and handling AI failures · testing and verification | `campusflow-reference/docs/SLIDE_CONTENT.md` (slides), Prompts 01–07 as worked examples |
| **2. Customisation Challenge** | 60 min | Students personalise CampusFlow in their own visual direction and add one feature they choose, using the practical prompt pack | `prompts/practical/` (P1–P6) |

**Students are not asked to reproduce the instructor's reference application.** The reference demonstrates *one* careful outcome of the engineering prompts; in the challenge, every student's CampusFlow should look different.

## Before the session (students)

1. Install Node.js ≥ 20.9, Git and Claude Code.
2. Clone `campusflow-workshop`, run `npm install` and `npm run dev`, and confirm that the starter page appears at http://localhost:3000.
3. Open the folder in Claude Code and run `/skills`. You should see the CampusFlow skills.
4. Skim `README.md`, `AI_CONTEXT.md` and `prompts/practical/README.md`.

## The challenge (60 minutes)

The starter contains the stack, provisional design tokens, fonts, logo and assets, two adapted UI primitives, skills and documentation. **It has no application screens or sample data.** That's deliberate: each student builds their own small, personalised CampusFlow slice rather than restyling someone else's app.

| Step | Time | Goal | Prompt | Student output | Evidence of done |
| --- | --- | --- | --- | --- | --- |
| 1. Inspect | 8 min | Understand the starter and its rules before changing anything | P1 | Their own explanation of what exists and what they can't break | `git status` clean; the student can explain the rules |
| 2. Choose a visual direction | 10 min | Decide who their CampusFlow is for and how it should feel; get tokens that pass contrast | P2 | `docs/MY_DESIGN.md` with a contrast table and **their approval line** | Every text pair ≥ 4.5:1, boundaries ≥ 3:1 |
| 3. Personalise the interface | 15 min | Apply their tokens and fonts; build one "Today" screen with their own sample tasks | P3 | Updated `globals.css` / `layout.tsx`; a personalised page and components | Check and build pass; works at 375 px and on desktop, in light and dark; keyboard reachable |
| 4. Add a feature they choose | 15 min | Implement (or attempt) one feature: complete tasks, add-task form, filter, persistence, progress, theme switch, focus timer or their own idea | P4 | Working feature, or an honest partial result | Feature checked in the browser, including the edge cases they named |
| 5. Review, debug, verify | 12 min | Review their own diff, fix blocking issues, debug systematically, and record evidence | P5, P6 | `docs/MY_CHALLENGE.md` | Real command output; no unverified claims |

A student who runs short of time should still do step 5 on whatever they have. Reviewing and verifying a small change is the point of the exercise.

### What students may change and what they must keep

They **may change** colours and the palette, typography (OFL fonts from `next/font/google`, two families at most), layout, spacing, radii, component style, copy, sample data and the feature they add.

They **must keep** (from `AI_CONTEXT.md`):
- the stack (Next.js App Router, React, TypeScript, Tailwind CSS, npm)
- WCAG 2.2 AA (contrast, focus, keyboard, 44 px touch targets)
- Heroicons only, and no shadcn/ui
- no backend, database, API routes or authentication
- no new dependencies without a recorded reason
- licensed assets only, and never inspiration material in the UI
- no secrets
- commits under their own name with no AI attribution
- passing `npm run check` and `npm run build`

Full table: `prompts/practical/README.md`.

### Success criteria (assessed per student, against their own brief)

- A visual direction they chose and approved (`docs/MY_DESIGN.md`) with passing contrast.
- One screen that visibly follows that direction at 375 px and on desktop, in light and dark.
- One student-chosen feature that works, or is honestly documented as partial.
- A self-review and verification record (`docs/MY_CHALLENGE.md`) whose claims match reality.
- Every rule in the "must keep" list respected.

**Not** a success criterion: matching the reference app's look, routes or feature set.

## The two prompt workflows

| | Engineering sequence `prompts/01–07` | Practical pack `prompts/practical/P1–P6` |
| --- | --- | --- |
| Role in the workshop | Worked examples for the teaching hour; self-study after the session | The live 60-minute challenge |
| Design | Fixed (research → ink-and-highlighter design system) | Student's own direction |
| Executed in | `campusflow-reference` (see its build log) | Each student's copy of `campusflow-workshop` |

See `prompts/README.md`.

## Facilitator notes

- **Before the session:** confirm `npm install` works on the venue network; keep the reference app running locally for demos (`campusflow-reference`, `npm run build && npm run start`).
- **During teaching:** use the reference's real artefacts as examples (`docs/DEBUGGING_DEMO.md`, `docs/QUALITY_REVIEW.md`, the Prompt 05 behaviour checks). Show the reference as *one* outcome, not a target.
- **During the challenge:**
  - Circulate in breakout rooms.
  - Common blockers:
    - contrast failures in P2: send students back to adjust tokens
    - the AI starting to code before the brief is approved
    - the AI adding a dependency or a backend
    - `new Date()` during render: a prerender error under `cacheComponents`
  - Use each one as a teaching moment about constraints and verification.
- **Time checks:** call out the 33-minute mark ("start your feature") and the 48-minute mark ("start reviewing and verifying").
- **Showcase (optional, last 3–5 min):** two or three students share a screenshot, their one-sentence direction, and one bug they found and how.
- **Don't** share the reference repository as a template to copy; share it after the session for comparison and self-study.

## Teaching points the challenge reinforces

- **Prompt anatomy:** every P-prompt states goal, context, constraints and a "done when".
- **Context engineering:** `AI_CONTEXT.md`, the skills and `docs/MY_DESIGN.md` mean students don't repeat themselves.
- **Human approval gates:** the design brief (P2) and the feature plan (P4) wait for the student's OK.
- **Verification:** "done" means real command output plus browser checks, recorded honestly.
- **Licensing and ethics:** inspiration links aren't assets; fonts must be OFL; no AI attribution in commits.
