# Workshop practical: build your own CampusFlow

Shared between `campusflow-workshop` and `campusflow-reference` (see `docs/SHARED_RESOURCES.md`).

## Session format (two hours)

| Part | Time | What happens |
| --- | --- | --- |
| **1. Teach and demo** | 0:00–1:00 | Vibe coding · AI tools · prompt engineering · context and project instructions (including skills) · the AI-assisted workflow · reviewing generated code · debugging AI failures · testing and verification |
| **2. You build** | 1:00–2:00 | Each student builds their own CampusFlow from the starter pack with the step-by-step prompts in `prompts/BUILD_PROMPTS.md`, editing them to make it their own |

**The reference app** (https://github.com/WisdomOfogba/campusflow-reference) shows what the prompts can produce. Students may aim for something similar or completely different. Nobody is required to reproduce it.

## The assignment

Each student builds their own version of CampusFlow, a student task-and-timetable planner, starting from the `campusflow-workshop` starter pack.
- **The starter:** fork or clone it. It contains the project context, skills, design assets and the step-by-step prompts, but no finished app.
- **The steps:** working with an AI coding tool, follow the prompts in small steps, in order:
  1. Understand the starter.
  2. Set your own colours and typography.
  3. Build the Today screen (navigation, task list, next class, task details).
  4. Add at least one feature you choose: completing tasks, an add-task form, saving in the browser, filters or a weekly schedule, for example.
  5. Review, debug and verify the work.
- **Make it yours:** edit each prompt to fit your own design instead of copying the instructor's choices.
- **Keep the project rules:** the stack, accessibility (readable contrast, keyboard use), no backend or login, no unexplained new dependencies, and passing `npm run check` and `npm run build`.
- **Deploy and submit:** after the session, deploy the app publicly (for example on Vercel from your GitHub repository) and submit **the link to your deployed app** at https://forms.gle/PUsriiMsXVvCKVL88. The deployed app should load without errors, work on phone and desktop, and show your design direction and the feature you added.

## Before the session (students)

1. Install Node.js ≥ 20.9, Git and an AI coding tool (Claude Code recommended; Cursor or GitHub Copilot also work).
2. Fork or clone `campusflow-workshop`, run `npm install` and `npm run dev`, and confirm the starter page appears at http://localhost:3000.
3. Open `prompts/BUILD_PROMPTS.md` and skim the stages.

## The hour, stage by stage

| Stage | Time | Prompts | Goal | Done when |
| --- | --- | --- | --- | --- |
| 1. Understand | 1:00–1:05 (5 min) | 1.1–1.2 | The AI explains the starter, its rules and skills. No edits | You can say what exists, what you'll build and which rules you can't break |
| 2. Personalise | 1:05–1:15 (10 min) | 2.1–2.5 | Your colours (light and dark), fonts, shape and focus style, with a contrast table | Every text colour passes 4.5:1 and the page still renders |
| 3. Implement | 1:15–1:35 (20 min) | 3.1–3.12 | Build the Today screen one step at a time: data, navigation, task list, next class, task details | At least one visible screen works and passes `npm run check` |
| 4. Add a feature | 1:35–1:50 (15 min) | 4.1–4.10 (pick one) | One feature you choose; the AI shows a plan first | You can explain what works and what doesn't yet |
| 5. Review | 1:50–2:00 (10 min) | 5.1–5.3 | Review the diff, debug one problem, verify with real output | You verified at least one claim yourself |
| 6. Deploy and submit | After the session | 6.1–6.2 | Deploy and submit the live link | The form has your deployed URL |

**Working rhythm, every step:** edit the prompt, run it, read the diff, look in the browser, run `npm run check`, then commit (or undo with `git restore . && git clean -fd`).

## What students may change and what they must keep

**May change:**
- colours
- fonts (any OFL Google Font, two families at most)
- layout, spacing, radii, component style
- wording and sample data
- which features they add

**Must keep** (from `AI_CONTEXT.md`):
- the stack (Next.js App Router, React, TypeScript, Tailwind CSS, npm)
- WCAG 2.2 AA: contrast, visible focus, keyboard use, 44 px touch targets
- Heroicons only, and no shadcn/ui
- no backend, database, API routes or login
- no new dependency without a reason
- licensed assets only
- no secrets
- passing `npm run check` and `npm run build`

## What students submit

- **The deployed link:** the link to their deployed app, at https://forms.gle/PUsriiMsXVvCKVL88.
- **What's expected of the link:**
  - it loads without console errors;
  - it works at phone and desktop widths;
  - it shows the student's own design direction;
  - it has at least one feature they added beyond the static screen;
  - tasks behave sensibly on reload.
- **Optional, if the form asks for it:** the repository link, before and after screenshots, one prompt that worked well and one they had to improve, and one bug with its symptom, root cause, fix and how they verified it.

## The two prompt sets

| | `prompts/BUILD_PROMPTS.md` | `prompts/00`–`07` |
| --- | --- | --- |
| For | Students, in the session and afterwards | Advanced self-study |
| Size | About 35 small steps, each one quick | Seven long, structured prompts |
| Design | Reference values written in; students edit them | Fixed default design system |

## Facilitator notes

- **Before the session:**
  - check that `npm install` works on the venue network;
  - keep the reference app open for comparison (`campusflow-reference`, `npm run build && npm run start`);
  - share the starter and reference links and the form link in chat.
- **During the build hour:**
  - Call out each time mark: 1:05, 1:15, 1:35, 1:50.
  - Common blockers:
    - Skipping the commit after a working step, which leaves nothing to undo to.
    - The AI writing code before showing a plan.
    - The AI adding a package or a backend.
    - `new Date()` during render: a prerender error under `cacheComponents`; step 3.3 avoids it.
    - Contrast failures in stage 2.
  - Point students to prompt 5.2 and the STOP → INSPECT → UNDERSTAND → FIX → VERIFY framework.
- **Expect partial progress.** Most students reach stage 3 or 4 in the hour and finish afterwards. A bug resolved with the debugging framework is a valid outcome.
- **Wrap-up:** remind students of the deployment steps (6.1) and the submission form.
