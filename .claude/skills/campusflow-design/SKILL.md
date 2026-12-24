---
name: campusflow-design
description: CampusFlow's project design rules — tokens, typography, icon usage, approved Aceternity components and layout conventions, including how a student's own approved design brief (docs/MY_DESIGN.md) replaces the default direction in the Customisation Challenge. Use whenever creating, styling or restyling any CampusFlow screen or component (dashboard, task cards, calendar, navigation, modals, empty states), choosing colours/fonts/icons/spacing, or adding an Aceternity component. Not for generic aesthetic exploration of other projects (use frontend-design) or interaction-feel details alone (use emil-design-eng).
license: MIT (project-specific skill, CampusFlow workshop)
metadata:
  project: CampusFlow
  version: "0.1.0"
  status: provisional — design system is finalised by prompts/02-design-system.md
---

# CampusFlow design

CampusFlow is a calm task and schedule companion for university students. Every visual
decision should make a student's next action obvious and reduce anxiety about deadlines.

## Which design direction applies

- **If `docs/MY_DESIGN.md` exists and carries the student's approval line** (Customisation Challenge, `prompts/practical/`), that brief defines the palette, typography, layout, spacing, radii and component style. Implement *their* direction. Don't steer it back to ink and highlighter, and don't aim to match the reference app.
- **Otherwise** use the default "ink and highlighter" direction in `docs/DESIGN_GUIDELINES.md` (engineering sequence, Prompts 01–07).
- **In both cases**, the rules marked *always* below still apply.

## Before you design anything

1. Read `docs/MY_DESIGN.md` if it exists, then `docs/DESIGN_GUIDELINES.md` (direction, research findings, principles).
2. Read the current tokens in `src/app/globals.css` (`:root` + `@theme inline`).
3. Read `docs/UI_RESOURCES.md` for the approved component list and adaptation rules.
4. Skim `public/inspirations/references.md` for the reference that matches the surface you
   are building (dashboard, task card, calendar, mobile navigation).

If the guidelines and this skill disagree, `docs/DESIGN_GUIDELINES.md` wins — then update
this skill so they agree again.

## Rules

*Always* = applies to every direction, including a student's own brief. *Default* = the ink-and-highlighter direction; an approved `docs/MY_DESIGN.md` may replace it.

- **Always: tokens, not raw values.** Use `bg-surface`, `text-muted-foreground`, `border-border`,
  `text-ink`, `bg-highlight`, etc. Never hard-code hex values in components. If a token is
  missing, add it to `globals.css` (light *and* dark) and document it.
- **Default: highlight yellow is decorative.** `--cf-highlight` fails contrast as text on light
  surfaces; use it for check marks, progress fills, focus-of-attention markers — never body
  text or the only signal of state.
- **Default typography.** `font-sans` (Figtree) for UI text; `font-display` (Bricolage Grotesque)
  only for page titles, dashboard greetings and large numerals. Sentence case. No all-caps
  eyebrow labels. Body line length under ~75ch. A student brief may choose other OFL fonts from
  `next/font/google`, two families at most, loaded through `next/font`. Keep readable sizes (≥ 14 px UI text).
- **Always: icons are Heroicons only** (`@heroicons/react`). Never emoji, never Tabler/Lucide icons
  (Aceternity sources import Tabler — replace them). See `references/icons.md`.
- **Always: components.** Use the adapted primitives in `src/components/ui/` first. To add another
  Aceternity component, follow `references/aceternity-adoption.md`. Do not add shadcn/ui
  components or adopt shadcn visual conventions.
- **Always: motion.** Motion must answer a user action (open, complete, reorder) or orient the user
  once. No decorative looping effects on productivity surfaces. Always respect
  `prefers-reduced-motion` (`useReducedMotion` from `motion/react`).
- **Always: accessibility floor.** Visible `focus-visible` styles, 4.5:1 text contrast, 44×44 px
  touch targets on mobile, semantic elements before ARIA.
- **Always: responsive.** Design mobile-first; verify at 375 px, 768 px and 1280 px.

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
