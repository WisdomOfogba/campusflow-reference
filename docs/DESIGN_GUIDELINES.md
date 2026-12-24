# CampusFlow design guidelines

**Status: FINAL design system** (Prompt 02, executed in `campusflow-reference` on 2026-12-18).
Research and rationale: `docs/DESIGN_RESEARCH.md`. Tokens: `src/app/globals.css`.

> In the student starter (`campusflow-workshop`) this file stays **provisional**: finalising it is the students' Prompt 02 exercise. See `docs/SHARED_RESOURCES.md`.

## 1. Direction

**"Ink and highlighter."** A calm paper planner that tells a student what to do next. Ink-blue structure on soft paper surfaces, with real borders between layers. One highlighter accent marks *done* and *now*. Today is the hero; the weekly timetable is a first-class view.

## 2. Principles

1. **Today is the hero.** The next thing to do is the most prominent element on every screen.
2. **One accent, used for meaning.** Highlighter = completed or current. Never decoration, never text on light surfaces.
3. **Borders separate layers; shadows only for overlays** (side panel, dialogs, popovers, bottom bar).
4. **Structure from type and spacing.** Grouped lists with dividers, not floating card grids.
5. **Calm about deadlines.** Overdue = text + icon + soft danger tint, never a full red block.
6. **Motion explains change** (panel open, nav pill move, check). It's disabled with reduced motion.
7. **Accessible by default.** WCAG 2.2 AA, keyboard-complete, visible focus, 44 px touch targets.

## 3. Colour tokens

Utilities follow `--color-<name>` → `bg-<name>`, `text-<name>`, `border-<name>`.

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `background` | `#F6F7FB` | `#0E1526` | App canvas |
| `surface` | `#FFFFFF` | `#151E33` | Groups, panels, sidebar, bars |
| `surface-muted` | `#EEF1F7` | `#1C2740` | Hover, selected rows, active nav pill, inputs' resting fill |
| `surface-raised` | `#FFFFFF` | `#1E2A45` | Overlays (panel, dialog, popover) with `shadow-overlay` |
| `border` | `#D5DAE6` | `#2A3754` | Decorative dividers between layers and rows |
| `border-strong` | `#7A849A` | `#7D8BA8` | Boundaries that identify controls (inputs, checkboxes, outline buttons), ≥ 3:1 |
| `foreground` | `#172340` | `#EEF1F7` | Primary text |
| `muted-foreground` | `#5B6478` | `#A3ADC2` | Secondary text. **The only secondary text colour: there is no paler grey for text.** |
| `ink` / `ink-foreground` | `#172340` / `#FFFFFF` | same | Brand tile, logo |
| `primary` / `primary-hover` / `primary-foreground` | `#172340` / `#24345E` / `#FFFFFF` | `#C9D5FF` / `#DCE4FF` / `#172340` | Primary buttons, checked checkboxes, active indicators |
| `highlight` | `#F7C548` | `#F7C548` | Completion tick, progress fill, "now" line, deadline markers |
| `highlight-soft` | `#FDF3D3` | `#3A3215` | Completed-today summary background |
| `on-highlight` | `#172340` | `#172340` | Text or icons placed on `highlight` |
| `focus` | `#2F5BEA` | `#8AA6FF` | Focus ring (2 px outline, 2 px offset) |
| `danger` / `danger-soft` | `#B42318` / `#FDECEA` | `#FF8A80` / `#3B1A1D` | Overdue, destructive actions, form errors |
| `warning` / `warning-soft` | `#8A5A00` / `#FFF4DB` | `#FFB86B` / `#3A2A12` | Due soon, storage notice |
| `success` / `success-soft` | `#1F7A4D` / `#E6F4EC` | `#6FD3A0` / `#12322A` | Confirmations |
| `overlay` | ink at 45% | near-black at 60% | Modal backdrop |

**Highlighter rule.** `#F7C548` is 1.61:1 on white. It is **never** used for text or as the only indicator of state on light surfaces. Allowed uses:
- the check mark inside a filled primary checkbox
- progress fills paired with a text count
- the current-time line in the schedule
- deadline markers with a text label
- backgrounds behind `on-highlight` text

**Course palette** (categorical, set with `data-course="1…8"`): utilities `course-dot`, `course-border`, `course-tint`. Course colours appear only as dots, 3 px left borders and tints (12% light / 22% dark, mixed into `surface`). **Text on a course tint is always `foreground`.** All eight colours are ≥ 3:1 against `surface` as UI graphics, and they always appear next to the course code text, so colour is never the only signal.

| # | Light | Dark |
| --- | --- | --- |
| 1 | `#2F6FDB` | `#7FA8FF` |
| 2 | `#C2410C` | `#FF9C66` |
| 3 | `#0F8A6A` | `#4FD1AE` |
| 4 | `#8B3FD1` | `#C39BFF` |
| 5 | `#B4235A` | `#FF7FAE` |
| 6 | `#A16207` | `#E8B44A` |
| 7 | `#0E7490` | `#5BC8E0` |
| 8 | `#4D7C0F` | `#A6D45B` |

## 4. Contrast proof

Computed with the WCAG 2.x relative-luminance formula by a script (`contrast.mjs`, run from a scratch folder on 2026-12-18). Course tints were computed as an sRGB mix, matching `color-mix(in srgb, …)`. Thresholds: text 4.5:1; UI boundaries, focus and graphics 3:1.

| Theme | Kind | Foreground | Background | Ratio | Min | Result |
| --- | --- | --- | --- | --- | --- | --- |
| light | text | foreground | background | 14.52:1 | 4.5:1 | PASS |
| light | text | foreground | surface | 15.55:1 | 4.5:1 | PASS |
| light | text | foreground | surface-muted | 13.74:1 | 4.5:1 | PASS |
| light | text | foreground | surface-raised | 15.55:1 | 4.5:1 | PASS |
| light | text | muted-foreground | background | 5.54:1 | 4.5:1 | PASS |
| light | text | muted-foreground | surface | 5.93:1 | 4.5:1 | PASS |
| light | text | muted-foreground | surface-muted | 5.24:1 | 4.5:1 | PASS |
| light | text | primary-foreground | primary | 15.55:1 | 4.5:1 | PASS |
| light | text | primary-foreground | primary-hover | 12.15:1 | 4.5:1 | PASS |
| light | text | ink-foreground | ink | 15.55:1 | 4.5:1 | PASS |
| light | text | on-highlight | highlight | 9.65:1 | 4.5:1 | PASS |
| light | text | foreground | highlight-soft | 14.02:1 | 4.5:1 | PASS |
| light | text | danger | surface | 6.57:1 | 4.5:1 | PASS |
| light | text | danger | danger-soft | 5.75:1 | 4.5:1 | PASS |
| light | text | warning | surface | 5.93:1 | 4.5:1 | PASS |
| light | text | warning | warning-soft | 5.42:1 | 4.5:1 | PASS |
| light | text | success | surface | 5.32:1 | 4.5:1 | PASS |
| light | text | success | success-soft | 4.69:1 | 4.5:1 | PASS |
| light | ui | border-strong | surface | 3.75:1 | 3:1 | PASS |
| light | ui | border-strong | background | 3.51:1 | 3:1 | PASS |
| light | ui | focus | background | 5.15:1 | 3:1 | PASS |
| light | ui | focus | surface | 5.52:1 | 3:1 | PASS |
| light | ui | focus | surface-muted | 4.88:1 | 3:1 | PASS |
| light | ui | primary | surface | 15.55:1 | 3:1 | PASS |
| light | ui | primary | background | 14.52:1 | 3:1 | PASS |
| light | ui | highlight | ink | 9.65:1 | 3:1 | PASS |
| light | ui | c1 | surface | 4.75:1 | 3:1 | PASS |
| light | ui | c2 | surface | 5.18:1 | 3:1 | PASS |
| light | ui | c3 | surface | 4.32:1 | 3:1 | PASS |
| light | ui | c4 | surface | 5.63:1 | 3:1 | PASS |
| light | ui | c5 | surface | 6.31:1 | 3:1 | PASS |
| light | ui | c6 | surface | 4.92:1 | 3:1 | PASS |
| light | ui | c7 | surface | 5.36:1 | 3:1 | PASS |
| light | ui | c8 | surface | 4.99:1 | 3:1 | PASS |
| light | text | foreground | course-1 tint (#e6eefb) | 13.32:1 | 4.5:1 | PASS |
| light | text | foreground | course-2 tint (#f8e8e2) | 13.05:1 | 4.5:1 | PASS |
| light | text | foreground | course-3 tint (#e2f1ed) | 13.35:1 | 4.5:1 | PASS |
| light | text | foreground | course-4 tint (#f1e8f9) | 13.07:1 | 4.5:1 | PASS |
| light | text | foreground | course-5 tint (#f6e5eb) | 12.83:1 | 4.5:1 | PASS |
| light | text | foreground | course-6 tint (#f4ece1) | 13.27:1 | 4.5:1 | PASS |
| light | text | foreground | course-7 tint (#e2eef2) | 13.14:1 | 4.5:1 | PASS |
| light | text | foreground | course-8 tint (#eaefe2) | 13.28:1 | 4.5:1 | PASS |
| light | info | highlight (text, forbidden) | surface | 1.61:1 | 4.5:1 | **not allowed as text** |
| dark | text | foreground | background | 16.08:1 | 4.5:1 | PASS |
| dark | text | foreground | surface | 14.67:1 | 4.5:1 | PASS |
| dark | text | foreground | surface-muted | 13.13:1 | 4.5:1 | PASS |
| dark | text | foreground | surface-raised | 12.61:1 | 4.5:1 | PASS |
| dark | text | muted-foreground | background | 8.07:1 | 4.5:1 | PASS |
| dark | text | muted-foreground | surface | 7.36:1 | 4.5:1 | PASS |
| dark | text | muted-foreground | surface-muted | 6.59:1 | 4.5:1 | PASS |
| dark | text | primary-foreground | primary | 10.69:1 | 4.5:1 | PASS |
| dark | text | primary-foreground | primary-hover | 12.28:1 | 4.5:1 | PASS |
| dark | text | ink-foreground | ink | 15.55:1 | 4.5:1 | PASS |
| dark | text | on-highlight | highlight | 9.65:1 | 4.5:1 | PASS |
| dark | text | foreground | highlight-soft | 11.27:1 | 4.5:1 | PASS |
| dark | text | danger | surface | 7.27:1 | 4.5:1 | PASS |
| dark | text | danger | danger-soft | 6.81:1 | 4.5:1 | PASS |
| dark | text | warning | surface | 9.74:1 | 4.5:1 | PASS |
| dark | text | warning | warning-soft | 8.11:1 | 4.5:1 | PASS |
| dark | text | success | surface | 9.09:1 | 4.5:1 | PASS |
| dark | text | success | success-soft | 7.59:1 | 4.5:1 | PASS |
| dark | ui | border-strong | surface | 4.84:1 | 3:1 | PASS |
| dark | ui | border-strong | background | 5.31:1 | 3:1 | PASS |
| dark | ui | focus | background | 7.78:1 | 3:1 | PASS |
| dark | ui | focus | surface | 7.10:1 | 3:1 | PASS |
| dark | ui | focus | surface-muted | 6.35:1 | 3:1 | PASS |
| dark | ui | primary | surface | 11.42:1 | 3:1 | PASS |
| dark | ui | primary | background | 12.52:1 | 3:1 | PASS |
| dark | ui | highlight | ink | 9.65:1 | 3:1 | PASS |
| dark | ui | c1 | surface | 7.07:1 | 3:1 | PASS |
| dark | ui | c2 | surface | 8.06:1 | 3:1 | PASS |
| dark | ui | c3 | surface | 8.74:1 | 3:1 | PASS |
| dark | ui | c4 | surface | 7.47:1 | 3:1 | PASS |
| dark | ui | c5 | surface | 7.03:1 | 3:1 | PASS |
| dark | ui | c6 | surface | 8.74:1 | 3:1 | PASS |
| dark | ui | c7 | surface | 8.52:1 | 3:1 | PASS |
| dark | ui | c8 | surface | 9.63:1 | 3:1 | PASS |
| dark | text | foreground | course-1 tint (#2c3c60) | 9.66:1 | 4.5:1 | PASS |
| dark | text | foreground | course-2 tint (#483a3e) | 9.52:1 | 4.5:1 | PASS |
| dark | text | foreground | course-3 tint (#22454e) | 9.15:1 | 4.5:1 | PASS |
| dark | text | foreground | course-4 tint (#3b3a60) | 9.47:1 | 4.5:1 | PASS |
| dark | text | foreground | course-5 tint (#48334e) | 9.98:1 | 4.5:1 | PASS |
| dark | text | foreground | course-6 tint (#433f38) | 9.25:1 | 4.5:1 | PASS |
| dark | text | foreground | course-7 tint (#244359) | 9.18:1 | 4.5:1 | PASS |
| dark | text | foreground | course-8 tint (#35463c) | 8.87:1 | 4.5:1 | PASS |
| dark | info | highlight (text, forbidden) | surface | 10.30:1 | 4.5:1 | n/a |

**Result: 84 of 84 checked pairs pass in both themes** (2 informational rows document why the highlighter is banned as text on light surfaces).

## 5. Typography

| Role | Family | Size / line height | Weight | Notes |
| --- | --- | --- | --- | --- |
| Date header (Today) | Bricolage Grotesque (`font-display`) | `text-3xl` (30/36) mobile, `text-4xl` (36/40) ≥ 1024 | 600 | The only large display moment |
| Page title | Bricolage Grotesque | `text-2xl` (24/32) | 600 | One `h1` per page |
| Section heading | Figtree (`font-sans`) | `text-base` (16/24) | 600 | Sentence case, with a count in `muted-foreground` |
| Panel / dialog title | Figtree | `text-xl` (20/28) | 600 | |
| Body, task title | Figtree | `text-base` (16/24) | 500 (title) / 400 | |
| Meta, labels | Figtree | `text-sm` (14/20) | 400–500 | `muted-foreground` |
| Captions, nav labels (mobile) | Figtree | `text-xs` (12/16) | 500 | Minimum size; never paler than `muted-foreground` |

Use `tabular-nums` for times, dates and counts. No all-caps labels, no letter-spaced eyebrows. Keep body text to ≤ 75 characters per line.

## 6. Spacing and layout

- 4 px base unit (Tailwind spacing scale). Row padding `py-3 px-4`; group gap `gap-6` (24 px); page gutter `px-4` (mobile) / `px-8` (desktop).
- Named measurements:

  | Measurement | Value |
  | --- | --- |
  | Sidebar | 240 px expanded / 64 px rail |
  | Main list column | max 720 px |
  | Right rail | 320 px (≥ 1280 px) |
  | Detail panel | 420 px (≥ 1024 px) |
  | Bottom bar | 64 px + safe area |
  | Floating "Add task" button | 56 px |
  | Task row min height | 56 px |
  | Touch targets | ≥ 44 px |

## 7. Radii and elevation

| Token | Value | Use |
| --- | --- | --- |
| `rounded-sm` | 6 px | Chips, badges |
| `rounded-md` | 8 px | Buttons, inputs, nav pills (desktop) |
| `rounded-lg` | 12 px | Task groups, schedule blocks |
| `rounded-xl` | 16 px | Panels, dialogs, sheets |
| `rounded-full` | — | Checkbox, Add button, mobile nav pill, course dot |
| `shadow-overlay` | — | Side panel, dialogs, popovers, menus |
| `shadow-raised` | — | Floating Add button and bottom bar only |

## 8. Component and interaction states

| Component | Default | Hover | Focus-visible | Active / selected | Disabled | Special |
| --- | --- | --- | --- | --- | --- | --- |
| Primary button | `bg-primary text-primary-foreground` | `bg-primary-hover` | 2 px `focus` ring | translate-y 1 px | 50% opacity, no pointer | Loading: spinner + label kept |
| Secondary button | `border-border-strong bg-surface` | `bg-surface-muted` | ring | `bg-surface-muted` | 50% | |
| Destructive | `text-danger border-danger/40` | `bg-danger-soft` | ring | — | 50% | Always behind a confirmation |
| Nav item | `text-muted-foreground`, outline icon | `bg-surface-muted text-foreground` | ring | `bg-surface-muted text-foreground font-semibold`, solid icon, `aria-current="page"` | — | Count badge `bg-danger-soft text-danger` |
| Task row | `bg-surface` | `bg-surface-muted` | ring on the row button | selected: `bg-surface-muted` + 2 px `primary` left bar | — | Completed: strikethrough + `muted-foreground`. Overdue: due label `text-danger` + icon + "Overdue" |
| Checkbox | 20 px circle `border-border-strong` | `border-foreground` | ring | checked: `bg-primary` with `highlight` tick | — | 44 px hit area |
| Input / select | `bg-surface border-border-strong` | — | ring + `border-focus` | — | `bg-surface-muted` | Error: `border-danger`, message `text-danger`, `aria-invalid` |
| Chip / filter | `border-border bg-surface` | `bg-surface-muted` | ring | `bg-primary text-primary-foreground` | — | |

**Motion:**
- 150 ms for colour and opacity; 200 ms for panel and sheet entrances (fade + 16 px slide); 180 ms for the nav pill (layout animation).
- Easing `--ease-out-quint`.
- **Completing a task** (row checkbox or "Mark complete" in the detail panel):
  1. The checkbox presses and pops (360 ms) and the highlighter tick draws left to right (260 ms).
  2. After about 200 ms the row settles into a darker, completed state (`surface-muted`), its meta fades, and a strike line draws across the title (360 ms).
  3. The task **stays in place on that page**, so the change is visible and reversible, while the store has already saved it and listed it under "Completed today" (also when the user leaves immediately).
  4. Group counts and the status sentence count open tasks only.
  5. On the next visit to the page (navigation or reload), it appears only under Completed.
  6. A polite live region says "Task completed. It’s now in Completed today."
- No entrance animations on page load.
- With `prefers-reduced-motion`, all motion is instant.

## 9. Responsive rules

| Width | Navigation | Task detail | Schedule | Dashboard |
| --- | --- | --- | --- | --- |
| < 768 | Bottom bar (4 labelled items) + floating Add button | Full-height sheet (modal) | Day strip + agenda | Single column |
| 768–1023 | 64 px rail | Modal dialog (max 560 px) | Week grid Mon–Fri | Single column |
| 1024–1279 | Sidebar 240 px, collapsible to rail | Non-modal side panel 420 px | Week grid | Main column; next class inline |
| ≥ 1280 (1440) | Sidebar | Side panel | Week grid | Main column + 320 px right rail |

Verify at 375, 768, 1280 and 1440 px in light and dark themes.

## 10. Icons, copy and assets

- Heroicons only: 24 outline (nav), 24 solid (active nav), 20 solid (buttons, inputs), 16 solid (meta). See `.claude/skills/campusflow-design/references/icons.md`.
- Copy: sentence case, plain verbs, the same name for the same action ("Add task" → toast "Task added"). Errors say what happened and how to fix it.
- Logo: `public/assets/logos/`. Empty-state illustration: `public/assets/images/illustration-empty-tasks.svg`. Inspiration screenshots never appear in the UI.
