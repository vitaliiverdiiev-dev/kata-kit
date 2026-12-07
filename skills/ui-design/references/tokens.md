# Design tokens - the KataKit default values

Contents: [Font](#font) · [Type scale](#type-scale) · [Text and surface colors](#text-and-surface-colors-neutral) · [Accent](#accent) · [Status colors](#status-colors) · [Chart and category colors](#chart-and-category-colors) · [Table tokens](#table-tokens) · [Spacing](#spacing) · [Layout sizes](#layout-sizes) · [Density](#density) · [Control sizes](#control-sizes) · [Radius](#radius) · [Elevation](#elevation) · [Motion](#motion) · [Icons](#icons) · [Browser surfaces](#browser-surfaces)

These are the default values for every KataKit dashboard. All work apps share one look and all personal apps share the same look; only the brand accent differs per app. A design system (Punch UI at work, shadcn on UI SDK for personal apps) implements them as CSS custom properties and Tailwind v4 `@theme` tokens; how is described in [design-system-build.md](design-system-build.md). Screens use the tokens, never the raw values. A project changes a value only in its design system and records the reason in its design profile.

**Token names are a contract.** Design systems use the names in this file exactly. When a name changes, the design system keeps the old name as an alias for one minor version.

## Font

- **UI font:** Inter 4, variable, with the optical-size axis (`opsz` 14-32) and `font-optical-sizing: auto`, so text from about 20px (page titles, KPI values) uses the Display shapes. Latin and Cyrillic, including Ukrainian і ї є ґ. No stylistic alternates.
- **Fallback:** the OS system font with a metric-matched fallback face.
- **Weights:** 400 (body, table cells), 500 (labels, controls), 600 (headings, table headers, key numbers). No 700+. Never change weight on hover or selection.
- **Smoothing:** the browser default; no `-webkit-font-smoothing: antialiased`.
- **Numbers:** `tabular-nums` only where numbers are compared vertically or change in place: numeric table columns, KPI values, totals, chart axes, timers. Not on IDs, codes, counts inside text or dates in prose.

## Type scale

Fixed rem steps, no fluid type. Every line height is a whole pixel and comes from a type role; no raw `leading-*` utilities.

| Role | Size / line-height | Weight | Tracking | Use |
|---|---|---|---|---|
| `caption` | 12 / 16 | 400-500 | 0 | meta, timestamps, helper text |
| `small` | 13 / 18 | 400-500 | 0 | secondary text, compact table cells, badges |
| `body` | 14 / 20 from `md`, 15 / 22 below | 400 | 0 | default text, table cells |
| `body-lg` | 16 / 24 | 400 | 0 | touch inputs, reading text |
| `title-sm` | 16 / 24 | 600 | 0 | card and panel titles |
| `title` | 18 / 26 | 600 | -0.01em | section titles |
| `page-title` | 24 / 30 | 600 | -0.015em | one per page |
| `metric` | 28 / 34 | 600 | -0.02em | KPI values |
| `metric-lg` | 36 / 40 | 600 | -0.02em | one hero KPI per page at most |

- Inputs are at least 16px on touch devices (iOS zooms on smaller inputs).
- Headings: `text-wrap: balance`. Paragraphs: `text-wrap: pretty`, reading width 60-65ch.

## Text and surface colors (neutral)

Neutrals have very low chroma and lean toward hue 262.

| Token | Light | Dark | Role |
|---|---|---|---|
| `--background` | `oklch(0.985 0.003 262)` | `oklch(0.165 0.006 262)` | app canvas |
| `--surface` | `oklch(1 0 0)` | `oklch(0.195 0.007 262)` | cards, tables, panels |
| `--surface-chrome` | `oklch(1 0 0)` | `oklch(0.18 0.007 262)` | sidebar, top bar, toolbars |
| `--popover` | `oklch(1 0 0)` | `oklch(0.225 0.008 262)` | menus, popovers, dialogs, sheets |
| `--inverse` | `oklch(0.22 0.014 262)` | `oklch(0.95 0.004 262)` | tooltips, the bulk-action bar |
| `--inverse-foreground` | `oklch(0.985 0.003 262)` | `oklch(0.165 0.006 262)` | text on `--inverse` |
| `--overlay` | `oklch(0.22 0.014 262 / 0.24)` | `oklch(0 0 0 / 0.5)` | dialog and sheet backdrop |
| `--muted` | `oklch(0.955 0.005 262)` | `oklch(0.235 0.008 262)` | component rest background |
| `--muted-hover` | `oklch(0.935 0.006 262)` | `oklch(0.265 0.009 262)` | hover |
| `--muted-pressed` | `oklch(0.915 0.007 262)` | `oklch(0.295 0.01 262)` | pressed, selected |
| `--border` | `oklch(0.915 0.005 262)` | `oklch(1 0 0 / 0.08)` | dividers, card edges |
| `--input` | `oklch(0.865 0.007 262)` | `oklch(1 0 0 / 0.16)` | interactive borders |
| `--border-strong` | `oklch(0.76 0.01 262)` | `oklch(1 0 0 / 0.28)` | emphasized edges |
| `--foreground` | `oklch(0.22 0.014 262)` | `oklch(0.95 0.004 262)` | primary text |
| `--foreground-secondary` | `oklch(0.47 0.014 262)` | `oklch(0.75 0.01 262)` | secondary text |
| `--foreground-tertiary` | `oklch(0.57 0.012 262)` | `oklch(0.63 0.01 262)` | meta, placeholders, shortcut hints, disabled |

Never pure black or pure white text.

## Accent

One accent per app, set by one token; everything else derives from it.

| Token | Light | Dark |
|---|---|---|
| `--brand` | `oklch(0.53 0.2 265)` | `oklch(0.66 0.17 265)` |
| `--brand-foreground` | `oklch(0.99 0 0)` | `oklch(0.16 0.01 265)` |
| `--brand-hover` | `oklch(from var(--brand) calc(l - 0.04) c h)` | `oklch(from var(--brand) calc(l + 0.04) c h)` |
| `--brand-pressed` | `oklch(from var(--brand) calc(l - 0.08) c h)` | `oklch(from var(--brand) calc(l + 0.08) c h)` |
| `--brand-subtle` | `oklch(from var(--brand) 0.96 0.03 h)` | `oklch(from var(--brand) 0.28 0.05 h)` |
| `--ring` | `var(--brand)` | `oklch(from var(--brand) calc(l + 0.08) calc(c * 0.8) h)` |

- The accent covers a few percent of a screen: the primary action, selection, focus, links and the highlighted chart series. Not headings, icons or decoration.
- One or two filled buttons per view; other actions use secondary or ghost variants.
- A very dark brand color (for example a navy logo color) is not used as the UI accent directly; pick a lighter accent of the same hue for interactive elements.

## Status colors

Each status has `solid`, `solid-foreground`, `subtle` (background), `subtle-foreground` (text on subtle) and `border`.

| Status | Light solid | Dark solid | Subtle bg light / dark | Text on subtle light / dark |
|---|---|---|---|---|
| success | `oklch(0.53 0.14 152)` | `oklch(0.72 0.15 152)` | `oklch(0.96 0.03 152)` / `oklch(0.27 0.05 152)` | `oklch(0.45 0.12 152)` / `oklch(0.82 0.12 152)` |
| warning | `oklch(0.75 0.15 75)` | `oklch(0.8 0.14 80)` | `oklch(0.97 0.04 85)` / `oklch(0.29 0.05 75)` | `oklch(0.48 0.11 60)` / `oklch(0.85 0.12 80)` |
| danger | `oklch(0.56 0.2 25)` | `oklch(0.68 0.18 22)` | `oklch(0.96 0.025 20)` / `oklch(0.28 0.06 22)` | `oklch(0.5 0.18 25)` / `oklch(0.82 0.1 20)` |
| info | `oklch(0.55 0.13 240)` | `oklch(0.72 0.12 240)` | `oklch(0.96 0.025 240)` / `oklch(0.27 0.05 240)` | `oklch(0.47 0.12 240)` / `oklch(0.82 0.09 240)` |

- Warning solid uses dark text (`--foreground` light value), not white.
- Status is never shown by color alone: pair it with a label, icon or sign.
- Toasts and alerts derive from the status tokens; they need no tokens of their own.

## Chart and category colors

The default chart palette is chosen for a calm, medium-saturation look in both themes (decided Dec 2026, option E4). Chart-1 is the highlighted series.

| Token | Light | Dark |
|---|---|---|
| `--chart-1` | `oklch(0.6 0.15 258)` | `oklch(0.68 0.14 258)` |
| `--chart-2` | `oklch(0.7 0.11 190)` | `oklch(0.76 0.1 190)` |
| `--chart-3` | `oklch(0.78 0.13 75)` | `oklch(0.82 0.12 75)` |
| `--chart-4` | `oklch(0.67 0.15 25)` | `oklch(0.73 0.14 25)` |
| `--chart-5` | `oklch(0.6 0.14 295)` | `oklch(0.68 0.13 295)` |
| `--chart-muted` | `oklch(0.82 0.01 262)` | `oklch(0.4 0.01 262)` |

- **Sequential** (one measure from low to high, for example a heatmap): `--chart-1` hue in 5 steps from L 0.93 to L 0.45 in light mode; reversed lightness in dark mode.
- **Diverging** (below and above a midpoint): `--chart-4` hue, a neutral midpoint (`--muted`), `--chart-1` hue.
- The accessible chart palette is a separate, user-switchable set in [accessibility.md](accessibility.md).

**Category colors** for tags and user-chosen labels: 12 named sets, each with a background, `-foreground` and `-border` token (`--category-blue`, `--category-blue-foreground`, `--category-blue-border`).

| Pattern | Light | Dark |
|---|---|---|
| background | `oklch(0.96 0.03 h)` | `oklch(0.27 0.05 h)` |
| foreground | `oklch(0.47 0.12 h)` | `oklch(0.82 0.1 h)` |
| border | `oklch(0.87 0.06 h)` | `oklch(0.4 0.07 h)` |

Hues: blue 240, green 152, teal 185, amber 80, red 25, purple 305, pink 350, orange 50, indigo 275, cyan 215, lime 130. `gray` uses `--muted`, `--foreground-secondary` and an `--input`-like border. A category color is a label, never a status.

## Table tokens

| Token | Light | Dark | Use |
|---|---|---|---|
| `--table-stripe` | `oklch(0.98 0.004 262)` | `oklch(0.218 0.007 262)` | optional zebra rows |
| `--table-computed` | `oklch(0.98 0.03 95)` | `oklch(0.24 0.03 85)` | computed or read-only cells, when the product marks them |
| `--table-total` | `oklch(0.975 0.004 262)` | `oklch(0.215 0.007 262)` | totals row |

## Spacing

Base unit 4px. **Allowed values:** 4, 8, 12, 16, 20, 24, 32, 40, 48, 64. 2px only inside the design system for optical nudges.

| Relationship | Value |
|---|---|
| Icon to its label | 8 (6 inside small controls) |
| Label to its input | 8 |
| Items inside a group | 8-12 |
| Field to field | 16 |
| Space above a section heading | 32, with 12 below it |

Semantic layout tokens (`--space-*`, used through Tailwind spacing names):

| Token | Below `md` | `md` and up |
|---|---|---|
| `--space-page` (page gutter) | 16 | 24 |
| `--space-card` (card and panel padding) | 16 | 16 |
| `--space-dialog` (dialog and sheet padding) | 20 | 24 |
| `--space-section` (between toolbar, KPI row, table and other page blocks) | 16 | 16 |
| `--space-stack` (between cards in a row or column) | 16 | 16 |

## Layout sizes

| Item | Value |
|---|---|
| Breakpoints | Tailwind defaults: `sm` 640, `md` 768, `lg` 1024, `xl` 1280, `2xl` 1536. "Mobile" means below `md`. |
| Page width | full width of the content area for every page type; no max width |
| Description and help text | max 75ch |
| Form column | 560-640, one column |
| Single field in a wide section | max 480 |
| Sidebar | 248 expanded, 64 collapsed |
| Top bar | 56 |
| Mobile tab bar | 56 plus `env(safe-area-inset-bottom)` |
| App shell height | `100dvh`, never `100vh` |

## Density

Density sets table rows only; it does not change toolbar, form or page controls. Never mix densities inside one table.

| Token | Compact | Default | Comfortable |
|---|---|---|---|
| Table row height (header row equal) | 32 | 40 | 48 |
| Cell padding x | 8 | 12 | 16 |
| Cell text | `small` 13 | `body` 14 | `body` 14 |
| Control inside a row (inline edit, row button) | 24 | 28 | 32 |
| Icon in cell | 14 | 16 | 16 |

- Default is 40. Compact 32 is common when the PM asks for more rows per screen; it is a normal option.
- On touch devices (`pointer: coarse`) Compact falls back to Default.
- The product sets the density per table. A user density switch is opt-in per table; when on, each user's choice is saved per table.

## Control sizes

Sizes switch by pointer type, not by screen width.

| Item | Fine pointer | Touch (`pointer: coarse`) |
|---|---|---|
| Button, input, select, tabs, segmented control: `sm` / `md` (default) / `lg` | 32 / 36 / 40 | 44 for all sizes |
| Icon button | square, the same height as the controls next to it | 44 |
| Sticky primary action on mobile | - | 48, full width |
| Checkbox, radio | 16 visual, label shares the hit area | 16 visual, 44 hit area |
| Switch | 20 x 36 | 20 x 36, 44 hit area |

- On touch, only small items inside dense rows may look smaller than 44; they get a 44 hit area from a pseudo-element, and hit areas never overlap.
- A control's height is set from its token; padding plus line height plus borders fit inside it. When they do not fit, reduce the padding, never the line height.

## Radius

| Token | Value | Use |
|---|---|---|
| `--radius-control` | 8 | buttons, inputs, selects, segmented tracks, tabs |
| `--radius-card` | 12 | cards, panels, popovers, menus, toasts |
| `--radius-dialog` | 16 | dialogs, sheet top corners |
| `--radius-pill` | 9999 | badges, avatars, switches only |

**Nested radius:** inner = outer - border - padding, never below 2. When the padding is equal to or larger than the outer radius, the inner element keeps its own role radius (the shapes no longer read as one). Standard nestings, computed in the design system:

| Nesting | Calculation | Inner radius |
|---|---|---|
| Menu item in a popover (border 1, padding 3) | 12 - 1 - 3 | 8 |
| Segmented control thumb (track padding 2) | 8 - 2 | 6 |
| Chip inside an input (border 1, padding 3) | 8 - 1 - 3 | 4 |
| Table or list edge to edge in a card (border 1) | clipped by the card | 11 |
| Chart, image or panel inside a padded card (padding 16) | 16 ≥ 12 | own role radius |

A child never has a larger radius than its parent. A table inside a card has no frame or radius of its own.

## Elevation

Borders show structure; shadows show elevation. Cards, panels and tables are border-only. Light mode uses low-alpha shadows tinted toward the background hue; dark mode uses surface steps and a faint light ring, with shadows only on overlays.

| Token | Light | Dark |
|---|---|---|
| `--shadow-control` | `0 1px 2px oklch(0.22 0.02 262 / 0.06)` | `none` |
| `--shadow-raised` | `0 1px 2px oklch(0.22 0.02 262 / 0.06), 0 2px 8px oklch(0.22 0.02 262 / 0.04)` | `inset 0 0 0 1px oklch(1 0 0 / 0.06)` |
| `--shadow-overlay` | `0 2px 4px oklch(0.22 0.02 262 / 0.04), 0 8px 24px oklch(0.22 0.02 262 / 0.08), 0 24px 48px oklch(0.22 0.02 262 / 0.1)` | `inset 0 0 0 1px oklch(1 0 0 / 0.08), 0 16px 48px oklch(0 0 0 / 0.5)` |

- `--shadow-raised` is for raised elements that are not overlays (a sticky bulk-action bar, a dragged row), never for cards.
- Images and avatars get a 1px outline: `oklch(0 0 0 / 0.1)` light, `oklch(1 0 0 / 0.1)` dark.
- One z-index scale: base 0, sticky 10, header 20, overlay 30, modal 40, popover 50, tooltip 60, toast 70. Popups rendered in the top layer need none.

## Motion

| Token | Value | Use |
|---|---|---|
| `--ease-out` | `cubic-bezier(0.23, 1, 0.32, 1)` | entering elements, hover, press, popovers |
| `--ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` | an element moving between two on-screen places |
| `--ease-drawer` | `cubic-bezier(0.32, 0.72, 0, 1)` | sheets and drawers |
| `--duration-press` | 120ms | press, hover color |
| `--duration-fast` | 150ms | tooltips, small popovers, menus |
| `--duration-base` | 200ms | dropdown content, tab indicator, accordions |
| `--duration-slow` | 260ms | dialogs |
| `--duration-sheet` | 400ms | full-height sheets and drawers |

- Exit is about 0.75x of enter. A swiped sheet exits with the swipe's velocity, and nothing animates during the swipe itself.
- `linear` only for progress and spinners.

## Icons

- One icon set per app (lucide with shadcn by default), one stroke width app-wide (1.75).
- 16px next to 13-14px text, 20px next to 16px text, 24px standalone.
- Outline by default; filled only for an active state.
- Icons use `currentColor`; decorative icons use `--foreground-secondary`.

## Browser surfaces

- `::selection` background `--brand-subtle`, text `--foreground`.
- `caret-color: var(--brand)` on inputs.
- Thin, neutral scrollbars from `--border-strong`.
- Focus ring: 2px `--ring`, 2px offset (inset 2px inside tables and menus), drawn so it follows the radius.
- `color-scheme: light dark` on `html`. The `html` background is `--surface-chrome` in each theme (iOS Safari tints its bars from it), plus `<meta name="theme-color">` per `prefers-color-scheme` for other browsers.
- Links: underline on hover with `text-underline-offset: 3px`.
