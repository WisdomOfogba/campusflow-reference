# CampusFlow: project brief

## What it is

CampusFlow is a responsive web app that helps university students plan and finish their coursework. It brings tasks, deadlines and the weekly class schedule together in one calm view, so a student always knows what to do next.

It is the practice project for a hands-on **AI-assisted software development workshop**. Students build it step by step with Claude Code, using structured prompts (`prompts/`), project skills (`.claude/skills/`) and the research in `docs/`.

## Who it's for

| Persona | Need |
| --- | --- |
| **Undergraduate with a full course load** | See everything due this week across courses, without hunting through several portals. |
| **Student who works part-time** | Fit study tasks into limited time slots and spot clashes early. |
| **Student who tends to fall behind** | A non-judgemental view of overdue work and a clear next step. |

## Core product requirements (to be implemented in the workshop)

1. **Dashboard**: today's and overdue tasks first, then upcoming deadlines, then a short schedule overview.
2. **Tasks**: create, edit, complete and delete tasks with a title, course, due date/time, priority and optional notes/subtasks.
3. **Filtering and sorting**: by course, status, priority and due date.
4. **Task detail view**: side panel on desktop, sheet on mobile.
5. **Schedule**: a weekly view of classes and task deadlines.
6. **Navigation**: sidebar on desktop, bottom navigation plus an Add action on mobile.
7. **Persistence**: in the browser only (`localStorage`). No accounts, no server.
8. **Quality bar**: responsive at 375–1440 px, WCAG 2.2 AA, light and dark themes, reduced-motion support.

## Out of scope

Authentication, multi-user features, a backend or database, notifications or email, integrations with university systems, and AI features inside the app.

## Two repositories

| Repository | Role |
| --- | --- |
| `campusflow-workshop` | **Student starter.** Infrastructure, research, assets, skills and prompts. No application features. |
| `campusflow-reference` | **Instructor reference.** The same infrastructure, plus the complete application built by following the same prompts. Used to check expected outcomes. |

See `docs/SHARED_RESOURCES.md` for what is shared.

## Success criteria for the workshop

- Students can explain why each prompt has objectives, context, constraints and acceptance criteria.
- Students use skills (design, review, quality) rather than ad-hoc instructions.
- The finished student app meets the requirements above and passes `npm run check`, `npm run build` and the `campusflow-ui-review` checklist.
