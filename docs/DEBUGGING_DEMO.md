# Debugging demo (Prompt 06): "Completed tasks don't appear when I filter by Completed"

**Real or controlled:** **real defect.** It was found on 2026-12-18 by the automated Prompt 05 verification run in `campusflow-reference`, before any fix. No bug was planted.
**Process:** the `systematic-debugging` skill (root cause before fix), then `verification-before-completion`.

## Summary

On **Tasks**, choosing **Status → Completed** showed a "Completed" heading but no tasks. The data was there; the group was collapsed. The cause was a `useState` initial value that never re-reads its prop. The fix is a one-line `key` that resets the group when the filter changes.

## Symptom

The Prompt 05 behaviour check *"completed task persisted after reload"* failed: after completing a task and reloading, filtering by **Completed** showed no task text.

At first this looks like a persistence bug ("my completed task disappeared after reload"). That assumption is exactly what an AI assistant, or a person, might jump to and "fix" in the storage layer.

## Reproduction steps

1. Open `/tasks` (sample data).
2. Tick the checkbox of "Read chapter 4: Gauss's law". It leaves the Open list.
3. Reload the page.
4. Set **Status** to **Completed**.

**Expected:** the Completed group is expanded and lists the task.
**Actual:** the Completed group heading appears **collapsed** (`aria-expanded="false"`), and its tasks are hidden.

## Evidence

A reproduction script (Playwright, run from a scratch folder, exits 1 while the defect is present):

```js
await page.getByRole('checkbox', { name: /Mark “Read chapter 4: Gauss's law” as done/ }).click();
// A: is it persisted?
JSON.parse(localStorage.getItem('campusflow:v1')).tasks.find(t => t.title.startsWith('Read chapter 4')).completedAt;
await page.reload();
await page.getByLabel('Status').selectOption('done');
// B: group state   C: task visible?   D: visible after manually expanding?
```

Output **before** the fix:

```
A. stored completedAt: 2026-12-18T14:14:57.545Z   ← persistence works
B. Completed group aria-expanded: false            ← group is collapsed
C. completed task visible after choosing Status = Completed: false
D. visible after manual expand: true               ← data is there
exit=1
```

## Hypotheses tried

| # | Hypothesis | Test | Result |
| --- | --- | --- | --- |
| 1 | `localStorage` doesn't save `completedAt`, so the task is lost on reload | Read the stored JSON (evidence A) | **Rejected**: the timestamp is stored |
| 2 | `filterTasks` excludes done tasks when `status = "done"` | Expand the group manually (evidence D); read `filterTasks` in `src/lib/tasks.ts` | **Rejected**: the task is in the filtered list |
| 3 | The Completed group keeps a stale "collapsed" state | Read `aria-expanded` (evidence B); trace `defaultOpen` into `TaskGroup` | **Confirmed** |

Two of the three plausible-sounding hypotheses were wrong. Fixing storage would have changed working code and left the bug in place.

## Root cause

`src/components/tasks/tasks-view.tsx` renders:

```tsx
<TaskGroup title="Completed" … collapsible defaultOpen={filters.status === "done"} />
```

`src/components/tasks/task-group.tsx` turns that prop into state:

```tsx
const [open, setOpen] = useState(defaultOpen);
…
if (tasks.length === 0 && emptyText === undefined) return null;
```

Three facts combine:

1. `useState(initialValue)` reads its argument **only on the first render**. Later changes to `defaultOpen` are ignored by design.
2. With the default "Open" filter, the Completed group has no tasks, so it **returns `null`**. But its hooks have already run, so React keeps the **same component instance** (same type, same position in the tree) with `open = false`.
3. When the user picks "Completed", the same instance renders again with `defaultOpen = true`, which is ignored, and `open` is still `false`.

**The wrong assumption:** "changing the `defaultOpen` prop will open the group." In React, a "default" prop only initialises state; resetting state when an input changes requires a new component identity (a `key`) or controlled state.

## Fix (minimal)

```diff
-        <TaskGroup title="Completed" tasks={g.completed} courses={COURSES} now={now} collapsible defaultOpen={filters.status === "done"} />
+        {/* key: remount when the status filter changes so defaultOpen is re-read (useState ignores later prop changes) */}
+        <TaskGroup key={filters.status} title="Completed" tasks={g.completed} courses={COURSES} now={now} collapsible defaultOpen={filters.status === "done"} />
```

Why this fix: `key` is React's documented way to reset a subtree's state when an identity-defining input changes. It addresses the root cause in one place. Rejected alternatives:
- A `useEffect` that syncs `defaultOpen` into `open`: an extra render and an anti-pattern (vercel-react-best-practices, "derive, don't sync").
- Making every group controlled: a larger refactor that isn't needed for this bug.

## Verification

After the fix, the same reproduction script:

```
B. Completed group aria-expanded: true
C. completed task visible after choosing Status = Completed: true
exit=0
```

- The full Prompt 05 behaviour suite went from **26/28 to 28/28 PASS**. The remaining fail in that run, "course+priority filter (4 rows)", was a **test bug**: its selector counted each row's "More actions" button as a row. It was fixed in the test, not the app.
- `npm run check` and `npm run build` pass.
- Manually, toggling the Completed group still works for the user. The key only changes when the status filter changes.

## What an AI assistant got wrong or right

- **The tempting wrong fix:** the failing test was named "persisted after reload", which points at storage. Evidence A disproved that in one line, so no storage code was touched.
- **Test bugs vs app bugs:** two other failures during this session came from the *test script*: a selector matching two buttons, and `check()` waiting on a checkbox that correctly disappears once its task leaves the Open list. Reading the error message first ("strict mode violation", "click action done… waiting") showed they weren't app defects. Treat red tests as evidence to investigate, not as instructions to change the app.
- **Right:** reproduction before hypothesis, one hypothesis at a time, and the smallest fix with an explanatory comment.

## Lessons for students

1. Reproduce with exact steps and capture state (`aria-expanded`, stored JSON) before reading code.
2. Name your hypotheses and try to **disprove** each one.
3. "Default" props (`defaultOpen`, `defaultValue`) initialise state once. Reset with `key` or make the component controlled.
4. Verify with the original reproduction **and** the wider suite. A fix that breaks something else isn't a fix.
