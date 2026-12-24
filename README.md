<p>
  <img src="public/assets/logos/campusflow-logo.svg" alt="CampusFlow" height="48">
</p>

# CampusFlow reference (instructor)

This is the **instructor reference repository** for the CampusFlow AI-assisted development workshop. It contains the **complete CampusFlow application**, built by running the engineering prompt sequence (`campusflow-workshop/prompts/01`–`07`), plus the teaching material for the session.

The student starter is [`campusflow-workshop`](https://github.com/WisdomOfogba/campusflow-workshop), which is also the **canonical home of all prompts**.

## Current state

**Complete application: Prompts 00–07 executed.** This was re-verified on 2026-12-18 against commit `07ac14c` with a clean working tree:

| Check | Result |
| --- | --- |
| `npm run check` (lint + typecheck) | Pass |
| `npm run build` | Pass; `/`, `/tasks`, `/schedule`, `/courses`, `/settings` prerendered as static |
| Behaviour checks (`scripts/verification/behaviour.cjs`) | 28/28 pass |
| Keyboard and interaction checks (`keyboard.cjs`) | 18/18 pass |
| Accessibility (axe-core, 28 scans: 5 routes × light/dark × desktop/mobile + overlays) | 0 serious/critical violations |
| Prompt 06 reproduction (`repro-06.cjs`) | Passes (defect fixed) |

**Features:**
- Today dashboard
- Tasks with filters and sort
- Weekly schedule (week grid / day agenda)
- Courses and Settings
- Task detail (side panel / mobile sheet)
- Create, edit, complete and delete; subtasks
- localStorage persistence with storage-error handling
- Light and dark themes, responsive navigation (sidebar / rail / bottom bar)

Per-prompt results are in [`prompts/README.md`](prompts/README.md); known follow-ups are in [`docs/QUALITY_REVIEW.md`](docs/QUALITY_REVIEW.md).

## How this repository is used in the workshop

The session is **60 minutes of teaching**, then **60 minutes of hands-on building** (`docs/PRACTICAL.md`).

- **Teaching hour:** this repository supplies the real examples: the design research (`docs/DESIGN_RESEARCH.md`), the design system (`docs/DESIGN_GUIDELINES.md`), a real debugging case (`docs/DEBUGGING_DEMO.md`), a quality review (`docs/QUALITY_REVIEW.md`) and verification output.
- **Build hour:** students fork or clone the `campusflow-workshop` starter pack and build their own app with the step-by-step prompts in [`prompts/BUILD_PROMPTS.md`](https://github.com/WisdomOfogba/campusflow-workshop/blob/main/prompts/BUILD_PROMPTS.md). **This app shows what those prompts can produce.** Students may aim for this look or their own, then deploy their app and submit the live link at https://forms.gle/PUsriiMsXVvCKVL88.

## Quick start

Requirements: Node.js ≥ 20.9, npm, Git and Claude Code.

```bash
git clone https://github.com/WisdomOfogba/campusflow-reference.git
cd campusflow-reference
npm install
npm run dev        # http://localhost:3000  (or: npm run build && npm run start)
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server |
| `npm run build` | Production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | Route types + `tsc` |
| `npm run check` | Lint and typecheck |

Browser verification scripts: see [`scripts/verification/README.md`](scripts/verification/README.md). They need Playwright, and axe-core for the accessibility scan, available on the machine; neither is added to `package.json`.

## Keeping the repositories in sync

Shared files (skills, shared docs, assets, config, dependency versions) must stay identical to `campusflow-workshop`. See [`docs/SHARED_RESOURCES.md`](docs/SHARED_RESOURCES.md) for the inventory and the drift-check command. Never copy feature code from here into the starter.

## Licences and credits

Same as the starter. See `docs/UI_RESOURCES.md`, `docs/SKILLS_INVENTORY.md` and `docs/ASSET_MANIFEST.md`.
