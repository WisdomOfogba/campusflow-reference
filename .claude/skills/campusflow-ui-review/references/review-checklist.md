# CampusFlow UI review checklist

## Design system
Review against the **active direction**: the student's approved `docs/MY_DESIGN.md` if present (Customisation Challenge), otherwise `docs/DESIGN_GUIDELINES.md`. Don't flag a deliberate, approved personal style as a defect just because it differs from the reference app.
- [ ] Only tokens (`bg-surface`, `text-foreground`, `border-border`, …), no raw hex or neutral classes.
- [ ] Any accent below 4.5:1 (for example the default highlight yellow) is never used for text or as the sole state indicator.
- [ ] Typography follows the active direction (default: `font-display` only for titles, greetings and large numerals; everything else `font-sans`).
- [ ] Sentence case; no ALL-CAPS labels; copy names user actions plainly ("Add task", not "Submit").
- [ ] Spacing follows the scale in `docs/DESIGN_GUIDELINES.md`; consistent radii per hierarchy level.
- [ ] Icons are Heroicons at the correct size/variant for context; no emoji icons.
- [ ] Aceternity-derived components carry their source header and use Heroicons.

## Layout & responsiveness
- [ ] Works at 375 / 768 / 1280 px without horizontal scroll or clipped text.
- [ ] Navigation pattern matches breakpoint (sidebar ≥ md, compact/bottom nav on mobile, per guidelines).
- [ ] Long task titles, course names and empty lists handled (truncate/wrap/empty state).
- [ ] Touch targets ≥ 44×44 px on mobile.

## Accessibility
- [ ] Semantic landmarks (`header`, `nav`, `main`), one `h1`, ordered headings.
- [ ] Every interactive element is a `button`/`a`/form control — no clickable `div`.
- [ ] Icon-only buttons have `aria-label`; decorative icons `aria-hidden`.
- [ ] Visible `focus-visible` styling on everything focusable; logical tab order.
- [ ] Dialogs: `role="dialog"`, labelled, Escape closes, focus moves in and returns.
- [ ] Text contrast ≥ 4.5:1 (3:1 for large text and UI boundaries) in light and dark.
- [ ] Status changes (task completed, filter applied) announced or visibly confirmed.
- [ ] Form fields have labels, correct `type`, and helpful error text.

## Motion
- [ ] Motion responds to user action or orients once; no decorative loops on work surfaces.
- [ ] `prefers-reduced-motion` respected (verify by emulation).
- [ ] UI transitions ≤ 250 ms; no layout shift on load.

## Quality
- [ ] No console errors or hydration warnings in the browser.
- [ ] Images use `next/image` with meaningful `alt` (or `alt=""` if decorative).
- [ ] Only assets listed in `docs/ASSET_MANIFEST.md` are used; no inspiration images in UI.
