# Verification scripts (instructor reference)

Browser checks used to verify Prompts 05–07. They aren't part of the app and add **no dependencies** to `package.json`: they need Playwright (and, for the accessibility scan, `axe-core`) available on the machine.

```bash
npm run build && npm run start            # app on http://localhost:3000
# in another terminal, from a folder where playwright (and axe-core) are installed:
node scripts/verification/behaviour.cjs   # Prompt 05: CRUD, validation, filters, persistence, storage errors (28 checks)
node scripts/verification/keyboard.cjs    # Prompt 07: skip link, focus, Escape, Activity, rail, reduced motion, sheet, target size (18 checks)
AXE_PATH=/path/to/axe-core/axe.min.js node scripts/verification/axe-run.cjs   # Prompt 07: axe on 5 routes × light/dark × desktop/mobile + overlays
node scripts/verification/repro-06.cjs    # Prompt 06: reproduction for the Completed-filter defect (exit 0 = fixed)
node scripts/verification/completion.cjs  # Completion interaction: animation, task stays dimmed in place, Completed today updates at once, gone on return/reload, reopen, reduced motion (23 checks)
```

Set `BASE_URL` to test a different origin. Each script starts from a fresh browser context, so sample data is seeded on its first visit.
