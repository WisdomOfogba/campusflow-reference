---
name: campusflow-asset-research
description: Find, verify, download and document images, illustrations, icons and design-inspiration references for CampusFlow with correct licensing and attribution. Use when asked to collect assets, add photography or illustrations, gather Dribbble/visual inspiration, update public/inspirations/references.md or docs/ASSET_MANIFEST.md, or check whether an asset may be used. For researching how products solve a UI interaction, use ui-research instead.
license: MIT (project-specific skill, CampusFlow workshop)
metadata:
  project: CampusFlow
  version: "0.1.0"
---

# CampusFlow asset & inspiration research

Assets end up in a public repository that students clone. Every file must be legitimately
obtained, correctly licensed, accurately attributed and actually present.

## Two separate collections

| Collection | Location | Purpose | May ship in the UI? |
| --- | --- | --- | --- |
| Production assets | `public/assets/{images,icons,logos}/` | Used by the app | Yes |
| Inspiration references | `public/inspirations/{dashboards,components,typography,mobile}/` | Study only | **Never** |

Production assets are logged in `docs/ASSET_MANIFEST.md`; inspiration in
`public/inspirations/references.md`. Use the templates in `references/templates.md`.

## Rules

1. **Respect access controls.** Read the site's robots.txt and terms first. If a site
   serves a bot challenge (CAPTCHA, Anubis, WAF), a login wall or a 401/403, **stop** — do
   not use stealth browsers, alternate user agents, proxies or other workarounds. Record
   the source URL and description instead. Known site policies are in
   `references/source-policies.md`; update it when you learn something new.
2. **Licence before download.** Confirm the licence on the asset's own page (not a search
   snippet). Prefer licences that allow modification and commercial use: CC0, Public
   Domain, Unsplash License, Pexels License, OFL/MIT/Apache for fonts and icons.
   Unsplash+ and other paid licences are out of scope.
3. **Never fabricate.** Do not invent designers, URLs, licences or file contents. Do not
   create a screenshot of a design and present it as the designer's. If you could not view
   something, say so in the record.
4. **Inspiration is not for shipping.** Do not save Dribbble/Behance shot images into the
   repository: Dribbble's terms prohibit copying site content, and shots are the
   designers' copyrighted work. Record URL, designer and your own written analysis.
5. **Verify each file**: it exists, `file` reports the expected format, dimensions are
   sensible (photos ≤ 2400 px long edge, ≤ 500 KB after optimisation; prefer WebP/AVIF),
   and it renders.
6. **Name descriptively**: `kebab-case`, subject first, numbered —
   `study-desk-01.webp`, `dashboard-layout-01.webp`.
7. **Original assets** you create (SVG patterns, illustrations) are fine — record them as
   "original, created for CampusFlow" with the tool/method used.

## Workflow

1. Define the need (which surface, mood, size, light/dark).
2. Search reputable sources (see `references/source-policies.md`).
3. Verify licence + access per the rules above.
4. Download into the correct folder, optimise, verify.
5. Update the manifest/references file in the same change.
6. Report what was saved, what was only referenced, and anything blocked.
