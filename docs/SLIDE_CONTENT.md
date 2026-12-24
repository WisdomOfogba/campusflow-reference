# CampusFlow workshop: slide content

**Format:** virtual class, two hours:
- **Part A, teaching (60 min):** vibe coding · AI coding tools · prompt engineering · context engineering · project instructions and skills · AI-assisted development workflow · reviewing generated code · debugging and handling AI failures · testing and verification.
- **Part B, student-led CampusFlow Customisation Challenge (60 min):** students inspect the starter, choose their own visual direction, personalise the interface, add one feature they choose, and review, debug and verify it (`docs/PRACTICAL.md`, `campusflow-workshop/prompts/practical/`).

**Students are not asked to reproduce this reference application.** Present it as one worked example.

**Audience:** students who can read basic HTML, CSS and JavaScript; no React expertise assumed.

**Repositories:**
- student starter `campusflow-workshop`: https://github.com/WisdomOfogba/campusflow-workshop
- instructor reference `campusflow-reference`: https://github.com/WisdomOfogba/campusflow-reference

**Visual assets:**
- logo: `public/assets/logos/`
- empty-state illustration: `public/assets/images/illustration-empty-tasks.svg`
- app screenshots: capture them from the running reference app (`npm run build && npm run start`) at 1440 px and 375 px, light and dark
- every example below comes from the real build in this repository

> Design-reference screenshots from Dribbble are copyrighted. Don't put them on slides; link to them instead (see `public/inspirations/references.md`).

---

## Part A: teaching (60 min)

### Slide 1: CampusFlow: building with an AI coding agent (2 min)
- **Key points:**
  - Students juggle courses, labs, essays and part-time work.
  - Deadlines live in five places: VLE, email, WhatsApp, paper, memory.
  - CampusFlow puts tasks, deadlines and the class timetable in one calm view.
- **Visual:** the logo, plus the reference Today screen on desktop and mobile.
- **Speaker notes:** Ask "Where do *you* keep deadlines?" and collect two or three answers in chat.

### Slide 2: Today's plan (2 min)
- **Key points:**
  - Hour 1: how to work *with* an AI coding agent, using one real project as the running example.
  - Hour 2: **your** CampusFlow. You pick the look and one feature, then review and verify it.
  - The reference app is *one* outcome. Yours should look different.
- **Visual:** a two-column timeline (Teach | Build), with the six challenge steps on the right.
- **Speaker notes:** Lower the pressure: a small, verified change beats a big, broken one.

### Slide 3: The stack and why (2 min)
- **Key points:**

  | Choice | Why |
  | --- | --- |
  | Next.js 16.5 (App Router) | Industry standard; file-based routes; static prerendering |
  | React 19 | Component model |
  | TypeScript (strict) | The AI's mistakes become compile errors instead of runtime surprises |
  | Tailwind CSS 4 | Design tokens become utilities (`bg-surface`), so styling stays consistent |
  | Heroicons | One consistent icon set |
  | Aceternity UI (copied and adapted) | Visual component source; we adapt rather than install blindly |
  | localStorage | Persistence without a backend |

- **Speaker notes:** "Next.js 16 is newer than most AI training data." Point at `AGENTS.md`, which tells the agent to read the version-matched docs. That's context engineering, coming up on slide 7.

### Slide 4: Vibe coding, and its limits (4 min)
- **Key points:**
  - Vibe coding: describe what you want in natural language and let the AI write the code.
  - **Great for:** prototypes, boilerplate, exploring ideas fast.
  - **Risky for:** anything others will use: hidden bugs, inaccessible UI, security issues, code nobody understands.
  - Today: **structured vibe coding**. You own the intent, the constraints, the approvals and the verification; the AI does the typing.
- **CampusFlow example:** "make a todo app" produces *a* todo app. CampusFlow needs today-first ordering, keyboard support, a storage-error notice and 4.5:1 contrast. None of those happen unless you ask and check.
- **Speaker notes:** Frame vibe coding as a power tool that needs guards, not as something to sneer at.

### Slide 5: AI coding tools: a quick map (4 min)
- **Key points:**

  | Kind | What it does | Good for | Watch out for |
  | --- | --- | --- | --- |
  | Chat assistants | Answer questions; paste code in and out | Explaining, small snippets | No project context; copy-paste errors |
  | Inline completion (IDE) | Suggests the next lines as you type | Speed on code you already understand | Plausible-but-wrong completions |
  | **Agentic coding tools** (e.g. Claude Code) | Read files, run commands, edit many files, follow project instructions and skills | Multi-file work with verification | Acts on your machine: use permissions, review diffs |
  | App builders | Generate whole apps from a description | Throwaway prototypes | Hard to review, own and extend |

  - Why Claude Code here: it reads `CLAUDE.md` and skills, runs `npm run check`, and asks permission before acting.
- **Demo (1 min):** open the starter in Claude Code and show `.claude/settings.json`: it allows the quality scripts, denies reading `.env`, blocks the shadcn CLI, and sets AI commit attribution to empty.
- **Speaker notes:** Tools change monthly; the workflow on slide 9 doesn't.

### Slide 6: Prompt engineering for software (5 min)
- **Key points:** a good coding prompt states **objective, context, constraints, steps, acceptance criteria and verification**, plus *approval gates* where a human decides.
- **Weak prompt example:**
  > "Add a way to add tasks to my app and make it look nice."
- **Improved prompt example** (condensed from `prompts/05-functionality.md`):
  > **Objective:** Let students create and edit tasks with validation, saved in localStorage.
  > **Context:** Read `AI_CONTEXT.md`, `src/types/index.ts`, `src/lib/task-store.ts`.
  > **Constraints:** No backend. One store. No `useEffect` for derived data. Labels, `aria-invalid` and `aria-describedby` on every field. No new dependencies.
  > **Steps:**
  > 1. Build the form: title 1–120 characters required, due date required, priority, optional course and notes.
  > 2. Validate on submit, then on change.
  > 3. Focus the first invalid field.
  > 4. Announce "Task added".
  > **Acceptance:** an empty title is blocked with a message; data survives a reload; corrupt storage shows a notice and doesn't crash.
  > **Verify:** `npm run check && npm run build`, then the browser behaviour checks.
- **Visual:** the weak and improved prompts side by side, colour-coded by section.
- **Speaker notes:** Ask "What would the AI have to *guess* in the weak prompt?" Each guess is a coin-flip bug. Mention that the challenge prompts (P1–P6) are short versions of this same anatomy.

### Slide 7: Context engineering (4 min)
- **Key points:** context is everything the agent should know without being told again:
  - `CLAUDE.md`, which loads `AI_CONTEXT.md` and `AGENTS.md`, every session;
  - `AI_CONTEXT.md`: purpose, users, stack, conventions, design direction, **restrictions**;
  - `docs/`: brief, guidelines, tech stack, asset manifest;
  - in the challenge, **your** `docs/MY_DESIGN.md` becomes context too;
  - the *right files* for the task, named in the prompt.
- **CampusFlow example:** because `AI_CONTEXT.md` says "Heroicons only", the agent replaced Aceternity's Tabler icons instead of installing a second icon library.
- **Visual:** a file tree with `CLAUDE.md` → `AI_CONTEXT.md` → `docs/` highlighted.
- **Speaker notes:** Context engineering beats prompt cleverness: write it once, benefit every session.

### Slide 8: Project instructions and skills (4 min)
- **Key points:**
  - **Project instructions** (`CLAUDE.md`) are always loaded.
  - **Skills** (`.claude/skills/<name>/SKILL.md`) are packaged know-how that loads when relevant.
  - 14 skills (`docs/SKILLS_INVENTORY.md`): 10 vetted third-party ones (frontend design, React best practices, accessibility, systematic debugging, verification…) and 4 CampusFlow ones (design, UI review, code quality, asset research).
  - `campusflow-design` applies *your* approved `MY_DESIGN.md` in the challenge, and the default ink-and-highlighter direction otherwise.
  - **Vet skills like dependencies:** read the SKILL.md and scripts, check the licence, pin the commit.
- **Demo (1 min):** ask "Which skills apply to reviewing a page?" and show `campusflow-ui-review` being chosen.
- **Speaker notes:** A skill is a reusable senior colleague. A malicious skill is a supply-chain risk.

### Slide 9: The AI-assisted development workflow (5 min)
- **Key points:**
  - **Inspect → plan → approve → implement → review → debug → verify → commit.**
  - Humans own the approval gates: the design brief, the feature plan, and the commit.
  - Small steps; each one ends with evidence.
  - Commit as yourself, without AI co-author lines.
- **CampusFlow example:** the engineering sequence (`prompts/01`–`07`) built this reference app:

  | # | Prompt | Output |
  | --- | --- | --- |
  | 01 | Design research | `DESIGN_RESEARCH.md` |
  | 02 | Design system | tokens + contrast proof (84/84) |
  | 03 | Project setup | routes, types, mock data |
  | 04 | UI implementation | the full UI |
  | 05 | Functionality | create/edit/delete, filters, localStorage |
  | 06 | Debugging | `DEBUGGING_DEMO.md` |
  | 07 | Quality review | `QUALITY_REVIEW.md` |

  The challenge pack (P1–P6) is the same workflow compressed into one hour.
- **Visual:** a workflow loop diagram, plus the pipeline table.
- **Speaker notes:** The workflow outlives any particular tool.

### Slide 10: From design references to decisions (3 min)
- **Key points:**
  - Study references, extract patterns, then **decide**. Don't copy.
  - Measure, don't guess: one reference's secondary text measured **1.7–2.5:1** contrast, which fails WCAG, so we rejected pale grey text.
  - Every decision is traceable (`docs/DESIGN_RESEARCH.md` §13).
- **CampusFlow examples:**
  - adopted: today-first grouping, text progress "2 of 5", side-peek detail, colour-coded timetable;
  - rejected: stat-tile rows, emoji icons, avatar stacks, hidden nav labels.
- **Visual:** a two-column "Adopt / Reject" list, plus the reference Today screen. **Link** the Dribbble shots; don't embed them.
- **Speaker notes:** In the challenge, students do a 10-minute version of this in P2, for their own direction.

### Slide 11: Reading AI-generated code (3 min)
- **Key points:** read top-down:
  1. Where does the data come from?
  2. Where does it change?
  3. Who renders it?
  4. Which effects and edge cases are there?
- **CampusFlow walkthrough:**
  - `src/lib/task-store.ts`: one store, and the server snapshot is "loading", so prerendered HTML never depends on the clock;
  - `src/hooks/use-tasks.ts`: reads the store with `useSyncExternalStore`;
  - `src/lib/tasks.ts`: pure functions (`groupTasks`, `filterTasks`).
- **Speaker notes:** "If you can't explain a file in two sentences, you're not ready to accept it."

### Slide 12: Reviewing generated code (5 min)
- **Key points:** review for correctness, accessibility, consistency and scope, not style trivia. Report it as Blocking / Should fix / Polish / Verified OK (`campusflow-ui-review`).
- **Code review example** (a real finding from Prompt 07):
  ```tsx
  // Generated:
  <button aria-label="Mon 14 Dec">Mo 14</button>
  ```
  - **Finding:** the accessible name doesn't contain the visible text, so a voice-control user saying "click Mo 14" fails. This is WCAG 2.5.3 Label in Name, and axe rated it **serious**.
  - **Fix:**
    ```tsx
    <button>Mon 14<span className="sr-only"> Dec, today</span></button>
    ```
- **Second example:** when you see `useEffect(() => setOpen(defaultOpen), [defaultOpen])`, ask "Is this syncing state that could be derived, or reset with a `key`?"
- **Speaker notes:** AI reviewers are wrong in both directions. Students verify one finding themselves in P5.

### Slide 13: Debugging and handling AI failures (6 min)
- **Key points:** common AI failure modes, and the response to each:

  | Failure | Example | Response |
  | --- | --- | --- |
  | Hallucinated files/APIs | References a file that doesn't exist | Open it; ask for the source |
  | Outdated framework knowledge | Next.js 15 patterns in a 16.5 project | Point at `AGENTS.md` and the bundled docs |
  | Symptom fixes | "Storage is broken, rewrite it" | Demand reproduction, hypotheses, root cause |
  | Overconfident "done" | "All tests pass" with no test suite | Ask for the command and its output |
  | Scope creep | Adds a backend, auth or a dependency | Restate the constraints; check `git diff package.json` |
  | Test bug vs app bug | A selector matches two buttons | Read the error message before changing the app |

- **Debugging example** (a real CampusFlow defect, `docs/DEBUGGING_DEMO.md`):
  - **Symptom:** "Completed tasks disappear after reload when I filter by Completed."
  - **Tempting wrong fix:** rewrite persistence.
  - **Evidence:**
    - stored `completedAt` is present, so persistence works;
    - the group has `aria-expanded="false"`;
    - expanding it shows the task.
  - **Root cause:** `useState(defaultOpen)` reads the prop only once.
  - **Fix:** one line, `key={filters.status}`.
  - **Verify:** the reproduction passes; behaviour checks go from 26/28 to 28/28.
- **Speaker notes:** The `systematic-debugging` skill: no fix without the root cause. P6 gives students the exact prompt.

### Slide 14: Testing and verification (4 min)
- **Key points:** "done" means **evidence**:
  1. `npm run lint`
  2. `npm run typecheck` (`next typegen && tsc --noEmit`)
  3. `npm run build`: prerendering catches extra issues such as `Date.now()` during render
  4. browser checks at 375 px and desktop, light and dark, and with the keyboard
  5. scripted checks where you have them
- **Verification example** (real output from this repository):
  ```
  npm run check  → lint ✓  typecheck ✓
  npm run build  → ✓ Compiled · / /tasks /schedule /courses /settings  ○ static
  behaviour.cjs  → PASS 28  FAIL 0
  keyboard.cjs   → 18/18
  axe-run.cjs    → SERIOUS+CRITICAL: 0 across 28 scans
  ```
- **Speaker notes:** In P6, students write `docs/MY_CHALLENGE.md` and may only record checks that actually ran.

### Slide 15: Common mistakes (3 min)
- **Key points:**

  | Mistake | Avoid it by |
  | --- | --- |
  | Vague prompts | Goal, context, constraints, "done when" |
  | Letting the AI code before you approve the design or plan | Approval gates (P2, P4) |
  | Accepting code you can't explain | Read data flow first |
  | "It compiles, ship it" | Browser + keyboard + dark mode checks |
  | New dependencies, backend or auth | State it in the constraints; check the diff |
  | Pale text "because it looks nice" | Contrast table in `MY_DESIGN.md` |
  | Copying a reference design or the reference app | Your own direction; link references, don't embed them |
  | AI attribution in commits | Commit as yourself |

### Slide 16: Challenge briefing (4 min)
- **Key points:**
  - The starter has the stack, tokens, fonts, logo, two primitives, skills and docs, but **no app screens**. You build your own slice.
  - **You may change:** colours, fonts (OFL, two families at most), layout, spacing, radii, components, copy, sample data, your feature.
  - **You must keep:**
    - the stack;
    - WCAG 2.2 AA (contrast, focus, keyboard, 44 px targets);
    - Heroicons only, and no shadcn;
    - no backend or auth;
    - no unexplained dependencies;
    - licensed assets only;
    - passing check and build;
    - commits under your own name.
  - Success is judged against **your** brief, not the reference.
- **Visual:** the six steps with times (8 / 10 / 15 / 15 / 12 min), and the "may change / must keep" table from `prompts/practical/README.md`.
- **Speaker notes:** Share the starter link and `docs/PRACTICAL.md`. Breakout rooms open now.

---

## Part B: CampusFlow Customisation Challenge (60 min)

Keep one slide on screen per step, with a visible timer. Students work in their own copy of `campusflow-workshop`.

### Slide 17: P1, inspect the starter (8 min)
- **Do:** run `prompts/practical/p1-inspect-project.md`. It makes no file changes.
- **Done when:** the student can say what exists, what they'll build and which rules they can't break; `git status` is clean.
- **Facilitator:** check that the agent didn't invent files ("open one file it mentioned").

### Slide 18: P2, choose your visual direction (10 min)
- **Do:** run `p2-design-personalisation.md` with *their* student, three feeling words and ideas.
- **Output:** `docs/MY_DESIGN.md` with a contrast table and **their approval line**.
- **Facilitator:**
  - The most common issue is contrast failures; students adjust the tokens.
  - Make sure nobody lets the AI start coding before they approve the brief.

### Slide 19: P3, personalise the interface (15 min)
- **Do:** run `p3-implement-design.md`: tokens, fonts, and one "Today" screen with their own sample tasks.
- **Check:** 375 px, desktop, dark mode, Tab through the page; `npm run check && npm run build`.
- **Facilitator:** watch for raw hex colours in components and `new Date()` during render (a prerender error). Call time at the **33-minute mark**: "Start your feature".

### Slide 20: P4, add a feature you choose (15 min)
- **Do:** pick a feature (complete tasks, add-task form, filter, persistence, progress summary, theme switch, focus timer, or their own idea) and run `p4-student-feature.md`. **Approve the plan first.**
- **Done when:** it works including the named edge cases, or the student can explain exactly what's missing.
- **Facilitator:** check `git diff package.json`. Call time at the **48-minute mark**: "Start reviewing and verifying".

### Slide 21: P5 and P6, review, debug, verify (12 min)
- **Do:**
  - P5: self-review the diff, then fix the Blocking findings.
  - P6: debug systematically if needed, run check and build, write `docs/MY_CHALLENGE.md`, and commit under your own name.
- **Done when:** the claims in `MY_CHALLENGE.md` match real output; unchecked items say "not checked".
- **Facilitator:** if time allows, invite 2–3 students to share a screenshot, their one-sentence direction and one bug they found.

### Slide 22: Wrap-up (shown during the final minute)
- **Key points:**
  - Take-home: the engineering sequence (Prompts 01–07) for self-study.
  - The reference repository is shared now, for comparison, not copying.
  - Bring one bug you debugged systematically to the next session.
- **Visual:** the workflow loop from slide 9 with every step ticked.

---

## Timing summary

| Part | Slides | Minutes |
| --- | --- | --- |
| A: Teaching | 1–16 | 60 (2+2+2+4+4+5+4+4+5+3+3+5+6+4+3+4) |
| B: Customisation Challenge | 17–21 (22 during the last minute) | 60 (8+10+15+15+12) |

## Materials checklist for building the slides

1. App screenshots: capture from the running reference app (Today, Tasks, Schedule, Courses, Settings, task detail, form; light and dark; 1440 px and 375 px).
2. Logo: `public/assets/logos/campusflow-logo.svg` / `-dark.svg` (PNG versions for slide software).
3. Weak vs improved prompt: slide 6 (source: `prompts/05-functionality.md`).
4. AI tool map: slide 5. AI failure-mode table: slide 13.
5. Code review example: slide 12 (source: `docs/QUALITY_REVIEW.md` B1).
6. Debugging example: slide 13 (source: `docs/DEBUGGING_DEMO.md`).
7. Verification output: slide 14 (re-run `scripts/verification/*` for live terminal screenshots).
8. Workflow loop and prompt pipeline: slide 9 (source: `campusflow-workshop/prompts/README.md`).
9. Challenge rules ("may change / must keep"): slide 16 (source: `campusflow-workshop/prompts/practical/README.md`).
10. Design adopt/reject lists: slide 10 (source: `docs/DESIGN_RESEARCH.md` §10–11). Link to Dribbble; don't embed.
