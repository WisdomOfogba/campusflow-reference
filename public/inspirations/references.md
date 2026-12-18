# Visual inspiration references

**Study material only. Nothing here may ship in the CampusFlow UI.**
Shared between `campusflow-workshop` and `campusflow-reference`. Collected 2026-12-18.

## Local reference files (private, never committed)

- **Dribbble terms of service** (§7, "Certain Website and Services Rules") prohibit "copying, distributing, or disclosing any part of the Website … including … automated or non-automated scraping". Shots are also the designers' copyrighted work, so no reference image may be committed or published.
- On 2026-12-18 the instructor supplied six reference files (five screenshots and one screen recording) for private study. They are stored **outside both repositories**, in the instructor's private folder `campusflow-private-references/` (a sibling of the repository folders), using the paths named under "Local file" below. As a second safeguard, `.gitignore` excludes every image and video under `public/inspirations/`. Inside the repositories, only this file and the `.gitkeep` placeholders exist.
- In both repositories, and in any clone, the inspiration folders contain only `.gitkeep`. Students follow the URLs instead.
- Supplied files are kept byte-for-byte as received (PNG/JPG/MP4 previews, 656–800 px wide). They may have been downscaled before upload.
- Entries marked "Supplied file: none" still rely on the review method stated in the entry.

**How to use this list in the workshop:** open each URL in your own browser, study it, and write your observations in your own words (prompt 01). Do not trace or copy layouts pixel for pixel.

Review method legend:

- **Viewed** means a researcher looked at the rendered shot. The visual notes are first-hand.
- **Caption only** means the notes paraphrase the designer's own title and description. Verify by viewing before relying on visual details.

---

## Dashboards (`dashboards/`)

### dashboard-layout-01 — Taskly, task management dashboard
- **Local file (private, outside the repo):** `campusflow-private-references/dashboards/dashboard-layout-01.png` (656×492 PNG, supplied 2026-12-18)
- **Original URL:** https://dribbble.com/shots/26031962-Taskly-Task-Management-Dashboard
- **Designer:** Paperpillar
- **Platform:** Dribbble
- **Review method:** Viewed (2026-12-18); supplied file analysed in `campusflow-reference/docs/DESIGN_RESEARCH.md` §2.1
- **Visual characteristics:** Near-monochrome white and soft-grey canvas. Left sidebar with small grouped section labels (Main menu / Started / Other) and a "started" list of in-progress projects. A personal greeting header ("Good morning, …") with a short subline. A row of four compact stat tiles (Completed / Pending / Overdue / …), each pairing a colourful 3D icon with a bold count. "Today's projects" is a white panel of rows: checkbox, coloured avatar blob, bold title, "x of y tasks completed" progress text, and a right-aligned due date and time. Generous padding and large radii, with very low-contrast borders.
- **Inspires:** Dashboard information hierarchy: greeting, then status counts, then today's work, then upcoming. Progress text on task rows. Sidebar grouping.
- **Caution:** Its greeting + stat-tile + 3D-icon pattern is a very common dashboard default (see the `frontend-design` skill). Borrow the hierarchy, not the look. 3D icons conflict with our Heroicons rule.
- **Attribution & restrictions:** © Paperpillar. Study only; do not copy or ship.

### dashboard-layout-02 — Students Dashboard
- **Local file:** none (no file supplied)
- **Original URL:** https://dribbble.com/shots/10953097-Students-Dashboard
- **Designer:** Halo UI/UX for HALO LAB
- **Platform:** Dribbble
- **Review method:** Caption only
- **Visual characteristics (from caption):** A student dashboard combining planned classes, mentor feedback and overall performance in separate regions.
- **Inspires:** Showing classes alongside tasks on one screen, and how a "progress" summary can sit next to the schedule.
- **Attribution & restrictions:** © HALO LAB. Study only.

### dashboard-layout-03 — Student Dashboard App
- **Local file:** none (no file supplied)
- **Original URL:** https://dribbble.com/shots/16347985-Student-Dashboard-App
- **Designer:** misheel ganbold
- **Platform:** Dribbble
- **Review method:** Caption only
- **Visual characteristics (from caption):** The designer's take on a student dashboard paired with a profile screen.
- **Inspires:** Student-specific framing, such as a profile or course context next to the dashboard.
- **Attribution & restrictions:** © misheel ganbold. Study only.

### dashboard-layout-04 — Student's Grade Book App, Dashboard
- **Local file:** none (no file supplied)
- **Original URL:** https://dribbble.com/shots/16249040-Student-s-Grade-Book-App-Dashboard
- **Designer:** Bartosz Szabaciuk for The Software House
- **Platform:** Dribbble
- **Review method:** Caption only
- **Visual characteristics (from caption):** Grade checking, schedule browsing and teacher communication, with notifications about changes.
- **Inspires:** Notification and "what changed" patterns. Combining schedule with academic status.
- **Attribution & restrictions:** © The Software House / designer. Study only.

### dashboard-layout-05 — Noteflow, AI task management dashboard
- **Local file:** none (no file supplied)
- **Original URL:** https://dribbble.com/shots/25507282-Ai-Task-Management-Dashboard
- **Designer:** Sajibur Rahman
- **Platform:** Dribbble
- **Review method:** Caption only
- **Visual characteristics (from caption):** Minimalist task dashboard with personalised task suggestions.
- **Inspires:** How a "suggested next task" could be surfaced calmly (no AI features are in scope).
- **Attribution & restrictions:** © Sajibur Rahman. Study only.

## Components (`components/`)

### task-detail-reference-01 — Task details side peek
- **Local file (private, outside the repo):** `campusflow-private-references/components/task-detail-reference-01.png` (720×540 PNG, supplied 2026-12-18)
- **Match confidence:** high. Matched by content: the file shows a side-peek task detail over a kanban board with Subtasks / Comments / Activities, as the designer's caption and tags describe. The supplied file carries no URL, so this wasn't confirmed against the Dribbble page.
- **Original URL:** https://dribbble.com/shots/23761306-Task-Details-Task-Management-Dashboard
- **Designer:** Ali Husni for Enver Studio
- **Platform:** Dribbble
- **Review method:** Viewed (supplied file, 2026-12-18); analysed in `DESIGN_RESEARCH.md` §2.3
- **Visual characteristics (from caption and tags):** Task details open as a side-peek panel over a kanban board, with activity, comments and subtasks.
- **Inspires:** Task detail view as a side panel on desktop instead of a full page, keeping the list visible. Subtask structure.
- **Attribution & restrictions:** © Enver Studio. Study only.

### navigation-sidebar-01 — Minimal sidebar navigation for dashboard
- **Local file:** none (no file supplied)
- **Original URL:** https://dribbble.com/shots/16451584-Minimal-sidebar-navigation-for-dashboard
- **Designer:** Tran Mau Tri Tam
- **Platform:** Dribbble
- **Review method:** Caption only
- **Visual characteristics (from caption):** A minimal sidebar interface, presented in a dark theme.
- **Inspires:** Restraint in sidebar chrome; dark-mode sidebar treatment.
- **Attribution & restrictions:** © Tran Mau Tri Tam. Study only.

### navigation-sidebar-02 — Dashboard sidebar menu navigation
- **Local file:** none (no file supplied)
- **Original URL:** https://dribbble.com/shots/22920679-Dashboard-Sidebar-Menu-Navigation
- **Designer:** Fedi Chaouch
- **Platform:** Dribbble
- **Review method:** Caption only
- **Visual characteristics (from caption):** A sidebar with deliberately playful touches, intended to move away from typical sidebar styling.
- **Inspires:** Where personality can live in an otherwise quiet productivity UI.
- **Attribution & restrictions:** © Fedi Chaouch. Study only.

### navigation-sidebar-03 — Sidebar navigation menu (stepped)
- **Local file:** none (no file supplied)
- **Original URL:** https://dribbble.com/shots/3453496-Sidebar-Navigation-Menu
- **Designer:** Stewy McCarthy
- **Platform:** Dribbble
- **Review method:** Caption only
- **Visual characteristics (from caption):** A prototyped navigation drawer with stepped navigation, tested so users can switch sections without losing space for content.
- **Inspires:** Collapsible sidebar that preserves content width.
- **Attribution & restrictions:** © Stewy McCarthy. Study only.

### calendar-reference-01 — Calendar App UI Design
- **Local file:** none (no file supplied)
- **Original URL:** https://dribbble.com/shots/10726002-Calendar-App-UI-Design
- **Designer:** Amit Arora
- **Platform:** Dribbble
- **Review method:** Caption only
- **Visual characteristics (from caption):** A minimalist approach centred on the core calendar, with events added only when needed.
- **Inspires:** Calendar view that stays empty and calm by default.
- **Attribution & restrictions:** © Amit Arora. Study only.

### calendar-reference-02 — Scheduling UI
- **Local file:** none (no file supplied)
- **Original URL:** https://dribbble.com/shots/3493104-Scheduling-UI
- **Designer:** UI8
- **Platform:** Dribbble
- **Review method:** Caption only
- **Visual characteristics (from caption):** A simple, clean scheduling interface on a muted palette with custom illustrations.
- **Inspires:** Muted palette for dense schedule information; illustration used sparingly.
- **Attribution & restrictions:** © UI8. Study only.

## Mobile (`mobile/`)

### mobile-schedule-01 — Schedule App UI
- **Local file:** none (no file supplied)
- **Original URL:** https://dribbble.com/shots/14962880-Schedule-App-UI
- **Designer:** Achmad Qomarudin
- **Platform:** Dribbble
- **Review method:** Caption only
- **Visual characteristics (from caption and tags):** Android schedule app concept (DailyUI).
- **Inspires:** Mobile day schedule layout.
- **Attribution & restrictions:** © Achmad Qomarudin. Study only.

### mobile-navigation-01 — Todoist Android redesign (bottom app bar)
- **Local file:** none (no file supplied)
- **Original URL:** https://dribbble.com/doist/projects/728908-Todoist
- **Designer:** Doist (Todoist team)
- **Platform:** Dribbble (project page)
- **Review method:** Caption only
- **Visual characteristics (from caption):** A shipped product, not a concept. Customisable bottom app bar and a movable primary "add" button.
- **Inspires:** Thumb-reachable primary action ("Add task") and bottom navigation on mobile.
- **Attribution & restrictions:** © Doist. Study only.

### mobile-navigation-02 — Bottom Bar Navigation
- **Local file:** none (no file supplied)
- **Original URL:** https://dribbble.com/shots/11222367-Bottom-Bar-Navigation
- **Designer:** Arun PP
- **Platform:** Dribbble
- **Review method:** Caption only
- **Visual characteristics (from caption):** Micro-interaction study of a bottom navigation bar.
- **Inspires:** Active-state feedback for mobile tabs (keep it brief and reduced-motion safe).
- **Attribution & restrictions:** © Arun PP. Study only.

## Typography (`typography/`)

No Dribbble references were collected for typography. The typeface research is first-hand: specimens were rendered from the font files. See `docs/DESIGN_GUIDELINES.md`, section "Typography research".

## Supplied files not matched to an existing entry

These were supplied by the instructor without source URLs, and their designers couldn't be confirmed from the image content. They are used in `DESIGN_RESEARCH.md` for **pattern analysis only**. Attribution is **unconfirmed**. Add the Dribbble URL and designer here before quoting them in slides.

### dashboard-schedule-01: "SCHEDU" student dashboard with weekly timetable
- **Local file (private, outside the repo):** `campusflow-private-references/dashboards/dashboard-schedule-01.png` (752×564 PNG)
- **Original URL / designer:** unconfirmed. Possibly the same shot as dashboard-layout-04 (The Software House grade-book app, whose caption mentions grades, schedule and teachers), but not verified.
- **Review method:** Viewed (supplied file); analysed in `DESIGN_RESEARCH.md` §2.2
- **Visual characteristics:** Top icon+label navigation; student profile and colour-coded subject list on the left; Mon–Sun × hourly timetable with pastel course blocks; recent-actions feed; month calendar with a hover popover. Pale secondary text (measured 1.7–2.5:1).
- **Inspires:** Weekly schedule view; consistent course colour coding.
- **Attribution & restrictions:** © original designer (unconfirmed). Study only; do not copy or ship.

### navigation-sidebar-04: Dark sidebar, expanded and collapsed with flyout
- **Local file (private, outside the repo):** `campusflow-private-references/components/navigation-sidebar-04.png` (656×492 PNG)
- **Original URL / designer:** unconfirmed. Not one of navigation-sidebar-01 to -03 as far as their captions allow us to tell.
- **Review method:** Viewed (supplied file); analysed in `DESIGN_RESEARCH.md` §2.4
- **Visual characteristics:** Near-black sidebar with active pill, count badges, indented submenu; collapsed icon rail with tooltip and flyout; light/dark toggle; profile dropdown.
- **Inspires:** Explicit collapse toggle, icon rail with tooltips, nav count badges.
- **Attribution & restrictions:** © original designer (unconfirmed). Study only.

### kanban-board-reference-01: "Projectli" board with dark sidebar
- **Local file (private, outside the repo):** `campusflow-private-references/components/kanban-board-reference-01.jpg` (752×564 JPG)
- **Original URL / designer:** unconfirmed
- **Review method:** Viewed (supplied file); analysed in `DESIGN_RESEARCH.md` §2.5
- **Visual characteristics:** Black sidebar against a white canvas; view tabs (Overview / List / Boards / Timeline / Calendar); kanban columns of hairline-bordered cards with tags, avatars, dates and counts.
- **Inspires:** Border-based card separation; view tabs over the same data. Kanban itself is rejected for CampusFlow.
- **Attribution & restrictions:** © original designer (unconfirmed). Study only.

### mobile-navigation-03: Floating bottom bar, active-pill animation (video)
- **Local file (private, outside the repo):** `campusflow-private-references/mobile/mobile-navigation-03.mp4` (800×600 MP4, 21 s)
- **Original URL / designer:** unconfirmed. Its content resembles the mobile-navigation-02 caption (bottom-bar micro-interaction), but the file name carries a 2025 processing date, which doesn't fit that older shot, so it isn't matched.
- **Review method:** Viewed (frames sampled every 1.5 s); analysed in `DESIGN_RESEARCH.md` §2.6
- **Visual characteristics:** White rounded floating bar with four outline icons; the tapped item expands into a pale-tinted pill that reveals its label.
- **Inspires:** Filled-pill active state; one motion that explains the selection change. Hidden labels are rejected.
- **Attribution & restrictions:** © original designer (unconfirmed). Study only.

---

## Cross-reference synthesis (first pass, superseded by `campusflow-reference/docs/DESIGN_RESEARCH.md`)

Patterns that recur across these references and suit CampusFlow (to be tested in prompt 01):

1. **Today first.** Dashboards lead with what is due now, then upcoming, then everything else.
2. **Progress as text, not only bars.** "3 of 5 subtasks" reads faster than a thin progress bar.
3. **Side-peek details.** The detail view opens beside the list on desktop and as a full sheet on mobile.
4. **Quiet chrome, one accent.** Most references are near-monochrome with a single accent colour.
5. **Mobile: bottom navigation plus a thumb-reachable Add action.**

Patterns to avoid copying: generic greeting + stat-tile rows with 3D icons, and decorative illustrations that compete with task content.
