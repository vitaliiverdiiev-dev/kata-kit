# Mobile - a web app that feels native

Read when building or reviewing a layout below `md` (768px), navigation, sheets, sticky actions, or touch interaction. Sizes come from [tokens.md](tokens.md).

Design the phone layout first, then adapt it for tablet and desktop. Do not shrink a desktop dashboard.

## App shell

- Viewport: `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">`. Never disable zoom.
- Shell height `100dvh`. Content scrolls in one main scroll container; avoid nested scroll areas.
- Respect safe areas with `env(safe-area-inset-*)`. For fixed bottom elements, put the inset into `bottom` or a `calc()` height, not into extra padding on every child.
- Test the iOS keyboard-open state for every screen with inputs near the bottom.

## Navigation

- Below `md`: a bottom tab bar with at most 5 destinations, single-word labels, outline icons and a filled icon for the active tab. Tabs navigate only; they never run actions. Badges only for information the user must act on.
- From `md`: the same destinations move into the sidebar. The function stays the same across sizes.
- The tab bar stays visible except under a full-screen sheet or dialog.
- Secondary destinations go into a "More" page or the account menu, not a sixth tab.

## Sheets and dialogs

- On mobile, menus and short tasks open as bottom sheets; long or complex flows open as a full-screen page.
- One sheet at a time; never stack sheets.
- A sheet has a visible close button and supports swipe down and the system back gesture. Confirm before closing when it holds unsaved input.
- A resizable sheet shows a grabber (32 x 4, `--border-strong`).
- `overscroll-behavior: contain` inside sheets and dialogs so the page behind does not scroll.
- Sheet enter: translate from the bottom with `--ease-drawer` and `--duration-slow`; exit faster.

## Actions

- A screen's primary action on mobile is a sticky full-width button (48px) above the safe area, or in the top bar for short forms.
- Destructive actions are never the primary filled button.

## Touch

- Press feedback on every tappable element: `active:scale-[0.97]` with `--duration-press` and `--ease-out`, or a background change for rows and list items. Remove the default tap highlight (`-webkit-tap-highlight-color: transparent`) only together with a custom press state.
- Hover styles only under `@media (hover: hover) and (pointer: fine)` (Tailwind `hover:` is already gated this way in v4; custom CSS must be gated by hand).
- Hit areas at least 44px on touch, extended with a pseudo-element when the visual is smaller. Hit areas never overlap.
- `touch-action: manipulation` on controls.
- Do not autofocus inputs on touch devices.

## Inputs

- Font size at least 16px.
- Correct `type`, `inputmode` and `autocomplete` so the right keyboard appears (`inputmode="decimal"` for amounts).
- Labels above the field; errors under it; the submit action stays reachable with the keyboard open.

## Tables and lists

- Tables stay tables by default; card lists only under the three conditions in [dashboard-patterns.md](dashboard-patterns.md#tables-tanstack-table).
- List rows are at least 48px high with a full-row tap target.
- Mini density falls back to Compact on touch devices.

## Checks

Check at 375px (and 320px for overflow), with the keyboard open where inputs exist, in light and dark, according to the visual-check tier in `SKILL.md`.
