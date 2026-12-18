# CampusFlow design research (Prompt 01 output)

Repository: `campusflow-reference` (instructor reference outcome for Prompt 01).
Date: 2026-12-18. Prompt: `campusflow-workshop/prompts/01-design-research.md`.
Inputs: six reference screenshots/recordings supplied by the instructor (private copies outside the repository; see `public/inspirations/references.md`), the existing reference list, `docs/PROJECT_BRIEF.md`, `docs/DESIGN_GUIDELINES.md` and `AI_CONTEXT.md`.

## How to read this document

- **Observed** means a first-hand observation from the supplied screenshot or video. Colour and contrast figures were measured from the image files with a script: dominant-colour quantisation, plus the darkest pixel of a text run against its local background.
- **Assumed** means an inference or project assumption, not something visible in the reference.
- The supplied images are Dribbble preview sizes (656–800 px wide) and may have been downscaled before upload. Absolute pixel sizes are therefore unreliable, so this document reports **proportions** and **relative** sizes. Contrast measured on downscaled, compressed images can read slightly low for very thin text.
- References listed in `references.md` without a supplied file were **not** re-analysed here. Their caption-only notes stand.

## 1. Executive summary

CampusFlow should look like **a well-kept paper planner that tells you what to do next**, not like a project-management SaaS. The references agree on a structure worth keeping:

- persistent navigation on the left
- a single primary column ordered by urgency
- task rows that carry their own progress
- details that open *beside* the list instead of replacing it

They also share habits that would make CampusFlow generic and, in places, inaccessible:

- stat-tile rows decorated with 3D emoji-style icons
- avatar stacks
- near-white surface layers separated only by shadow (1.0–1.2:1)
- pastel chips with coloured text at about 2:1 contrast
- uppercase micro-labels
- interfaces that hide navigation labels behind icons

**Direction:** ink-blue structure on soft paper surfaces, with real borders between layers. The day is organised as **Today → This week → Later**. The weekly timetable is a first-class view (the clearest student-specific idea in the set). The highlighter accent is reserved for "done" and "now". Figtree carries the interface; Bricolage Grotesque appears only in the date/greeting header and large numerals. Heroicons are used throughout, at fixed sizes.

## 2. Individual analysis of each supplied reference

### 2.1 `dashboards/dashboard-layout-01.png`: Taskly (Paperpillar), 656×492 PNG

**Layout and hierarchy (observed).** App frame with a left sidebar (about 20% of the frame width) and a main column. Order from top: greeting ("Good morning, Johar!") with a one-line subtitle; a row of four stat tiles (12 Completed / 5 Pending / 2 Overdue / 3 Active); then three collapsible groups (*Today's projects*, *Upcoming projects*, *Completed projects*), each with a count badge, a date subtitle and a chevron. The "Today" group is lifted on a white panel with a stronger shadow. The other groups sit on the grey canvas, so urgency is encoded by elevation.

**Spacing and alignment (observed).** Generous, consistent gutters. Rows have equal height. Metadata (due date, time) is right-aligned in a column, so dates scan vertically. Title and progress text stack left; the checkbox sits at the far left.

**Typography (observed).** Very bold black display weight for the greeting (19.4:1). Group titles are bold and large. Secondary text is mid-grey: the subtitle measured 5.0:1 and the row meta "6 of 10 tasks completed" 5.7:1. The uppercase sidebar labels ("MAIN MENU", "STARTED") measured only **3.6:1**.

**Colour and contrast (observed).** Almost entirely achromatic: canvas `#EAEAEA`, panels `#F6F6F6`, cards `#FFFFFF`. These three layers are **1.0–1.2:1 apart**, so separation relies on soft shadows. Colour comes only from 3D emoji-style illustrations (icons, project avatars) and the yellow logo check.

**Borders, shadows, radii (observed).** Large radii on the frame and panels; smaller radii on rows. Hairline borders on rows. Shadow carries the hierarchy.

**Navigation (observed).** Sidebar with a "Main menu" (Home, My Tasks, Projects, Calendar), a "Started" list of in-progress items, an "Other" group (Help Center, Settings) and Logout pinned to the bottom. A collapse icon sits next to the logo.

**Useful for CampusFlow.**
- Urgency-ordered groups: Today → Upcoming → Completed.
- Progress expressed as text on the row ("6 of 10 tasks completed").
- A right-aligned date/time column.
- Collapsible groups, with Completed collapsible.
- The greeting/date header as a calm entry point.

**Reject and why.**
- Stat-tile row: decorative counts that duplicate the list below. This is the most common "generic dashboard" signature (see `frontend-design`).
- 3D emoji icons: they conflict with the Heroicons-only rule.
- Avatar stacks: CampusFlow is single-user.
- Shadow-only layer separation: it fails WCAG 1.4.11 non-text contrast in spirit, and in dark mode it disappears.
- Uppercase sidebar labels at 3.6:1.
- Logout: there is no authentication.

### 2.2 `dashboards/dashboard-schedule-01.png`: "SCHEDU" student dashboard (designer unconfirmed), 752×564 PNG

**Layout and hierarchy (observed).** A top horizontal nav bar with six icon+label items (Home, Homework, Attendance, Messages, Grades, Contacts), a date and a live clock on the right. A left column holds a student profile (avatar, name, rating) and a **Subjects** list grouped by area (Science, Humanities, Languages, Art), each subject shown as a pastel chip. The main area is a **weekly timetable** (Mon–Sun rows × 8:00–14:00 columns) with "Previous week / Next week" controls. Below it sit two cards: *Recent actions* (feed) and *Lessons schedule* (month calendar with a hover popover showing duration, subject and teacher).

**Spacing and alignment (observed).** A dense but orderly grid. Timetable blocks snap to hour columns. Weekend rows (Sat, Sun) are present but empty and visually de-emphasised.

**Typography (observed).** Small, light text throughout; the uppercase label "SUBJECTS" again. Secondary text is very pale: the weekend labels measured **1.7:1**, time-axis labels **2.3:1**, feed body text **2.5:1**, and orange chip text on its tint (`#FD9042` on `#FFF4E5`) **2.1:1**. All are below the 4.5:1 AA minimum.

**Colour (observed).** A cool blue-white base (`#F0F4FE`/`#EBF0F8`/`#FFFFFF`). Subjects use a pastel colour code (orange, purple, teal, blue) that is consistent between the chips and the timetable blocks.

**Surfaces (observed).** White cards with soft shadows on a pale blue canvas. Timetable blocks are tinted rectangles with a slightly darker border. The month calendar uses coloured outlines for event days.

**Navigation and interaction (observed).** Top navigation instead of a sidebar. The month calendar has a dark tooltip/popover on hover with lesson details.

**Responsive (assumed).** Not visible. A Mon–Sun × hourly grid would not fit a 375 px screen without horizontal scrolling.

**Useful for CampusFlow.** This is the strongest student-specific reference:
- A **week-at-a-glance timetable** with blocks coloured by course.
- Course colours reused consistently between legend chips and timetable blocks.
- Week stepping (previous/next).
- Course grouping as a navigational concept.

**Reject and why.**
- All low-contrast text (1.7–2.5:1).
- Coloured text on same-hue tints.
- Profile rating and avatar: no accounts.
- Messages, Attendance, Grades and Contacts: out of scope in the brief.
- Hover-only popover details: not reachable by touch or keyboard.
- Showing empty weekend rows by default: wasted space.
- The live clock: decoration.

### 2.3 `components/task-detail-reference-01.png`: Task detail side peek over kanban (Ali Husni for Enver Studio, matched by content), 720×540 PNG

**Layout and hierarchy (observed).** A three-zone desktop layout: left sidebar; a kanban board (To-do / On Progress columns with counts and "+" buttons, view tabs Kanban/Table/List/Timeline); and a **side-peek detail panel** taking roughly 40% of the app width. The panel header has expand and close controls, breadcrumbs ("Craftboard Project / On Progress"), the task title in large type, then a **label/value property list** (Status, Due date, Assignee, Tags), a Description box, Attachments, and tabs (*Subtasks* / Comments / Activities). The subtask list has a progress indicator ("2/4"), strikethrough for done items, inline notes ("Blocker: …") and drag handles.

**Spacing and alignment (observed).** Property labels sit in a fixed-width left column with values aligned in a second column, which is very scannable. There is generous vertical rhythm between sections.

**Typography (observed).** A bold large title. Property labels are grey; the "Status" label measured **2.9:1**, below AA for its small size. Values are in the foreground colour. Completed subtasks use strikethrough plus reduced emphasis.

**Colour and surfaces (observed).** A neutral grey canvas (`#D6D9E0` outer, `#EEEEF1` board) with white cards and panel. Tags use pastel chips (Dashboard = blue, Medium = amber, High = red, Mobile app = orange). The accent is purple for checkboxes and the progress ring.

**Navigation and interaction (observed).** The board stays visible while the detail panel is open, so context is preserved. The panel has an "expand to full page" control.

**Useful for CampusFlow.**
- The **side-peek pattern** itself.
- The label/value property grid.
- Subtasks with a textual "2/4" progress.
- Strikethrough plus muted styling for completed subtasks.
- Description as a plain text block.
- Breadcrumb-style context (course → task).

**Reject and why.**
- Kanban as the primary task view: students need a deadline-ordered list, not a workflow board (assumption, consistent with the brief's "today first").
- Comments/Activity tabs and assignees: single-user product.
- Attachments: no backend to store files.
- Drag handles on subtasks: an MVP complexity cost.
- Low-contrast property labels.
- Purple accent: conflicts with our highlighter accent.

### 2.4 `components/navigation-sidebar-04.png`: Dark sidebar, expanded and collapsed (designer unconfirmed), 656×492 PNG

**Layout (observed).** Three states side by side:
1. **Expanded sidebar:** logo, collapse chevron, items with icons (Dashboard active, Audience, Posts with a count badge, Schedules with "+" and a count, Income expanded into an indented submenu with Refunds active, Promote), an "Upload new image" dropzone, and a Light/Dark segmented toggle at the bottom.
2. **Collapsed icon rail:** a tooltip ("Income") and a **flyout submenu** on hover, a floating "+" action and a theme toggle.
3. **Profile dropdown** from the top bar.

**Typography (observed).** Medium-weight item labels. Submenu items measured **4.9:1** and dropdown items 4.8:1 on the dark surface, borderline but passing AA for normal text. The active item is near-white on a raised dark pill (13.5:1).

**Colour and surfaces (observed).** Near-black panels (`#1A1D1F`/`#1E2224`) on a slate background. The active state is a slightly lighter pill. A single saturated blue is used for the primary "+" action.

**Interaction (observed).** The collapse/expand toggle is explicit (a chevron button), not hover-to-expand. Tooltips appear in the collapsed rail. Submenus show as a tree with an indentation guide line.

**Useful for CampusFlow.**
- An **explicit collapse toggle** for the desktop sidebar.
- An icon rail with tooltips when collapsed.
- Count badges on nav items (for example, overdue count on Tasks).
- A primary "+" action anchored in the navigation.
- An active state shown as a filled pill, not just colour.

**Reject and why.**
- Nested submenus and flyouts: CampusFlow has four top-level destinations, and a tree adds complexity with no benefit.
- An upload dropzone in nav: no backend.
- A profile dropdown: no accounts.
- A manual theme toggle as permanent chrome: we follow the system scheme; see open question Q4.

### 2.5 `components/kanban-board-reference-01.jpg`: "Projectli" board (designer unconfirmed), 752×564 JPG

**Layout (observed).** A dark left sidebar (workspace switcher, "My Tasks" with a count badge, Activities, a "Menu" group: Overview, Projects, Messages, Team Members, Calendar; Settings and Support at the bottom) next to a light content area. The header has a project switcher, a status pill ("According to plan" with a green check) and search. A tab row reads Overview / List / **Boards** / Timeline / Calendar / Channels / Files. Columns (Untitled 3, To Do 12, In Progress 9) hold cards with colour tags, title, avatar stack, date, attachment and comment counts. Some cards have image previews.

**Typography and contrast (observed).** Dark sidebar labels are light grey on near-black (12.3:1). Card titles are dark and medium weight; status text is mid-grey (about 7.6:1).

**Surfaces (observed).** A strong two-tone split: a black sidebar against white content. Cards have hairline borders and almost no shadow. Medium radii.

**Useful for CampusFlow.**
- **Visible borders instead of shadows** to separate cards, which survives in dark mode.
- A tab row to switch *views of the same data*: we adopt it for Tasks (List / by Course), not for a board.
- Count badges in nav.
- Calendar as a peer of Tasks in navigation.

**Reject and why.**
- Workspace and project switchers, Team Members, Channels, Files: multi-user.
- Image-preview cards: no attachments.
- Multiple colourful tags per card: noise; one course colour is enough.
- A black sidebar beside a white canvas: high-contrast chrome competes with content. Our ink colour is used for the brand, primary actions and text, not as a full-height slab. See Q5.

### 2.6 `mobile/mobile-navigation-03.mp4`: Floating mobile bottom bar animation (designer unconfirmed), 800×600 MP4, 21 s

**Observed (from frames sampled every 1.5 s).** A white, rounded, floating bottom bar on a light-blue background with four outline icons (Home, Search, Likes, Profile). Tapping an item expands it into a **tinted pill that reveals its label** ("Home", "Search", "Likes", "Profile"); the previously active pill collapses back to an icon. A small white dot shows the tap point. The pill tint is a pale version of the background blue. Labels are bold and dark on the pale tint.

**Useful for CampusFlow.**
- A clear, filled-pill **active state** combined with an icon and a text label.
- One short, meaningful motion: the pill moves to the selected item. That is exactly the "motion that explains a change" rule.
- Four destinations is the right count for our app.

**Reject and why.**
- **Hiding labels on inactive items**: icon-only items are harder to learn, and our concepts (Schedule vs Tasks vs Courses) aren't universally iconic. All labels stay visible.
- A floating bar with a margin: wastes vertical space on small phones and sits awkwardly with the home indicator. We dock the bar to the bottom edge with safe-area padding.
- "Search / Likes / Profile" destinations: not our information architecture.

## 3. Dashboard information architecture (decision)

Order of content on the Today dashboard, on every breakpoint:

1. **Header**: date (Bricolage, display size) and a short greeting line. One sentence of status, for example "4 tasks today · 1 overdue · next class 14:00" (no tiles).
2. **Overdue** (only if non-empty): calm warning styling, with text and icon, not a red block.
3. **Due today**: task rows sorted by due time.
4. **Next class**: the next one or two timetable entries (from the schedule), with a link to the full week.
5. **This week**: upcoming tasks for the next 7 days, grouped by day ("Thu 19 Dec").
6. **Completed today**: collapsed by default, showing a count and the highlighter mark.

Evidence: today-first grouping and collapsible completed (Taskly, §2.1); next class from the timetable (SCHEDU, §2.2); brief requirement 1 (`PROJECT_BRIEF.md`).

**Desktop (≥ 1024 px):** sidebar (expanded 240 px or rail 64 px) + main column (max about 720 px reading width for task lists) + a **right rail (≥ 1280 px, about 320 px)** holding *Next class* and a compact *This week* mini-schedule. Between 1024 and 1279 px the right-rail content moves inline below *Due today*.

**Mobile (< 768 px):** a single column in the order above. The header shrinks (date on one line, status sentence below). *Next class* becomes a single compact card. Bottom navigation plus an Add button.

**Tablet (768–1023 px):** collapsed icon rail + single main column.

## 4. Task row anatomy (decision)

Tasks are displayed as **rows in a list**, not as individual floating cards. Each group (Overdue, Today, a day of the week) is one surface with hairline dividers between rows. Evidence: Taskly row structure (§2.1); kanban rejection (§2.3, §2.5).

```
┌──────────────────────────────────────────────────────────────────────┐
│ ○  Lab report draft                                  Today · 23:59  ⋯│
│    ● CHM 201   ·   2 of 5 subtasks   ·   ⚑ High                      │
└──────────────────────────────────────────────────────────────────────┘
```

| Part | Rule |
| --- | --- |
| Completion control | Circular checkbox, 20 px visual, 44×44 px hit area. When checked: fills with ink and a highlighter tick, title gets a strikethrough and the muted foreground (from §2.3) |
| Title | Figtree 16 px, medium. One line on desktop, up to two lines on mobile, then truncated with the full title in the detail panel |
| Meta line | 14 px muted (≥ 4.5:1): course (colour dot + course code), subtask progress as text "2 of 5" (Taskly/Enver), priority only when High (`FlagIcon` 16 solid + word) |
| Due | Right-aligned column, `tabular-nums`, relative when ≤ 7 days ("Today · 23:59", "Thu · 14:00"), absolute otherwise. Overdue gets text "Overdue" + `ExclamationCircleIcon`, not colour alone |
| Actions | `⋯` overflow (Edit, Move date, Delete), visible on hover/focus on desktop and always on touch |
| Selection | Clicking the row (not the checkbox) opens the detail. The selected row gets a 2 px ink left indicator and `surface-muted` |
| Density | About 64 px row height at 375 px (two-line meta) and about 56 px on desktop |

Course colour appears only as a **dot or left border**, never as text colour on a same-hue tint (the SCHEDU contrast failure, §2.2).

## 5. Task detail interaction and layout (decision)

| Breakpoint | Pattern | Evidence |
| --- | --- | --- |
| ≥ 1024 px | **Non-modal side peek**, about 420 px, sliding in from the right. The list stays visible and keyboard-reachable; the selected row stays highlighted. Escape or the close button closes it and focus returns to the row. An expand control is *not* included in the MVP. | Enver Studio side peek, §2.3 |
| 768–1023 px | Modal dialog (`animated-modal` primitive), max width 560 px | Existing primitive (`UI_RESOURCES.md`) |
| < 768 px | Full-height sheet (modal dialog styled full-screen) with a sticky header (close, title, "Mark complete") | Assumed: standard mobile pattern; no mobile detail reference was supplied |

Panel content, top to bottom:
1. Course breadcrumb ("CHM 201 · Organic chemistry")
2. Editable title (Figtree 20/24 px semibold, not display font)
3. **Property grid** with labels in a fixed column: Status, Due, Course, Priority. Labels use the muted token at ≥ 4.5:1, fixing the 2.9:1 issue in §2.3.
4. Notes (plain multiline text)
5. Subtasks with "2 of 4" progress, checkbox, strikethrough when done, and an "Add subtask" input
6. Footer actions: Delete (secondary, confirm) and Mark complete (primary)

There are no comments, activity, attachments or assignees.

Motion: the panel slides 16–24 px plus a fade over about 200 ms; with reduced motion it appears instantly.

## 6. Calendar and weekly schedule (decision)

**Desktop and tablet: week time-grid.** Columns are **Mon–Fri** by default (a "Show weekend" toggle reveals Sat/Sun); rows are hours, defaulting to 08:00–18:00 and scrolling for earlier or later. Evidence: SCHEDU timetable (§2.2). We transpose it so days are columns, which matches common calendar conventions (assumed) and keeps hours vertically scannable.

- **Class blocks:** the course colour as a 3 px left border plus a very light tint. Text in the foreground colour (≥ 4.5:1) shows course code, room and time. Never coloured text on a tint.
- **Task deadlines:** a thin highlighter marker at the due time with the task title, distinct from class blocks. Clicking it opens the task detail.
- **Current time:** a 1 px ink line in today's column. No live clock.
- **Navigation:** "Previous week / This week / Next week" buttons plus the week label ("16–20 Dec").
- **Details:** clicking or tapping a block opens a small popover, keyboard-accessible, instead of SCHEDU's hover-only tooltip.

**Mobile: day agenda.** A horizontal 7-day strip (with today highlighted and deadline dots under days) above a vertical agenda list for the selected day: classes and deadlines interleaved by time. A time grid is not used below 768 px, because it would force horizontal scrolling (assumed from §2.2's density).

## 7. Desktop navigation (decision)

- **Left sidebar**, 240 px expanded, with an **explicit collapse toggle** to a 64 px icon rail (tooltips on hover *and* focus). The state persists in `localStorage`. Evidence: §2.4. This replaces Aceternity Sidebar's hover-to-expand, as already noted in `UI_RESOURCES.md`.
- Items (Heroicons 24 outline; solid when active): **Today** (`HomeIcon`), **Tasks** (`CheckCircleIcon`, with an overdue count badge), **Schedule** (`CalendarDaysIcon`), **Courses** (`AcademicCapIcon`). **Settings** (`Cog6ToothIcon`) is pinned to the bottom.
- The active item is shown as a filled pill (`surface-muted` + ink text + solid icon), never by colour alone (§2.4, §2.6).
- A primary **"Add task"** button sits at the top of the sidebar (an icon-only "+" with an `aria-label` in the rail). Evidence: §2.4 "+" action; Todoist caption.
- No section eyebrow labels in caps (§2.1 and §2.2 rejection). If grouping is ever needed, use a sentence-case muted label at ≥ 4.5:1.
- The sidebar is a soft paper surface (`surface`) with a 1 px `border` on its right edge, not a dark slab (§2.5 rejection).

## 8. Mobile navigation (decision)

- A **docked bottom bar** (full width, safe-area padding, 1 px top border) with the same four destinations as desktop: Today, Tasks, Schedule, Courses. Evidence: §2.6, Todoist caption.
- **Labels are always visible** under the icons (12 px medium). The active item gets a tinted pill behind icon and label, plus the solid icon variant. When the selection changes, the pill moves to the new item over about 180 ms (layout animation), or switches instantly with reduced motion. Evidence: §2.6, adapted.
- **Add task** is a 56 px circular ink button with a white `PlusIcon`, floating bottom-right above the bar (16 px inset), labelled "Add task". It's hidden on screens that have their own primary action (the open detail sheet).
- Settings lives in a top-right icon button on the Today header, not in the bottom bar (four items maximum).
- Touch targets are ≥ 44×44 px; the bar height is about 64 px plus the safe area.

## 9. Typography, colour, spacing and surface observations

| Theme | Observed across references | CampusFlow decision |
| --- | --- | --- |
| Display type | Heavy, black greeting headlines (Taskly); otherwise small UI type | Bricolage Grotesque only for the date/greeting header and large numerals; semibold, not black weight |
| Text hierarchy | Bold title + grey meta works well (Taskly meta 5.7:1). Pale meta fails badly (SCHEDU 1.7–2.5:1, Enver labels 2.9:1) | Two text tokens only: `foreground` and `muted-foreground` (5.5:1 light, 8.1:1 dark); no third, paler grey for text |
| Uppercase labels | "MAIN MENU", "SUBJECTS" (3.6:1 and lower) | Rejected; sentence case only |
| Surfaces | Three near-white layers 1.0–1.2:1 apart separated by shadow (Taskly); hairline-bordered cards survive best (Projectli) | `background` → `surface` with a **1 px `border`** at every layer boundary; shadows only for overlays (detail panel, dialogs, popovers) |
| Accent | One accent per design (purple, blue, yellow logo) | Highlighter yellow only for done/now marks; ink for primary actions; no second accent hue |
| Categorical colour | Pastel subject colours reused across chips and timetable (SCHEDU) | A course palette of 6–8 hues, used as dots/borders/tints only (defined in Prompt 02) |
| Radii | Large on frames, medium on cards, pills on nav states | Controls 8 px, rows/groups 12 px, panels/dialogs 16 px, nav pills full |
| Density | Taskly airy; SCHEDU dense | Airy lists (Taskly) with a dense timetable (SCHEDU), because they serve different jobs |
| Icons | 3D emoji (Taskly), mixed outline sets elsewhere | Heroicons only: 24 outline nav, 20 solid in buttons, 16 solid in meta |

## 10. Patterns to adopt

1. Urgency-ordered dashboard groups with Completed collapsed (§2.1).
2. Progress as text on the row ("2 of 5") (§2.1, §2.3).
3. Right-aligned, tabular due-date column (§2.1).
4. Non-modal side-peek task detail on desktop, with a label/value property grid (§2.3).
5. Strikethrough plus muted styling for completed items (§2.3).
6. Week timetable with consistent course colour coding and week stepping (§2.2).
7. Explicit sidebar collapse to an icon rail with tooltips (§2.4).
8. Count badges on navigation items (§2.4, §2.5).
9. Filled-pill active state with icon and label (§2.4, §2.6).
10. Hairline borders for layer separation (§2.5).
11. One meaningful navigation motion: the active pill moves (§2.6).

## 11. Patterns to reject

| Pattern | Seen in | Reason |
| --- | --- | --- |
| Stat-tile row with decorative icons | §2.1 | Duplicates the list and is the generic AI/SaaS dashboard signature; replaced by a one-line status sentence |
| 3D or emoji illustrations as icons | §2.1 | Heroicons-only rule; visual noise |
| Avatar stacks, assignees, comments, activity, team, channels | §2.1, §2.3, §2.5 | Single-user scope (`PROJECT_BRIEF.md`) |
| Kanban as the primary task view | §2.3, §2.5 | Students work to deadlines, not workflow stages (assumed; see Q2) |
| Shadow-only surface separation | §2.1 | Layers at 1.0–1.2:1; fails in dark mode |
| Pale secondary text and coloured text on tints | §2.2, §2.3 | Measured 1.7–2.9:1; WCAG 2.2 AA requires 4.5:1 |
| Uppercase micro-labels | §2.1, §2.2 | Low contrast and a template tell |
| Hover-only details/tooltips | §2.2 | Inaccessible to touch and keyboard |
| Icon-only inactive tabs | §2.6 | Learnability |
| Floating inset bottom bar | §2.6 | Space and safe-area issues |
| Nested nav submenus / flyouts | §2.4 | Unnecessary for four destinations |
| Profile, logout, upload, workspace switchers | §2.1, §2.4, §2.5 | No auth, no backend |
| Black full-height sidebar beside a white canvas | §2.5 | Chrome overpowers content; conflicts with the "paper" direction |
| Empty weekend rows by default, live clock | §2.2 | Wasted space; decoration |

## 12. Final recommended interface structure

```
Desktop ≥1280                                   Mobile <768
┌────────┬──────────────────────────┬────────┐  ┌─────────────────────┐
│ ▣ CF   │ Wednesday 18 December     │ Next   │  │ Wed 18 Dec      ⚙   │
│ + Add  │ 4 today · 1 overdue ·     │ class  │  │ 4 today · 1 overdue │
│        │ next class 14:00          │ 14:00  │  ├─────────────────────┤
│ ⌂ Today│ ┌ Overdue ──────────────┐ │ CHM201 │  │ Overdue (1)         │
│ ✓ Tasks│ │ ○ Essay outline  Mon ⋯│ │ Lab B  │  │ ○ Essay outline     │
│ ▦ Sched│ └───────────────────────┘ │        │  │ Due today (3)       │
│ ◇ Cours│ ┌ Due today ────────────┐ │ This   │  │ ○ Lab report  23:59 │
│        │ │ ○ Lab report   23:59 ⋯│ │ week   │  │ ○ Read ch. 4  17:00 │
│        │ │ ○ Read ch. 4   17:00 ⋯│ │ mini   │  │ Next class 14:00    │
│        │ └───────────────────────┘ │ sched. │  │ This week …     (+) │
│ ⚙ Sett.│ This week …   Completed ▸ │        │  ├──┬──────┬──────┬───┤
└────────┴──────────────────────────┴────────┘  │Today Tasks Sched Courses│
 (icons shown as text here; Heroicons in UI)     └─────────────────────┘
```

Routes (input to Prompt 03): `/` Today · `/tasks` (List / By course tabs; detail via side peek, with the URL reflecting `?task=id`) · `/schedule` (week grid / day agenda) · `/courses` · `/settings`.

How it avoids looking like a generic AI-generated SaaS dashboard:
- no stat tiles, gradients, avatar stacks or 3D icons
- the date and status *sentence* is the hero, so structure comes from type, not boxes
- one accent with a meaning (highlighter = done/now)
- borders and paper surfaces instead of floating shadow cards
- a student-specific timetable as a first-class view
- copy that speaks in course codes and deadlines, not "projects"

## 13. Evidence map

| Decision | Reference evidence | Project requirement |
| --- | --- | --- |
| Today-first IA, collapsible Completed | §2.1 Taskly groups | Brief req. 1; Guidelines §3.1 "Today is the hero" |
| One-line status instead of stat tiles | §2.1 rejection | `frontend-design` calibration; Guidelines §2 |
| List rows, not kanban | §2.3, §2.5 rejection | Brief req. 2–3 (tasks with due dates, sort by due) |
| Text progress on rows | §2.1, §2.3 | Guidelines §2 "progress as text" |
| Side-peek detail ≥1024, sheet on mobile | §2.3 | Brief req. 4 |
| Week grid (desktop) / day agenda (mobile) | §2.2 | Brief req. 5; responsive 375–1440 |
| Course colour as dot/border only | §2.2 contrast failure (2.1:1) | WCAG 2.2 AA (brief req. 8) |
| Muted text ≥ 4.5:1, no third grey | §2.2 (1.7–2.5:1), §2.3 (2.9:1) | Brief req. 8; tokens in `globals.css` |
| Borders between layers | §2.1 (1.0–1.2:1), §2.5 | WCAG 1.4.11; dark-mode support |
| Explicit sidebar collapse, rail tooltips | §2.4 | Brief req. 6; `UI_RESOURCES.md` sidebar adaptation |
| Bottom bar with visible labels + Add | §2.6, Todoist caption | Brief req. 6; touch targets 44 px |
| Single navigation motion | §2.6 | Guidelines §3.5 "Motion explains change" |
| No profile/logout/team features | §2.1, §2.4, §2.5 | Brief "Out of scope" |

## 14. Unresolved questions and assumptions

**Questions for the instructor**
- **Q1.** Confirm the Dribbble URLs and designers for the four unconfirmed files (`dashboard-schedule-01`, `navigation-sidebar-04`, `kanban-board-reference-01`, `mobile-navigation-03`). Until then their attribution is "unconfirmed".
- **Q2.** Is a status beyond todo/done (for example "in progress") needed? This research assumes **todo / done** only, which is why kanban was rejected. Prompt 03 should confirm.
- **Q3.** Should Courses be a full destination (course list with per-course tasks) or a filter within Tasks? This research recommends a destination, because it carries timetable data for the schedule.
- **Q4.** Should there be a theme toggle in Settings, or system preference only? Recommendation: system by default, with an override in Settings.
- **Q5.** Is an ink-coloured sidebar wanted for brand presence? This research recommends a paper sidebar with an ink logo tile and active states.

**Assumptions**
- **A1.** Weekend classes are rare, hence Mon–Fri by default.
- **A2.** Day columns × hour rows is the expected orientation for students (SCHEDU uses the transpose).
- **A3.** Mobile task detail as a full-height sheet: no mobile detail reference was supplied.
- **A4.** Pixel dimensions above are proportional estimates from downscaled previews.

**Not analysed here.** Only caption notes exist for the references without supplied files: dashboard-layout-02, -03, -05, navigation-sidebar-01 to -03, calendar-reference-01/-02, mobile-schedule-01 and mobile-navigation-01/-02. The five uploaded Unsplash photographs are production-asset candidates, not design references; they're tracked in `docs/ASSET_MANIFEST.md`, not here.
