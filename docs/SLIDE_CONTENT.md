# CampusFlow workshop: slide content

**Format:** virtual class, about 2 hours: **Part A, theory and demos (60 min)** and **Part B, guided practical (60 min)**.
**Audience:** students who can read basic HTML, CSS and JavaScript; no React expertise assumed.
**Repositories:**
- student starter `campusflow-workshop`: https://github.com/WisdomOfogba/campusflow-workshop
- instructor reference `campusflow-reference`: https://github.com/WisdomOfogba/campusflow-reference

**Visual assets already available:**
- logo: `public/assets/logos/`
- empty-state illustration: `public/assets/images/illustration-empty-tasks.svg`
- app screenshots: the preview set at 1440/375 px, light and dark, captured 2026-12-18 and kept outside the repository; re-capture them by running the reference app
- every example below comes from the real build in `campusflow-reference`

> Design-reference screenshots from Dribbble are copyrighted. Don't put them on slides; link to them instead (see `public/inspirations/references.md`).

---

## Part A: theory and demos (60 min)

### Slide 1: CampusFlow: build a real app with an AI coding agent (1 min)
- **Key points:** two hours, one real app, one disciplined workflow. By the end you'll have built (part of) a student planner with Claude Code.
- **Visual:** CampusFlow logo, plus a Today screenshot (desktop) next to the mobile Today screenshot.
- **Speaker notes:** Set the tone. This isn't "watch the AI do magic". It's "learn to direct, check and correct an AI like a senior engineer would".

### Slide 2: The problem (2 min)
- **Key points:**
  - Students juggle courses, labs, essays and part-time work.
  - Deadlines live in five places: VLE, email, WhatsApp, paper, memory.
  - The cost is missed deadlines and constant low-level anxiety.
- **CampusFlow example:** "Lab report due 23:59" is in the VLE; "Problem set 6" was announced in class; the group project room booking is in a chat.
- **Visual:** a messy collage of the three sources, drawn as simple boxes (no real screenshots of third-party apps).
- **Speaker notes:** Ask the class: "Where do *you* keep deadlines?" Collect two or three answers in chat.

### Slide 3: What we're building (3 min)
- **Key points:**
  - Today dashboard: overdue, then due today, then next class, then this week.
  - Tasks: create, edit, complete, delete; subtasks; filters and sort.
  - Weekly schedule: a week grid on desktop, a day agenda on mobile.
  - Courses; Settings (data stays in your browser).
  - Responsive (375–1440 px), light and dark, accessible (WCAG 2.2 AA).
  - Out of scope: accounts, a backend, notifications.
- **Visual:** a four-up grid of desktop screenshots (Today, Tasks, Schedule, Courses), plus the mobile task-detail sheet.
- **Speaker notes:** Stress the deliberate scope limits. Scope control is the first skill of AI-assisted development.

### Slide 4: Why this project? (2 min)
- **Key points:**
  - Familiar domain: everyone understands deadlines.
  - It touches the essentials: layout, state, forms, persistence, accessibility, responsive design.
  - Small enough to finish in a workshop, but real enough to break in interesting ways (dates, storage, focus).
  - No backend means no secrets, no hosting and no accounts.
- **Speaker notes:** Mention that we found and fixed a real bug while building the reference; we'll debug it together later.

### Slide 5: The technology stack and why (3 min)
- **Key points:**

  | Choice | Why |
  | --- | --- |
  | Next.js 16.5 (App Router) | Industry standard; file-based routes; static prerendering |
  | React 19 | Component model; `useSyncExternalStore` for our store |
  | TypeScript (strict) | The AI's mistakes become compile errors instead of runtime surprises |
  | Tailwind CSS 4 | Design tokens become utilities (`bg-surface`), so styling stays consistent |
  | Heroicons | One consistent icon set |
  | Aceternity UI (copied and adapted) | Visual component source; we adapt rather than install blindly |
  | localStorage | Persistence without a backend |
  | npm, ESLint | Standard tooling for our verification gate |

- **Visual:** the table above with logos.
- **Speaker notes:** "Next.js 16 is newer than most AI training data." Show `AGENTS.md`: it tells the agent to read the version-matched docs in `node_modules/next/dist/docs/`. This is why context matters (link to slide 8).

### Slide 6: What "vibe coding" means, and its limits (4 min)
- **Key points:**
  - Vibe coding: describe what you want in natural language and let the AI write the code.
  - **Great for:** prototypes, boilerplate, exploring ideas fast.
  - **Risky for:** anything others will use: hidden bugs, inaccessible UI, security issues, code nobody understands.
  - Today's approach is **structured vibe coding**: you own the intent, the constraints and the verification; the AI owns the typing.
- **CampusFlow example:** "make a todo app" produces *a* todo app. CampusFlow needs today-first ordering, keyboard support, a storage-error notice and 4.5:1 contrast. None of those happen unless you ask and check.
- **Speaker notes:** Don't sneer at vibe coding. Frame it as a power tool that needs guards.

### Slide 7: Prompt engineering applied to software (4 min)
- **Key points:** a good coding prompt has **objective, context, constraints, steps, acceptance criteria and verification**. That's the template every workshop prompt uses (`prompts/README.md`).
- **Weak prompt example:**
  > "Add a way to add tasks to my app and make it look nice."
- **Improved prompt example** (condensed from `prompts/05-functionality.md`):
  > **Objective:** Let students create and edit tasks with validation, saved in localStorage.
  > **Context:** Read `AI_CONTEXT.md`, `src/types/index.ts`, `src/lib/task-store.ts`.
  > **Constraints:** No backend. One store, read with `useSyncExternalStore`. No `useEffect` for derived data. Labels, `aria-invalid` and `aria-describedby` on every field. No new dependencies.
  > **Steps:**
  > 1. Build the form: title 1–120 characters required, course optional, due date required, priority, notes up to 1000 characters.
  > 2. Validate on submit, then on change.
  > 3. Focus the first invalid field.
  > 4. Announce "Task added".
  > **Acceptance:** an empty title is blocked with a message; data survives a reload; corrupt storage shows a notice and doesn't crash.
  > **Verify:** `npm run check && npm run build`, then the Playwright behaviour script.
- **Visual:** the weak and improved prompts side by side, with each section colour-coded.
- **Speaker notes:** Ask: "What would the AI have to *guess* in the weak prompt?" (storage? validation? accessibility? design?) Every guess is a coin-flip bug.

### Slide 8: Giving an AI agent context (4 min)
- **Key points:** context is everything the agent should know without being told again:
  - `CLAUDE.md`, which loads `AI_CONTEXT.md` and `AGENTS.md`, every session;
  - `AI_CONTEXT.md`: purpose, users, stack, conventions, design direction, **restrictions** (no backend, Heroicons only, no AI attribution in commits…);
  - `docs/`: brief, design guidelines, tech stack, asset manifest;
  - the *right files* for the task, named in the prompt's Context section.
- **CampusFlow example:** because `AI_CONTEXT.md` says "Heroicons only", the agent replaced Aceternity's Tabler icons instead of installing a second icon library.
- **Visual:** a file tree with `CLAUDE.md`, then `AI_CONTEXT.md`, then `docs/`, highlighted.
- **Speaker notes:** Context engineering beats prompt cleverness. Write it once, benefit every session.

### Slide 9: How Claude Code uses project instructions and skills (4 min)
- **Key points:**
  - **Project instructions** (`CLAUDE.md`) are always loaded.
  - **Skills** (`.claude/skills/<name>/SKILL.md`) are packaged know-how that loads when relevant, based on each skill's description.
  - We installed 10 vetted third-party skills and wrote 4 CampusFlow skills (`docs/SKILLS_INVENTORY.md`):
    - `campusflow-design`: tokens, icons, Aceternity checklist
    - `campusflow-ui-review`: review checklist and report format
    - `campusflow-code-quality`: lint/typecheck/build gate
    - `campusflow-asset-research`: licensing and attribution rules
  - **Vet skills like dependencies:** read the SKILL.md, read the scripts, check the licence, pin the commit.
- **Demo (2 min):** open the repo in Claude Code and ask "Which skills apply to reviewing a page?" Show it picking `campusflow-ui-review`.
- **Speaker notes:** A skill is a reusable senior colleague. A malicious skill is a supply-chain risk, which is why we vetted each one (`SOURCE.md` in every folder).

### Slide 10: From design references to decisions (4 min)
- **Key points:**
  - Study references (Dribbble shots), extract patterns, and **decide**. Don't copy.
  - Measure, don't guess: one reference's secondary text measured **1.7–2.5:1** contrast, which fails WCAG, so we rejected pale grey text.
  - Every decision is traceable: reference or requirement, then decision (`docs/DESIGN_RESEARCH.md` §13).
- **CampusFlow examples:**
  - adopted: today-first grouping; text progress "2 of 5"; side-peek task detail; week timetable with course colours;
  - rejected: stat-tile rows, 3D emoji icons, avatar stacks, hidden nav labels.
- **Visual:** a two-column "Adopt / Reject" list plus our Today screenshot. **Link** to the Dribbble shots; don't embed them.
- **Speaker notes:** Discuss the "generic AI SaaS dashboard" look and why we avoided it.

### Slide 11: A design system the AI can't drift from (3 min)
- **Key points:**
  - Tokens (`--cf-surface`, `--cf-muted-foreground`…) live in `globals.css`, with light and dark values.
  - Contrast is **proved by a script**: 84/84 pairs pass.
  - Rule: the highlighter yellow (1.6:1 on white) is never used for text.
- **Visual:** a token swatch table plus the light and dark Today screenshots side by side.
- **Speaker notes:** Tokens turn "make it look consistent" into something an AI can actually follow and a reviewer can check.

### Slide 12: Reading AI-generated code (3 min)
- **Key points:** read code top-down:
  1. Where does the data come from?
  2. Where does it change?
  3. Who renders it?
  4. Which effects and edge cases are there?
- **CampusFlow walkthrough:**
  - `src/lib/task-store.ts`: one store; `getServerSnapshot` returns "loading", so prerendered HTML never depends on the clock or on storage.
  - `src/hooks/use-tasks.ts`: `useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)`.
  - `src/lib/tasks.ts`: pure functions (`groupTasks`, `filterTasks`) that are easy to test and reason about.
- **Visual:** a three-box diagram: store → hook → components.
- **Speaker notes:** "If you can't explain a file in two sentences, you're not ready to accept it."

### Slide 13: Reviewing AI-generated code (5 min)
- **Key points:** review for correctness, accessibility, consistency and scope, not style trivia.
- **Code review example** (a real finding from Prompt 07): the mobile schedule's day button.
  ```tsx
  // AI wrote:
  <button aria-label="Mon 14 Dec">Mo 14</button>
  ```
  - **Finding:** the accessible name ("Mon 14 Dec") doesn't contain the visible text ("Mo 14"). A voice-control user saying "click Mo 14" fails. This is WCAG 2.5.3 Label in Name, and axe rated it **serious**.
  - **Fix:**
    ```tsx
    <button>Mon 14<span className="sr-only"> Dec, today</span></button>
    ```
  - **Lesson:** automated checks (axe) plus knowing *why* the rule exists.
- **Second example:** an AI may reach for `useEffect(() => setOpen(defaultOpen), [defaultOpen])`. In review, ask: "Is this syncing state that could be derived, or reset with a `key`?"
- **Visual:** before and after code, with the axe rule name.
- **Speaker notes:** Introduce the `campusflow-ui-review` report format: Blocking / Should fix / Polish / Verified OK.

### Slide 14: Debugging with AI, without blindly accepting fixes (5 min)
- **Key points:** the `systematic-debugging` process: **reproduce, form hypotheses, find the root cause, make a minimal fix, verify**.
- **Debugging example** (a real defect in CampusFlow, `docs/DEBUGGING_DEMO.md`):
  - **Symptom:** "My completed tasks disappear after reload when I filter by Completed."
  - **Tempting wrong fix:** "the storage is broken, rewrite persistence".
  - **Evidence:**
    - stored `completedAt` is present, so persistence works;
    - the group has `aria-expanded="false"`;
    - expanding it shows the task.
  - **Root cause:** `useState(defaultOpen)` reads the prop only once; the group component stayed mounted while empty, so the new `defaultOpen` was ignored.
  - **Fix:** one line, `key={filters.status}`, to remount and re-read the default.
  - **Verify:** the reproduction script exits 0, and the behaviour suite goes from 26/28 to 28/28.
- **Visual:** a hypothesis table (rejected / rejected / confirmed) plus the one-line diff.
- **Speaker notes:** Also mention two *test* bugs we hit (ambiguous selectors). Red tests are evidence to investigate, not orders to change the app.

### Slide 15: Verification: lint, typecheck, build, browser (4 min)
- **Key points:** "done" means **evidence**:
  1. `npm run lint`: code rules (React hooks, Next.js).
  2. `npm run typecheck`: `next typegen && tsc --noEmit`.
  3. `npm run build`: prerendering catches more, for example `Date.now()` during render.
  4. **Browser:** behaviour, keyboard and axe.
- **Verification example** (real output from the reference):
  ```
  npm run check  → lint ✓  typecheck ✓
  npm run build  → ✓ Compiled · routes / /tasks /schedule /courses /settings  ○ static
  behaviour.cjs  → PASS 28  FAIL 0
  keyboard.cjs   → 18/18 (skip link, Escape, focus return, 44 px targets…)
  axe-run.cjs    → SERIOUS+CRITICAL: 0 across 28 scans
  ```
- **Visual:** a terminal screenshot of the commands above (re-run them live if time allows).
- **Speaker notes:** The `verification-before-completion` skill says "evidence before claims". If the AI says "it works", ask "show me the command and the output".

### Slide 16: The prompt pipeline, 01 to 07 (4 min)
- **Key points:**

  | # | Prompt | Output | Key skill |
  | --- | --- | --- | --- |
  | 01 | Design research | `DESIGN_RESEARCH.md` | `ui-research` |
  | 02 | Design system | tokens + contrast proof | `campusflow-design` |
  | 03 | Project setup | routes, types, mock data | `campusflow-code-quality` |
  | 04 | UI implementation | the full static UI | `campusflow-design`, `emil-design-eng` |
  | 05 | Functionality | CRUD, filters, localStorage | `vercel-react-best-practices` |
  | 06 | Debugging | `DEBUGGING_DEMO.md` | `systematic-debugging` |
  | 07 | Quality review | `QUALITY_REVIEW.md` | `campusflow-ui-review`, `accessibility` |

- **Visual:** a pipeline diagram (seven boxes left to right), each with its output file.
- **Speaker notes:** Each prompt is independently runnable in a fresh session; that's why each starts with "read these files".

### Slide 17: The expected result (2 min)
- **Key points:**
  - A working app in which **all checks pass**.
  - Reload keeps your tasks.
  - The keyboard works everywhere.
  - Light and dark themes.
  - Mobile bottom bar plus an Add button.
- **Visual:** desktop Today with the detail panel open; the mobile schedule agenda; the mobile Add task form.
- **Speaker notes:** Students won't finish all seven prompts today. The goal is to finish 01–04 well, and take 05–07 home.

### Slide 18: Common mistakes and how to avoid them (3 min)
- **Key points:**

  | Mistake | Avoid it by |
  | --- | --- |
  | Vague prompt ("make it nice") | The six-part prompt template |
  | Accepting code you can't explain | Read store → hook → component before accepting |
  | "It compiles, ship it" | Build + browser + keyboard check |
  | Letting the AI add dependencies | "No new dependencies" in constraints; check `package.json` diffs |
  | Fixing symptoms | Reproduce → hypotheses → root cause |
  | Copying Dribbble designs | Extract patterns; link references, never embed them |
  | Scope creep (auth, backend) | State out-of-scope items in the prompt |
  | AI attribution and identity in commits | Commit as yourself; the repo's settings disable AI attribution |

- **Speaker notes:** Pick two of these and tell the story from the reference build. The Activity reopen bug is a good one: the detail panel reopened when navigating back.

---

## Part B: guided practical (60 min)

### Slide 19: Practical setup (5 min)
- **Instructions:**
  ```bash
  git clone https://github.com/WisdomOfogba/campusflow-workshop.git
  cd campusflow-workshop && npm install && npm run dev
  ```
  Then open the folder in Claude Code, read `prompts/README.md`, and run `/skills`.
- **Checkpoint:** the starter page shows the CampusFlow logo at http://localhost:3000.
- **Speaker notes:** Have TAs watch the chat for `npm install` problems (Node ≥ 20.9).

### Slide 20: Exercise 1, Prompt 01: design research (10 min)
- **Do:** paste `prompts/01-design-research.md` into Claude Code. Open the Dribbble links yourself in a browser.
- **Deliverable:** `docs/DESIGN_RESEARCH.md` with at least the dashboard, task row and navigation decisions.
- **Check:** every decision cites a reference or requirement; no `src/` changes (`git status`).
- **Speaker notes:** Compare a student's decisions with the reference's §3–8 in 2 minutes at the end.

### Slide 21: Exercise 2, Prompt 02: design system (10 min)
- **Do:** run `prompts/02-design-system.md`.
- **Deliverable:** final tokens in `globals.css` plus a contrast table.
- **Check:** ask the agent to show the contrast script output; every row passes; there's no yellow text on white.
- **Speaker notes:** If time is short, students can accept the provisional tokens and move on.

### Slide 22: Exercise 3, Prompt 03: project setup (10 min)
- **Do:** run `prompts/03-project-setup.md`.
- **Check:** `npm run build` lists five static routes; the types compile.
- **Speaker notes:** Point out `cacheComponents` and why `new Date()` must not run during render.

### Slide 23: Exercise 4, Prompt 04: UI implementation (20 min)
- **Do:** run `prompts/04-ui-implementation.md` (start with the shell and the Today page if time is short).
- **Check:** resize to 375 px; Tab through the page; toggle dark mode in DevTools; then run the `campusflow-ui-review` skill.
- **Speaker notes:** This is where the AI is most likely to produce "generic SaaS cards". Have students compare against the reference screenshots and the reject list.

### Slide 24: Wrap-up and homework (5 min)
- **Key points:**
  - Homework: Prompts 05–07.
  - Commit after each prompt with your own identity.
  - Bring one bug you debugged systematically to the next session.
- **Visual:** the pipeline diagram with 01–04 ticked.
- **Speaker notes:** Share the reference repo *after* the session, so students compare against it rather than copy it.

---

## Timing summary

| Part | Slides | Minutes |
| --- | --- | --- |
| A: Theory and demos | 1–18 | 60 |
| B: Practical | 19–24 | 60 |

## Materials checklist for building the slides

1. App screenshots: re-capture the 18-image preview set by running the reference app (Today, Tasks, Schedule, Courses, Settings, task detail, form; light and dark).
2. Logo: `public/assets/logos/campusflow-logo.svg` / `-dark.svg` (PNG versions for slide software).
3. Weak vs improved prompt: slide 7 (source: `prompts/05-functionality.md`).
4. Code review example: slide 13 (source: `docs/QUALITY_REVIEW.md` B1).
5. Debugging example: slide 14 (source: `docs/DEBUGGING_DEMO.md`).
6. Verification output: slide 15 (re-run `scripts/verification/*` for live terminal screenshots).
7. Prompt pipeline table: slide 16 (source: `prompts/README.md`).
8. Design adopt/reject lists: slide 10 (source: `docs/DESIGN_RESEARCH.md` §10–11). Link to Dribbble; don't embed.
