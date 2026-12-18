# CampusFlow design guidelines

Shared between `campusflow-workshop` and `campusflow-reference`. **Status: provisional (infrastructure research).**
This document records the research and the design *direction*. The complete design system (full token scale, component specs) is defined in `prompts/02-design-system.md` and recorded here when it is done. Until then, treat values below as starting points, not final.

## 1. Design direction

**"Ink and highlighter."** CampusFlow should feel like a well-kept paper planner: calm ink-blue structure on soft paper surfaces, with one warm highlighter accent that marks what is done or what needs attention *right now*. It is a working tool students open many times a day, so it should be quiet, fast to scan and kind about deadlines, never alarming.

Audience: university students juggling courses, assignments, exams and personal tasks, mostly on laptops in study sessions and on phones between classes.

## 2. Research summary

Sources: `public/inspirations/references.md` (14 references, of which one was viewed first-hand and the rest are based on designer captions), Aceternity UI catalogue review, Vercel Web Interface Guidelines and the `frontend-design` skill.

| Finding | Implication for CampusFlow |
| --- | --- |
| Strong dashboards lead with "today" and push the rest down (Taskly, Halo Lab). | Information order: due today/overdue, then upcoming, then the rest. |
| Progress shown as text ("6 of 10 tasks completed") is quicker to read than bars alone (Taskly). | Pair any progress bar with a text count. |
| Task details open as a side peek on desktop (Enver Studio). | Detail view: side panel at ≥ lg, full-height sheet on mobile. |
| Shipped mobile to-do apps put "Add" within thumb reach and use bottom navigation (Todoist). | Mobile: bottom nav plus a primary Add action. Desktop: sidebar. |
| Most references are near-monochrome with one accent. | One accent hue (highlighter). Status colours used sparingly and never alone. |
| Greeting + 3D-icon stat tiles is a ubiquitous template look. | Avoid it. If we show counts, make them part of the today list, not decorative tiles. |
| Many Aceternity components are decorative, continuous animations. | Use Aceternity for structure and responsive feedback (modal, grid, nav, stateful button), not ambience. |

## 3. Visual principles

1. **Today is the hero.** The most important element on any screen is the next thing the student must do.
2. **One accent, used for meaning.** Highlighter yellow marks completion and focus, never decoration.
3. **Structure from type and spacing, not boxes.** Prefer whitespace and type weight over nested cards and borders. Cards are for things you can act on (a task), not for every section.
4. **Calm about deadlines.** Overdue states are clear but not red-alarm everywhere. Pair colour with text and an icon.
5. **Motion explains change.** Animate opening, completing and reordering. Do nothing decorative on work surfaces, and respect reduced motion.
6. **Accessible by default.** WCAG 2.2 AA, keyboard complete, visible focus, 44 px touch targets.

## 4. Colour direction (provisional)

Derived from the logo. Tokens live in `src/app/globals.css`.

| Token | Light | Dark | Role | Notes |
| --- | --- | --- | --- | --- |
| `ink` | `#172340` | `#172340` | Brand, logo tile, primary actions | White on ink ≈ 15.6:1 |
| `highlight` | `#F7C548` | `#F7C548` | Completion and focus marks | **Decorative only.** About 1.6:1 on white, so never use it for text. Ink on highlight ≈ 9:1. |
| `background` | `#F6F7FB` | `#0E1526` | App canvas | |
| `surface` | `#FFFFFF` | `#151E33` | Cards, panels | |
| `surface-muted` | `#EEF1F7` | `#1C2740` | Hover, secondary areas | |
| `border` | `#D5DAE6` | `#2A3754` | Dividers, outlines | |
| `foreground` | `#172340` | `#EEF1F7` | Body text | |
| `muted-foreground` | `#5B6478` | `#A3ADC2` | Secondary text | ≈ 5.5:1 on background (light), ≈ 8.1:1 (dark) |
| `focus` | `#2F5BEA` | `#8AA6FF` | Focus rings | |

Still to define in prompt 02: semantic status colours (overdue, due soon, done), course colour palette (for tagging courses, 6–8 hues checked for contrast in both themes), and elevation.

Avoid: purple gradients, warm cream with terracotta, acid-green on black, and gradient washes as decoration (see `frontend-design` calibration list).

## 5. Typography research

**Method.** Six OFL families available through `next/font/google` were rendered side by side with real CampusFlow content: a greeting, a task row with a course code and time, numerals and the ambiguous glyphs `Il1 0O rn m`. The files came from github.com/google/fonts. All six support tabular numerals (`tnum`).

| Family | Observations | Verdict |
| --- | --- | --- |
| **Figtree** | Friendly geometric with open apertures. Reads well at 14–16 px. Warm without being childish. `I`/`l` are similar, but `1` is distinct. Stylistic sets ss01/ss02. | **Provisional UI/body face** |
| **Bricolage Grotesque** | Variable optical size, width and weight. At display sizes its higher optical size gives it character. At text sizes it is fairly neutral. | **Provisional display face** (titles, greeting, large numerals) |
| Manrope | Wide and modern. Distinctive numerals. Wide setting costs space in dense task lists. | Alternative body face |
| Plus Jakarta Sans | Polished geometric. Very common on Dribbble dashboards. | Not chosen (template tell) |
| Instrument Sans | Compact and crisp. Good for dense tables. | Alternative for data-dense views |
| Geist | Scaffold default and neutral. | Not chosen (default, not a decision) |

Rules:
- Two families at most: `font-sans` (Figtree) and `font-display` (Bricolage Grotesque).
- Tabular numerals (`tabular-nums`) for times, dates and counts in lists.
- Sentence case everywhere. No all-caps eyebrow labels. Body lines ≤ 75 characters.
- A provisional scale (finalise in prompt 02): 12 / 14 / 16 (body) / 20 / 24 / 30 / 36 px; line-height 1.5 for body and 1.2 for headings.

## 6. Spacing and layout principles

- 4 px base unit; use Tailwind's default spacing scale (multiples of 0.25 rem).
- Component inner padding of 12–16 px; section gaps of 24–32 px; page gutters of 16 px on mobile and 24–32 px on desktop.
- Radii by hierarchy, not one radius everywhere: controls 8 px, cards 12 px, dialogs and sheets 16 px.
- Breakpoints to verify: 375, 768 and 1280 px. Navigation is a sidebar from `md` up and bottom nav plus an Add action below `md`.
- Max content width of about 1200 px for the dashboard. Reading content is capped at `max-w-prose`.

## 7. Component consistency

- Primitives live in `src/components/ui/` (adapted Aceternity). Features compose primitives; they don't restyle them ad hoc.
- One concept maps to one Heroicon (mapping in `.claude/skills/campusflow-design/references/icons.md`).
- Every interactive component defines hover, focus-visible, active and disabled states and a reduced-motion behaviour.
- Same action, same name, everywhere (a button labelled "Add task" produces a toast saying "Task added").
- Empty states use `public/assets/images/illustration-empty-tasks.svg` plus one sentence and one action.

## 8. Brand assets

- Logo: `public/assets/logos/`. Mark = rounded ink tile + open "C" + highlighter check flowing out of the C. Use `campusflow-logo.svg` on light, `campusflow-logo-dark.svg` on dark, and the mark alone at ≤ 32 px. Keep clear space of at least ¼ of the mark's height around the logo. Do not recolour, stretch or add effects.
- Decorative: `pattern-dot-grid.svg` and `background-flow-lines.svg`, at low opacity only, behind non-working surfaces such as onboarding and empty states.
