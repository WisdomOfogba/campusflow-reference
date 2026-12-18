# Icon rules (Heroicons v2)

Package: `@heroicons/react` 2.2.0 (MIT, Tailwind Labs) — https://heroicons.com

| Context | Import path | Tailwind size | Variant |
| --- | --- | --- | --- |
| Navigation items, page headers, empty states | `@heroicons/react/24/outline` | `size-6` | outline |
| Active/selected navigation item | `@heroicons/react/24/solid` | `size-6` | solid (same glyph as inactive) |
| Buttons with text, inputs, list metadata | `@heroicons/react/20/solid` | `size-5` | solid (mini) |
| Dense chips, badges, inline with small text | `@heroicons/react/16/solid` | `size-4` | solid (micro) |

Rules:

- Import icons individually (`import { CalendarDaysIcon } from "@heroicons/react/24/outline"`) — never the whole set.
- Use each icon at the size it was drawn for. Do not scale a 24 px outline icon down to 16 px; switch to the 16 px solid set.
- Icons inherit colour via `currentColor`; colour them with text tokens (`text-muted-foreground`, `text-ink`).
- Decorative icons next to text: `aria-hidden="true"`.
- Icon-only buttons: the `<button>` gets `aria-label`; the icon gets `aria-hidden="true"`.
- One concept = one icon across the app (keep a mapping in `docs/DESIGN_GUIDELINES.md` once chosen).
- No emoji as interface icons.

Suggested starting mapping (confirm in prompt 02):

| Concept | Icon |
| --- | --- |
| Dashboard / home | `HomeIcon` |
| Tasks | `CheckCircleIcon` |
| Calendar / schedule | `CalendarDaysIcon` |
| Courses | `AcademicCapIcon` |
| Add | `PlusIcon` |
| Filter | `FunnelIcon` |
| Due date | `ClockIcon` |
| Priority | `FlagIcon` |
| Settings | `Cog6ToothIcon` |
| Close | `XMarkIcon` |
