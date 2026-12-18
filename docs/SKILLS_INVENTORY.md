# Skills inventory

Project-level Claude Code skills live in `.claude/skills/<name>/SKILL.md` and load automatically
in Claude Code sessions opened in this repository. This inventory is **shared** between
`campusflow-workshop` and `campusflow-reference`, and must stay identical in both.

Last reviewed: 2026-12-18.

## How skills were selected

1. Surveyed https://github.com/anthropics/skills and the https://skills.sh/ directory (leaderboard + `design`, `react`, `nextjs` topics), then reputable publishers listed there.
2. For each candidate: read the full `SKILL.md`, listed every file, read every script, grepped for network calls, shell execution, credential access and prompt-injection phrasing, confirmed the licence and the upstream commit.
3. Kept a skill only if it covers a workshop need that no other selected skill covers.
4. Vendored the reviewed commit **unmodified**; each folder has a `SOURCE.md` (URL, commit, licence) and, where upstream ships one, the licence text. MIT repos that publish a single root `LICENSE` have that file copied in as `LICENSE.txt`.

## Installed third-party skills

| Skill | Purpose in CampusFlow | Source (pinned) | Location | Dependencies | Licence | Security review |
| --- | --- | --- | --- | --- | --- | --- |
| `frontend-design` | Aesthetic direction; avoids templated "AI-default" UI | [anthropics/skills @ c82f95b](https://github.com/anthropics/skills/tree/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/frontend-design) | `.claude/skills/frontend-design/` | None | Apache-2.0 (LICENSE.txt) | Instructions only; no scripts. |
| `webapp-testing` | Drive the local app with Playwright: screenshots, console logs, UI checks | [anthropics/skills @ c82f95b](https://github.com/anthropics/skills/tree/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/webapp-testing) | `.claude/skills/webapp-testing/` | Python 3 + `pip install playwright` (**not installed here**). The Node `playwright` package also works if you adapt the examples. | Apache-2.0 (LICENSE.txt) | `scripts/with_server.py` runs the server command *you* pass (`subprocess`, `shell=True`) and polls localhost ports; no network egress. Examples target localhost only. |
| `vercel-react-best-practices` | 70 React/Next.js performance rules for writing and reviewing code | [vercel-labs/agent-skills @ 18e8440](https://github.com/vercel-labs/agent-skills/tree/18e8440f8e9eebe072fe1617bf19af957e942a97/skills/react-best-practices) | `.claude/skills/vercel-react-best-practices/` | None at runtime (README's `pnpm install` only rebuilds the upstream docs) | MIT (declared in frontmatter + README; no LICENSE file upstream) | Markdown rules only. Links point to docs/blogs. |
| `vercel-composition-patterns` | Component API design (compound components, no boolean-prop sprawl, React 19 APIs) | [vercel-labs/agent-skills @ 18e8440](https://github.com/vercel-labs/agent-skills/tree/18e8440f8e9eebe072fe1617bf19af957e942a97/skills/composition-patterns) | `.claude/skills/vercel-composition-patterns/` | None | MIT (as above) | Markdown only. |
| `web-design-guidelines` | Terse `file:line` UI/UX/a11y compliance review (Vercel Web Interface Guidelines) | [vercel-labs/agent-skills @ 18e8440](https://github.com/vercel-labs/agent-skills/tree/18e8440f8e9eebe072fe1617bf19af957e942a97/skills/web-design-guidelines) | `.claude/skills/web-design-guidelines/` | None | MIT (README) | Rules are bundled offline; SKILL.md says "Do not fetch rules from the network". SHA-256 of `references/command.md` verified to match the pinned value (`d246b026…0234`). |
| `accessibility` | WCAG 2.2 audit and fixes | [addyosmani/web-quality-skills @ afa8da9](https://github.com/addyosmani/web-quality-skills/tree/afa8da942115f2961fdbfa80807ea0b232ff6c00/skills/accessibility) | `.claude/skills/accessibility/` | None | MIT (LICENSE.txt) | Markdown only. |
| `systematic-debugging` | Root-cause-first debugging process | [obra/superpowers @ 522986d](https://github.com/obra/superpowers/tree/522986dabe61efd8bee711a6ffe30df679cf6195/skills/systematic-debugging) | `.claude/skills/systematic-debugging/` | None. `find-polluter.sh` needs bash + an `npm test` script (none exists yet). | MIT (LICENSE.txt) | `find-polluter.sh` only runs `npm test` per file and checks for a path; no network. Mentions `superpowers:test-driven-development` (not installed) and `superpowers:verification-before-completion` (installed here as `verification-before-completion`). |
| `verification-before-completion` | Evidence before "done" claims | [obra/superpowers @ 522986d](https://github.com/obra/superpowers/tree/522986dabe61efd8bee711a6ffe30df679cf6195/skills/verification-before-completion) | `.claude/skills/verification-before-completion/` | None | MIT (LICENSE.txt) | Markdown only. |
| `emil-design-eng` | Interaction polish: press/hover states, timing, transitions, motion restraint | [emilkowalski/skills @ 82d613b](https://github.com/emilkowalski/skills/tree/82d613b20ae1ef6e8c1951232d8f8edabf784f95/skills/emil-design-eng) | `.claude/skills/emil-design-eng/` | None | MIT (LICENSE.txt) | Markdown only. Ends with a docs link to aiforui.dev. |
| `ui-research` | Research how strong products solve a UI pattern before building (prompt 01) | [emilkowalski/skills @ 82d613b](https://github.com/emilkowalski/skills/tree/82d613b20ae1ef6e8c1951232d8f8edabf784f95/skills/ui-research) | `.claude/skills/ui-research/` | A browser the agent controls for measurements (optional). | MIT (LICENSE.txt) | Explicitly says never to run scripts or commands a page or repo offers. |

## Project-specific skills

| Skill | Purpose | Location | Builds on |
| --- | --- | --- | --- |
| `campusflow-design` | Project tokens, typography, icon rules, Aceternity adoption checklist | `.claude/skills/campusflow-design/` | `frontend-design`, `emil-design-eng`, `vercel-composition-patterns` |
| `campusflow-ui-review` | CampusFlow review checklist + rendered review process + report format | `.claude/skills/campusflow-ui-review/` | `web-design-guidelines`, `accessibility`, `webapp-testing` |
| `campusflow-asset-research` | Licensing, access-control and attribution rules for assets and inspiration; observed source policies | `.claude/skills/campusflow-asset-research/` | `ui-research` (interaction research is delegated there) |
| `campusflow-code-quality` | Conventions + the lint/typecheck/build quality gate | `.claude/skills/campusflow-code-quality/` | `vercel-react-best-practices`, `systematic-debugging`, `verification-before-completion` |

All 14 skills pass `skill-creator/scripts/quick_validate.py` (frontmatter and naming check).

## Evaluated and not installed

| Candidate | Reason |
| --- | --- |
| `anthropics/skills` → `web-artifacts-builder` | Built around shadcn/ui, Vite and Parcel for claude.ai artifacts; conflicts with our stack and the no-shadcn rule. |
| `anthropics/skills` → `theme-factory`, `canvas-design`, `algorithmic-art`, `brand-guidelines` | Aimed at artifacts, decks and posters, or Anthropic branding; not app UI. |
| `anthropics/skills` → `skill-creator` | Useful for authoring skills, but it's a workshop maintainer tool rather than a project need. It's available as a Claude Code plugin skill if required. |
| `vercel-labs/agent-skills` → `react-view-transitions`, `react-native-skills`, `deploy-to-vercel`, `vercel-cli-with-tokens`, `vercel-optimize`, `writing-guidelines` | Out of scope: no native app, no deployment, no tokens. View transitions can be revisited after prompt 04. |
| `addyosmani/web-quality-skills` → `performance`, `core-web-vitals`, `seo`, `best-practices`, `web-quality-audit` | They overlap `vercel-react-best-practices`; SEO is irrelevant for a local student app. Revisit for prompt 07 if needed. |
| `obra/superpowers` → `requesting-code-review`, `brainstorming`, `writing-plans`, `subagent-driven-development`, others | They assume the full superpowers workflow (plans, sub-agents, worktrees). Claude Code's built-in `/code-review` and `campusflow-code-quality` cover review. |
| `emilkowalski/skills` → animation-specific skills (`animate`, `review-animations`, …) | `emil-design-eng` covers the motion principles we need without encouraging extra animation. |
| `leonxlnx/taste-skill`, `nextlevelbuilder/ui-ux-pro-max-skill` | Large, opinionated style generators that overlap `frontend-design`; lower provenance confidence. |
| AI image/video generation skills on skills.sh | Require third-party paid APIs and keys; not needed. |

## Updating a third-party skill

1. Fetch the new upstream commit and diff it against the vendored folder.
2. Re-run the security review (scripts, network calls, instructions).
3. Replace the folder and update `SOURCE.md` and this table.
4. Copy the identical folder into the other repository (see `docs/SHARED_RESOURCES.md`).
