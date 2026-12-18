# Asset manifest

Shared between `campusflow-workshop` and `campusflow-reference`. Production assets only. Inspiration lives in `public/inspirations/references.md` and must never ship.
Verified on 2026-12-18. "Verified" means the file exists, `file` reports the expected format, and it was rendered in Chromium and inspected.

## Logos (`public/assets/logos/`)

All logo files are **original work created for CampusFlow** on 2026-12-18. The mark is hand-authored SVG geometry. The wordmark is "CampusFlow" set in Bricolage Grotesque (wght 700, opsz 96) and converted to outlines with fontTools, so no font is needed at runtime. Bricolage Grotesque is © The Bricolage Grotesque Project Authors under the SIL Open Font License 1.1, which permits embedding outlined glyphs in a logo. PNGs were rendered from the SVGs with Chromium. Licence: owned by the CampusFlow workshop project.

| File | Format / size | Use |
| --- | --- | --- |
| `campusflow-logo.svg` | SVG, 334×64 viewBox, 17 KB | Full logo on light backgrounds |
| `campusflow-logo-dark.svg` | SVG, 334×64 viewBox, 17 KB | Full logo on dark backgrounds (lighter tile, white wordmark) |
| `campusflow-mark.svg` | SVG, 64×64 | App mark on light or dark backgrounds. Also copied to `src/app/icon.svg` as the favicon. |
| `campusflow-mark-dark.svg` | SVG, 64×64 | Mark with a lighter tile for very dark surfaces |
| `campusflow-mark-mono.svg` | SVG, 64×64, `currentColor` with knockout mask | Single-colour use, inline only (as `<img>` it renders black) |
| `campusflow-logo-1336.png` | PNG 1336×256 RGBA, 49 KB | Slides and docs (light) |
| `campusflow-logo-dark-1336.png` | PNG 1336×256 RGBA, 43 KB | Slides and docs (dark) |
| `campusflow-mark-512.png` | PNG 512×512 RGBA, 28 KB | Large app icon |
| `campusflow-mark-dark-512.png` | PNG 512×512 RGBA, 28 KB | Large app icon, dark variant |
| `campusflow-mark-192.png` | PNG 192×192 RGBA, 8.5 KB | Also copied to `src/app/apple-icon.png` |
| `campusflow-mark-32.png` | PNG 32×32 RGBA, 1.4 KB | Small icon |

Legibility was checked at 64, 32 and 16 px on white and on `#0E1526`.

## Images (`public/assets/images/`)

| File | Format / size | Source | Licence | Intended use |
| --- | --- | --- | --- | --- |
| `illustration-empty-tasks.svg` | SVG 240×180, 1.2 KB, has `<title>` | Original, hand-authored for CampusFlow | Project-owned | Empty task list and empty-state screens |
| `pattern-dot-grid.svg` | SVG 24×24 tile, 0.2 KB, `aria-hidden` | Original, hand-authored | Project-owned | Subtle repeating background (`background-image`) behind onboarding and empty states |
| `background-flow-lines.svg` | SVG 1600×900, 21 KB, `aria-hidden` | Original, generated from layered sine curves (Python) to echo the "flow" in the name | Project-owned | Low-opacity decorative backdrop for non-working surfaces |

## Icons (`public/assets/icons/`)

Intentionally empty. Interface icons come from `@heroicons/react` (MIT, Tailwind Labs) as React components, so no SVG files are copied. Add a file here only for a custom icon that Heroicons lacks, and log it in this manifest.

## Fonts

Loaded at build time through `next/font/google` and self-hosted by Next.js. No font files are committed.
- Figtree: SIL OFL 1.1, © The Figtree Project Authors (https://github.com/erikdkennedy/figtree)
- Bricolage Grotesque: SIL OFL 1.1, © The Bricolage Grotesque Project Authors

## Stock photography: not collected (blocked)

The brief asked for downloaded photography (student workspaces, study environments). None was saved, because no legitimate automated route was available from the build environment:

| Source | What happened | Why we stopped |
| --- | --- | --- |
| Unsplash | Photo pages return an Anubis anti-bot challenge (HTTP 401) that says it targets AI clients. robots.txt disallows `/photos/*/download`. The API needs a key, and its guidelines require hotlinking rather than downloading. | Access control; we don't circumvent these. |
| Pexels | Website returns HTTP 403. The API needs a key sent as a raw `Authorization` value. | No key available. |
| Wikimedia Commons | API returned HTTP 429 (rate-limited) for this environment, including after a retry. | Throttled. |
| Openverse | Anonymous API throttled; registration required. | No key available. |

**Shortlist for a human to download.** These were found via web search on 2026-12-18. The photographer and licence come from the search listing; **confirm both on the photo page before downloading**.

| Candidate | Page | Photographer (per listing) | Licence (per listing) | Suggested file | Intended use |
| --- | --- | --- | --- | --- | --- |
| Open planner with a pen on a wooden desk | https://unsplash.com/photos/an-open-planner-with-a-pen-on-a-wooden-desk-7ja5zM7PBu8 | Cabri Caldwell | Unsplash License | `study-planner-01.webp` | Onboarding / empty state header |
| Minimal desk setup with a laptop and accessories | https://unsplash.com/photos/a-minimal-desk-setup-with-a-laptop-and-accessories-btVTuAIhvk8 | Dhony Koswara | Unsplash License | `study-desk-01.webp` | Landing / about panel |
| Woman studies in a quiet library study area | https://unsplash.com/photos/woman-studies-in-a-quiet-library-study-area-X4MKvus3QX4 | not shown in listing | Unsplash License | `study-library-01.webp` | Focus / study-session screen |
| People studying in library reading room | https://unsplash.com/photos/people-studying-in-library-reading-room-k25HyiNv51Q | @the_bhullar | Unsplash License | `study-library-02.webp` | Decorative header |
| Abstract gradient of soft pastel colours | https://unsplash.com/photos/abstract-gradient-of-soft-pastel-colors-H6NBz_4bH88 | Logan Voss | Unsplash License | `abstract-soft-01.webp` | Only if a photographic background is justified |

Avoid the Unsplash+ results that appeared in the same searches (paid licence).

**To add a photo:** download it from the photo page in a browser, convert it to WebP at ≤ 2400 px on the long edge and ≤ 500 KB, save it under the suggested name, and add a row to the Images table with the page URL, photographer, licence and verification date. You can also give the environment a Pexels API key (network secret for `api.pexels.com`) and ask Claude to use the `campusflow-asset-research` skill.
