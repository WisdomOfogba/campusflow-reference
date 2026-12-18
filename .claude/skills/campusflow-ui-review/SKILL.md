---
name: campusflow-ui-review
description: Review CampusFlow UI against the project's design rules, responsive behaviour and accessibility floor, and report findings as a prioritised file:line list. Use when asked to review, audit, critique or QA a CampusFlow page or component, after finishing a UI prompt, or before committing UI changes. Combines project-specific checks with the generic accessibility and web-design-guidelines skills.
license: MIT (project-specific skill, CampusFlow workshop)
metadata:
  project: CampusFlow
  version: "0.1.0"
---

# CampusFlow UI review

Review UI the way a senior design engineer would before a release: check what users will
actually experience, not just the code style.

## Scope

Ask (or infer from the request) which files/routes to review. Default: files changed since
the last commit under `src/app/` and `src/components/`.

## Process

1. **Read the rules**: `docs/DESIGN_GUIDELINES.md`, the `campusflow-design` skill, and
   `references/review-checklist.md` in this skill.
2. **Static pass**: read each file and run the checklist. For generic a11y/UX rules, apply the
   installed `web-design-guidelines` rules (`.claude/skills/web-design-guidelines/references/command.md`)
   and, for deeper WCAG questions, the `accessibility` skill.
3. **Rendered pass** (whenever the dev server can run): use the `webapp-testing` skill to
   open the route at 375 px, 768 px and 1280 px, in light and dark colour schemes, and with
   `reducedMotion: "reduce"`. Tab through the page. Capture screenshots for evidence.
4. **Report** using the format below. Do not fix things unless the user asked for fixes.

## Output format

```
## CampusFlow UI review — <scope>

### Blocking (must fix)
- src/components/task-card.tsx:42 — Icon-only button has no accessible name. Add aria-label="Mark complete".

### Should fix
- …

### Polish
- …

### Verified OK
- Keyboard: all actions reachable, focus visible.
- …

Evidence: <screenshot paths / commands run>
```

Severity guide: **Blocking** = inaccessible, broken at a breakpoint, violates a
non-negotiable rule, or misleads the user. **Should fix** = inconsistent with the design
system or noticeably degrades experience. **Polish** = refinement.

Never report a check as passed unless you actually performed it.
