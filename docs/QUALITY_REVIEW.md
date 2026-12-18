# Quality review (Prompt 07)

**Scope:** the complete CampusFlow reference application: `/`, `/tasks`, `/schedule`, `/courses`, `/settings`, the task detail (panel and sheet), the task form, confirmations and notices.
**Date:** 2026-12-18. **Build:** Next.js 16.5.3 production build (`npm run build && npm run start`).
**Skills used:** `campusflow-ui-review`, `accessibility`, `web-design-guidelines`, `campusflow-code-quality`, `verification-before-completion`, `webapp-testing`.

**Verdict:** ready for the workshop. All blocking findings are fixed and re-verified; the remaining items are listed as follow-ups.

## Method

| Check | How | Evidence |
| --- | --- | --- |
| Lint, types, build | `npm run check`, `npm run build` | Pass. All 7 routes prerendered as static (○) |
| Automated accessibility | axe-core 4.14.1 via Playwright on 5 routes × light/dark × 1440/375 px, plus detail-open and form-open states (28 scans), WCAG 2.0/2.1/2.2 A/AA + best-practice | `scripts/verification/axe-run.cjs` |
| Behaviour | 28 scripted checks: CRUD, validation, subtasks, filters, sort, persistence, corrupt and invalid storage, empty store, reset, overflow at 375 px, console errors | `scripts/verification/behaviour.cjs` |
| Keyboard and interaction | 18 scripted checks: skip link, focus ring, open/close detail with focus return, overflow menu, Activity behaviour, sidebar rail and tooltips, reduced motion, sheet focus containment, target size | `scripts/verification/keyboard.cjs` |
| Visual | Screenshots of every page at 1440 and 375 px, light and dark, reviewed by eye | Preview set shared with the instructor (kept outside the repository) |
| Static code review | `web-design-guidelines` rules, `campusflow-ui-review` checklist, `vercel-react-best-practices`; grep for `any`, `console.log`, lint suppressions and raw hex in components | None found |
| Contrast | WCAG formula over every token pair (`docs/DESIGN_GUIDELINES.md` §4), plus the unlisted pairs used by components | 84/84 token pairs pass; delete button 6.57:1 (light) / 7.27:1 (dark) |

## Blocking (all fixed)

| # | Finding | Evidence (before) | Fix | Verified |
| --- | --- | --- | --- | --- |
| B1 | Mobile schedule day buttons: the accessible name ("Mon 14 Dec") didn't contain the visible label ("Mo 14"). This fails WCAG 2.5.3 Label in Name and breaks voice control. | axe `label-content-name-mismatch` (serious), 7 nodes, mobile light and dark | `src/components/schedule/schedule-view.tsx`: removed `aria-label`; visible text is now "Mon 14", with month, "today" and "has deadlines" as `sr-only` text | axe: 0 serious/critical across 28 scans |
| B2 | "Completed" group stayed collapsed when filtering by Status → Completed, so completed tasks looked lost | Prompt 06 reproduction (see `docs/DEBUGGING_DEMO.md`) | `key={filters.status}` on the Completed `TaskGroup` | Reproduction exits 0; behaviour 28/28 |
| B3 | Task detail reopened by itself when returning to a route after navigating away (the selection was kept in state) | keyboard check "detail not reopened when returning" failed | `src/components/app-shell/ui-context.tsx`: clear the selection when the pathname changes ("adjust state while rendering", no effect) | keyboard 18/18 |

## Should fix (fixed)

| # | Finding | Fix |
| --- | --- | --- |
| S1 | Row "More actions" buttons (36×36 px) and notice buttons (36 px tall) were below the project's 44 px mobile target rule. They meet the WCAG 2.2 minimum of 24 px. | `size-11`/`h-11` below 640 px, compact `sm:` sizes on desktop. Keyboard check: 0 visible targets under 44 px at 375 px |
| S2 | /courses: five landmark sections named "Open tasks" (axe `landmark-unique`, moderate) | `srLabelSuffix` adds "for CHM 201" (etc.) to the heading for screen readers |
| S3 | Mobile sample-data notice squeezed its text into a narrow column; on Settings it linked to the page you were already on | Stacked layout below 640 px; the link is hidden on `/settings` |
| S4 | Desktop with the detail panel open: task rows were squeezed ("E.", "Problem…") | Rows lay out with container queries (`@container`, `@lg:`); the right rail hides while the panel is open |
| S5 | Mobile sheet footer wrapped "Mark complete" onto a second line at 375 px | Delete and Edit are icon-only below 640 px (labels kept as `sr-only`) |

## Investigated: not defects

| Observation | Investigation | Conclusion |
| --- | --- | --- |
| Tab from the last control in the mobile sheet reached `<body>` once | Recorded the Tab trail: dialog ×16, `BODY`, dialog ×8 | Native modal `<dialog>` lets focus pass to the browser's own UI, then wraps back; the page behind stays inert |
| Rail tooltip opacity 0 on keyboard focus | Read at 0 ms and at 300 ms: 0 → 1 | Test read mid-fade (150 ms transition); with reduced motion it's instant |
| Behaviour check counted 4 rows for 2 tasks | Selector matched each row's menu button | Test bug, fixed in the test |

## Verified OK

- **Keyboard:** the skip link is the first Tab stop and moves focus to `main`; focus ring is a 3 px solid `focus` outline; Enter opens the task detail and focus moves to its heading; Escape closes it and focus returns to the row; the overflow menu opens with Enter and closes with Escape.
- **Screen readers:** every icon-only control has a name; checkboxes say "Mark “…” as done"; status changes are announced through a polite live region ("Task added", "Task completed", "Task deleted"); form errors are linked with `aria-describedby`, with `aria-invalid` set and focus on the first invalid field.
- **Colour and contrast:** all text ≥ 4.5:1 and UI boundaries ≥ 3:1 in both themes. Course colour is never the only signal (the code is always shown), and the highlighter is never used as text.
- **Responsive:** no horizontal overflow on any route at 375 px; navigation switches at 768 and 1024 px as specified.
- **Empty and error states:** first visit (sample data plus note), no tasks (illustrated empty state), no filter matches, corrupt JSON, wrong data shape, and storage unavailable or full (non-blocking alert).
- **Form validation:** empty title, title over 120 characters, missing date and notes over 1000 characters are blocked with specific messages.
- **Interaction feedback:** toast plus live region, selected-row indicator, active nav pill with `aria-current="page"`, and a confirmation before every destructive action (with Cancel focused).
- **Motion:** only state changes animate (panel, nav pill, toast). `MotionConfig reducedMotion="user"` plus the CSS rule make it instant with reduced motion (measured transition 1e-05 s).
- **React and Next.js:**
  - one external store (`useSyncExternalStore`) with a deterministic loading server snapshot;
  - derived groups, counts and filters with no syncing effects;
  - stable ids as keys;
  - `next/link` and `next/image`;
  - no dynamic route params, so every route prerenders;
  - no `Date.now()` during prerender (time is captured in the store on the client);
  - overlays close when `<Activity>` hides a route;
  - no `any`, no console logging, no lint suppressions.
- **Console:** 0 errors on all routes in all four viewport/theme combinations.

## Remaining follow-ups (not blocking)

1. **Performance was not measured with Lighthouse** in this session. The app is static HTML plus client data; no large images; fonts are self-hosted via `next/font`.
2. Timetable and courses are mock data and can't be edited (by design for the workshop scope).
3. No manual theme override (the app follows the system setting); see research question Q4.
4. In the week grid, a deadline marker can sit on top of a class block's third line of text at the same time.
5. Task detail isn't reflected in the URL, so it can't be deep-linked. This was deliberate, to avoid `useSearchParams` Suspense boundaries under `cacheComponents`.
6. The adapted Aceternity `animated-modal` and `bento-grid` primitives are kept but unused: the reference uses the native `<dialog>` (`src/components/ui/dialog.tsx`) for built-in focus containment.
7. Verification scripts need Playwright and axe-core on the machine, and aren't wired into `npm` scripts (to avoid new dependencies).
