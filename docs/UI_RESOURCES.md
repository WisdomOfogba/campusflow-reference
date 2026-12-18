# UI resources

Shared between `campusflow-workshop` and `campusflow-reference`. Last reviewed: 2026-12-18.

## Policy

- **Primary visual component source: [Aceternity UI](https://ui.aceternity.com/).** Components are copied from the public registry and adapted by hand. We do **not** run `npx shadcn … add`, keep a `components.json`, or adopt shadcn/ui components or conventions. Project settings deny `npx shadcn` (see `.claude/settings.json`).
- **Icons: [Heroicons](https://heroicons.com/)** through `@heroicons/react`, and nothing else. No emoji as interface icons.
- Every adopted component follows `.claude/skills/campusflow-design/references/aceternity-adoption.md`.

## Installed libraries

| Package | Version (pinned) | Why | Licence | Source |
| --- | --- | --- | --- | --- |
| `motion` | 15.0.3 | Animation runtime for Aceternity components (`motion/react`). Peer: React 18/19. | MIT | https://motion.dev · https://www.npmjs.com/package/motion |
| `@heroicons/react` | 2.2.0 | Icon set, 24 outline/solid, 20 solid, 16 solid | MIT (Tailwind Labs) | https://github.com/tailwindlabs/heroicons |
| `clsx` | 2.1.1 | Conditional class names (used by `cn`) | MIT | https://github.com/lukeed/clsx |
| `tailwind-merge` | 3.7.3 | Resolves conflicting Tailwind classes (used by `cn`); supports Tailwind v4 | MIT | https://github.com/dcastil/tailwind-merge |

`cn()` lives in `src/lib/utils.ts`. Every Aceternity component imports it from `@/lib/utils`.

## Aceternity licence summary

From https://ui.aceternity.com/licence and `llms-full.txt` (read 2026-12-18): free components are "free to use in unlimited personal and commercial projects". You may modify and combine them into end products, web apps included. You may **not** redistribute them as a component library, stock item, template or marketplace product. Both workshop repositories are end-product applications, so vendoring adapted components is within the terms. Do not extract `src/components/ui/` into a standalone package. Keep the source header comment in each file.

## Adapted components (in `src/components/ui/`)

| Component | File | Aceternity source | Upstream deps | Adaptations | Status |
| --- | --- | --- | --- | --- | --- |
| Bento Grid | `bento-grid.tsx` | https://ui.aceternity.com/components/bento-grid (registry `bento-grid.json`) | `@tabler/icons-react` (example icons only) | Project tokens instead of raw neutrals; Tabler removed (Heroicons via `icon` prop); decorative hover shift removed; configurable heading element; native div props passed through. | Lint ✓ typecheck ✓ build ✓ rendered ✓ |
| Animated Modal | `animated-modal.tsx` (+ `src/hooks/use-outside-click.ts`) | https://ui.aceternity.com/components/animated-modal (registry `animated-modal.json`) | `motion` | `role="dialog"`, `aria-modal`, `aria-labelledby` via new `ModalTitle`; Escape closes; focus moves in and returns to the trigger; labelled close `<button>` with Heroicons `XMarkIcon`; 3D rotate entrance replaced by a short scale/fade; reduced-motion support; scroll lock restores the previous value; optional controlled `open`; typed `useOutsideClick` for React 19. | Lint ✓ typecheck ✓ build ✓. Browser-tested open, focus, Escape, focus return and close button; no console errors. |

These are primitives only. In the instructor reference (Prompts 04–07), modal surfaces (mobile task sheet, task form, confirmations) use a **native `<dialog>` wrapper** (`src/components/ui/dialog.tsx` in `campusflow-reference`). It gives top-layer rendering, an inert background, focus containment and Escape-to-close from the platform. The bottom-bar active pill uses `motion`'s `layoutId`. Students may use either the adapted Animated Modal or a native `<dialog>`; both must meet the dialog rules in the `campusflow-ui-review` checklist.

## Approved for later prompts (inspected, not yet added)

The source was inspected for each. Add them when a prompt needs them, following the adoption checklist.

| Component | Use in CampusFlow | Upstream deps | Required adaptation |
| --- | --- | --- | --- |
| [Sidebar](https://ui.aceternity.com/components/sidebar) | Desktop navigation (prompt 04) | `motion`, `@tabler/icons-react` | Swap Tabler for Heroicons. The mobile toggle is an `<svg onClick>`, so make it a labelled `<button>`. The close control is a `<div>`, so make it a `<button>`. Replace hover-to-expand with an explicit toggle and keyboard support. Use `next/link`. Use tokens. |
| [Floating Dock](https://ui.aceternity.com/components/floating-dock) | Possible mobile bottom navigation | `motion`, `@tabler/icons-react` | Heroicons; visible labels or `aria-label`; ≥ 44 px targets; drop the magnify effect for touch. |
| [Tabs](https://ui.aceternity.com/components/tabs) | Task views (Today / Upcoming / Done) | `@radix-ui/react-tabs` | Prefer re-implementing as accessible tabs without Radix, or justify the dependency in TECH_STACK. |
| [Stateful Button](https://ui.aceternity.com/components/stateful-button) | Save/complete feedback | `motion` | Remove hard-coded green and pill styling; announce state changes (`aria-live`). Uses `layoutId="button"`, which must be unique per instance. |
| [Expandable Card](https://ui.aceternity.com/components/expandable-card) | Task card that opens into a detail view | (registry entry has no `files`; copy from docs page) | Same dialog rules as Animated Modal. |
| [Timeline](https://ui.aceternity.com/components/timeline) | Day/week schedule overview | `motion` | Remove scroll-linked beam if distracting; tokens. |

## Rejected for CampusFlow

| Component(s) | Reason |
| --- | --- |
| Aurora/Background Beams/Vortex/Meteors/Sparkles/shader backgrounds, 3D Globe, Lamp, Macbook Scroll, Hero Parallax | Decorative, continuously animated, GPU-heavy, and distracting on a productivity surface. Some add `three`/WebGL dependencies. |
| Placeholders & Vanish Input, Typewriter, Text Generate, Flip Words, Encrypted Text | Novelty text effects that slow comprehension of task content. |
| Signup Form, login blocks | No authentication in scope. Signup also builds on shadcn input/label. |
| Glowing Effect | Requires `lucide-react` (second icon set). |

## Heroicons usage

Sizes, variants and the starter concept→icon mapping are in `.claude/skills/campusflow-design/references/icons.md`. In short, use 24 outline for nav and headers, 24 solid for the active nav item, 20 solid inside buttons and inputs, and 16 solid in dense chips. Import icons individually.
