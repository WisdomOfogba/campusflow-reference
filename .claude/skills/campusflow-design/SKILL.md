---
name: campusflow-design
description: CampusFlow's project design rules — tokens, typography, icon usage, approved Aceternity components and layout conventions. Use whenever creating, styling or restyling any CampusFlow screen or component (dashboard, task cards, calendar, navigation, modals, empty states), choosing colours/fonts/icons/spacing, or adding an Aceternity component. Not for generic aesthetic exploration of other projects (use frontend-design) or interaction-feel details alone (use emil-design-eng).
license: MIT (project-specific skill, CampusFlow workshop)
metadata:
  project: CampusFlow
  version: "0.1.0"
  status: provisional — design system is finalised by prompts/02-design-system.md
---

# CampusFlow design

CampusFlow is a calm task and schedule companion for university students. Every visual
decision should make a student's next action obvious and reduce anxiety about deadlines.

## Before you design anything

1. Read `docs/DESIGN_GUIDELINES.md` (direction, research findings, principles).
2. Read the current tokens in `src/app/globals.css` (`:root` + `@theme inline`).
3. Read `docs/UI_RESOURCES.md` for the approved component list and adaptation rules.
4. Skim `public/inspirations/references.md` for the reference that matches the surface you
   are building (dashboard, task card, calendar, mobile navigation).

If the guidelines and this skill disagree, `docs/DESIGN_GUIDELINES.md` wins — then update
this skill so they agree again.

## Non-negotiable rules

- **Tokens, not raw values.** Use `bg-surface`, `text-muted-foreground`, `border-border`,
  `text-ink`, `bg-highlight`, etc. Never hard-code hex values in components. If a token is
  missing, add it to `globals.css` (light *and* dark) and document it.
- **Highlight yellow is decorative.** `--cf-highlight` fails contrast as text on light
  surfaces; use it for check marks, progress fills, focus-of-attention markers — never body
  text or the only signal of state.
- **Typography.** `font-sans` (Figtree) for UI text; `font-display` (Bricolage Grotesque)
  only for page titles, dashboard greetings and large numerals. Sentence case. No all-caps
  eyebrow labels. Body line length under ~75ch.
- **Icons are Heroicons only** (`@heroicons/react`). Never emoji, never Tabler/Lucide icons
  (Aceternity sources import Tabler — replace them). See `references/icons.md`.
- **Components.** Use the adapted primitives in `src/components/ui/` first. To add another
  Aceternity component, follow `references/aceternity-adoption.md`. Do not add shadcn/ui
  components or adopt shadcn visual conventions.
- **Motion.** Motion must answer a user action (open, complete, reorder) or orient the user
  once. No decorative looping effects on productivity surfaces. Always respect
  `prefers-reduced-motion` (`useReducedMotion` from `motion/react`).
- **Accessibility floor.** Visible `focus-visible` styles, 4.5:1 text contrast, 44×44 px
  touch targets on mobile, semantic elements before ARIA.
- **Responsive.** Design mobile-first; verify at 375 px, 768 px and 1280 px.

## Workflow

1. State which surface you are designing and which reference(s) inform it.
2. Sketch the layout in words or ASCII; check it against the principles in
   `docs/DESIGN_GUIDELINES.md` before writing code.
3. Build with tokens + approved primitives.
4. Screenshot at the three breakpoints (the `webapp-testing` skill can help) and critique.
5. Run the `campusflow-ui-review` skill before declaring the UI done.

## Related skills

- `frontend-design` — general aesthetic direction and anti-template guidance.
- `emil-design-eng` — interaction polish (press states, popover origins, timing).
- `vercel-composition-patterns` — component API design.
- `campusflow-ui-review` — review checklist for finished UI.

## References

- `references/icons.md` — icon sizes, variants and accessibility.
- `references/aceternity-adoption.md` — checklist for bringing in an Aceternity component.
