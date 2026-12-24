# Prompts: canonical location

The workshop prompts are **not copied into this repository**, so the two copies can't drift apart.

**Canonical location:** `campusflow-workshop/prompts/`
https://github.com/WisdomOfogba/campusflow-workshop/tree/main/prompts

It contains two workflows:

| Workflow | Files | Role | Executed here? |
| --- | --- | --- | --- |
| **Step-by-step build prompts** | `BUILD_PROMPTS.md` | About 35 small steps students follow (and edit) to build their own CampusFlow from the starter; they recreate an app like this one | **Indirectly**: this app is what the steps aim to reproduce; students run them in their own copy of `campusflow-workshop` |
| **Engineering sequence** | `00`–`07` | Seven long, structured prompts that built this reference app with the fixed "ink and highlighter" design (advanced self-study) | **Yes**: see the build log below |

## Reference build log

| Prompt | Result in this repository (2026-12-18) | Key outputs | Verification |
| --- | --- | --- | --- |
| 00 Infrastructure | Applied | Stack, skills, docs, assets | check + build |
| 01 Design research | Done | `docs/DESIGN_RESEARCH.md`; 6 private references organised outside the repo | 14 sections; no `src/` changes |
| 02 Design system | Done | Final tokens in `src/app/globals.css`; `docs/DESIGN_GUIDELINES.md` (final) | 84/84 contrast pairs pass; check + build |
| 03 Project setup | Done | 5 static routes + not-found, types, mock data, date/task/course utilities, navigation config | All routes static (○); check + build |
| 04 UI implementation | Done | Shell (sidebar/rail, bottom bar, FAB), Today, Tasks, Schedule (week grid / day agenda), Courses, Settings, task detail panel/sheet, empty and loading states | Screenshots at 375/1440 px (+768/1280 behaviour by breakpoint), light/dark; 0 console errors |
| 05 Functionality | Done | `src/lib/task-store.ts` (localStorage, validation, storage errors), form, subtasks, filters/sort, delete confirmations | 28/28 behaviour checks (`scripts/verification/behaviour.cjs`) |
| 06 Debugging | Done (real defect) | `docs/DEBUGGING_DEMO.md`; one-line fix in `tasks-view.tsx` | Reproduction exits 0 after the fix |
| 07 Quality review | Done | `docs/QUALITY_REVIEW.md`; 3 blocking + 5 should-fix items fixed | axe 0 violations (28 scans); keyboard 18/18; behaviour 28/28 |
| Enhancement (2026-12-24) | Done | Task-completion interaction: animated check, completed task stays dimmed in place until the user leaves the page, "Completed today" updates immediately (`ui-context.tsx` `setDone` / `recentlyCompletedIds`, `task-checkbox.tsx`, `task-row.tsx`, `.cf-strike` in `globals.css`) | `scripts/verification/completion.cjs` 23/23; regressions: behaviour 28/28, keyboard 18/18, axe 0 serious/critical, repro-06 passes; check + build |

Notes:
- Prompts 04 and 05 were implemented in close succession. The 04 criteria were checked against the screenshots and the 05 criteria against the behaviour suite.
- All of the above was committed as `07ac14c` ("feat: build CampusFlow reference app through prompts 01-07") and pushed to `main`.
- **Re-verified on 2026-12-18** from a clean working tree at that commit: `npm run check` pass, `npm run build` pass, behaviour 28/28, keyboard 18/18, axe 0 serious/critical across 28 scans, Prompt 06 reproduction passes.
