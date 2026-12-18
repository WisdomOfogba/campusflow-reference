<p>
  <img src="public/assets/logos/campusflow-logo.svg" alt="CampusFlow" height="48">
</p>

# CampusFlow reference (instructor)

This is the **instructor reference repository** for the CampusFlow AI-assisted development workshop. It will contain the complete, polished CampusFlow application, built by running the workshop prompts in order. Use it to check the expected outcome of each practical exercise.

The student starter is [`campusflow-workshop`](https://github.com/WisdomOfogba/campusflow-workshop), which is also the **canonical home of the prompts**.

## Current state

Infrastructure only (prompt 00 applied on 2026-12-18): the Next.js foundation, skills, documentation, design research, assets and adapted UI primitives are identical to the starter. The application features are added as prompts 01–07 are run. Progress is tracked in [`prompts/README.md`](prompts/README.md).

## Quick start

Requirements: Node.js ≥ 20.9, npm, Git and Claude Code.

```bash
git clone https://github.com/WisdomOfogba/campusflow-reference.git
cd campusflow-reference
npm install
npm run dev        # http://localhost:3000
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server |
| `npm run build` | Production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | Route types + `tsc` |
| `npm run check` | Lint and typecheck |

## Keeping the repositories in sync

Shared files (skills, docs, assets, tokens, UI primitives, config, dependency versions) must stay identical to `campusflow-workshop`. See [`docs/SHARED_RESOURCES.md`](docs/SHARED_RESOURCES.md) for the inventory and a drift-check command. Never copy feature code from here into the starter.

## Licences and credits

Same as the starter. See `docs/UI_RESOURCES.md`, `docs/SKILLS_INVENTORY.md` and `docs/ASSET_MANIFEST.md`.
