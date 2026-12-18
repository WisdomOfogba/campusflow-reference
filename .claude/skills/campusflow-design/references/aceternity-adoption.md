# Adopting an Aceternity UI component

Aceternity UI (https://ui.aceternity.com) is the primary visual component source.
Its docs suggest `npx shadcn@latest add @aceternity/<name>`. **Do not run that** — the
shadcn CLI writes a `components.json`, may add shadcn conventions and dependencies we do
not use. Copy and adapt the source manually instead.

## Checklist

1. **Need.** Name the CampusFlow surface it serves. If it is only "looks impressive", stop.
2. **Check the approved list** in `docs/UI_RESOURCES.md`. If it is listed as rejected, stop.
3. **Get the source** from the public registry: `https://ui.aceternity.com/registry/<name>.json`
   (allowed by Aceternity's robots.txt). Read `dependencies` and `files[].content`.
4. **Dependencies.** Allowed without discussion: `motion`, `clsx`, `tailwind-merge`,
   `@heroicons/react`. Anything else (`@tabler/icons-react`, `lucide-react`, `@radix-ui/*`,
   `three`, …) must be replaced or justified in `docs/TECH_STACK.md` first.
5. **Adapt.**
   - Replace Tabler/Lucide icons with Heroicons (see `icons.md`).
   - Replace raw neutrals (`bg-neutral-100`, `dark:bg-neutral-800`, `bg-white`) with tokens.
   - Replace clickable `<div>`/`<svg>` with `<button type="button">` + `aria-label`.
   - Add keyboard support (Escape for overlays, arrow keys for tab-like widgets).
   - Gate motion with `useReducedMotion()`; shorten durations (UI motion ≤ 250 ms).
   - Type hooks/refs for React 19 (`RefObject<T | null>`).
   - Add a header comment: source URL, licence note, list of adaptations.
6. **Place it** in `src/components/ui/<kebab-name>.tsx`; shared hooks in `src/hooks/`.
7. **Document it** in `docs/UI_RESOURCES.md` (source URL, deps, adaptations).
8. **Verify** `npm run check` and `npm run build`, then exercise it in the browser.

## Licence reminder

Aceternity free components may be used in end products (including this app), modified
and combined. They may **not** be redistributed as a component library, template or
marketplace product. Keep the source header comment.
