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
| `campusflow-reference` | **Instructor reference.** The same infrastructure, plus the complete application built through the engineering sequence (Prompts 01–07). A teaching example and *one* possible outcome, not a target students must match. |

See `docs/SHARED_RESOURCES.md` for what is shared.

## Workshop format

Two hours: **60 minutes of teaching** (vibe coding, AI coding tools, prompt and context engineering, project instructions and skills, the AI-assisted workflow, reviewing generated code, debugging and AI failures, testing and verification), then **60 minutes of hands-on building**. Each student forks or clones the starter pack and builds their own CampusFlow with the step-by-step prompts in `prompts/BUILD_PROMPTS.md`, editing them to make the design their own. They finish after the session, deploy the app, and submit the live link. See `docs/PRACTICAL.md`.

The requirements above describe the full product, which the instructor reference implements. **Students build their own version of as much of it as they reach**, not a copy of the reference.

## Success criteria for the workshop

- Students can explain what makes a coding prompt structured: context, goal, requirements, constraints, expected output, and asking for a plan before code.
- Students work in small, reviewable steps and give the AI context through `AI_CONTEXT.md`, skills and their own edited prompts.
- Each student submits a deployed CampusFlow that loads without errors on phone and desktop, shows their own design direction and at least one feature they added, and passes `npm run check` and `npm run build`.
- Students can describe one bug they found and fixed using STOP → INSPECT → UNDERSTAND → FIX → VERIFY.
