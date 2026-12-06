# Design tokens - the KataKit default values

These are the default values for every KataKit app and dashboard. A design system (Punch UI at work, shadcn on UI SDK for personal apps) implements them as CSS custom properties and Tailwind v4 `@theme` tokens. Screens use the tokens, never the raw values. A project changes a value only through its design system, and records the reason in its design profile.

OKLCH values are tuned starting points. Adjust a value in the design system after a visual check, never in a screen.

## Font

- **UI font:** Onest (variable, weights 100-900, Latin and Cyrillic including Ukrainian і ї є ґ). Install `@fontsource-variable/onest`; the family name is `'Onest Variable'`.
- **Fallback:** the OS system font. Do not use Inter or Geist.
- **Weights:** only 400 (body), 500 (labels, controls, table headers) and 600 (headings, key numbers). No 700+ in product UI. Never change weight on hover or selection.

```css
@font-face {
  font-family: 'Onest Fallback';
  src: local('Arial'), local('ArialMT');
  size-adjust: 104.7%;
  ascent-override: 92.7%;
  descent-override: 29.1%;
  line-gap-override: 0%;
}

@theme {
  --font-sans: 'Onest Variable', 'Onest Fallback', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, 'Noto Sans', sans-serif;
}
```

- Preload only the two first-paint files: the latin and cyrillic `wght-normal` woff2 files. With Vite, import them with `?url` so the preload URL matches the hashed file.
- Fontsource subsets: digits are in the latin subset; the hryvnia sign ₴ is in cyrillic-ext.
- Onest digits are proportional by default. Apply `tabular-nums` to every compared number: table cells, KPI values, chart axes, totals.
- Body text: `-webkit-font-smoothing: antialiased`.

## Type scale

Fixed rem steps; no fluid type inside apps. Define each role once in the design system as `@utility type-<role>`, unless the project's `tailwind-merge` configuration registers custom `text-*` sizes (an unregistered `text-*` size can be dropped by `cn()` as a color conflict).

| Role | Size / line-height | Weight | Tracking | Use |
|---|---|---|---|---|
| `caption` | 12 / 16 | 400-500 | 0.01em | meta, timestamps, helper text |
| `small` | 13 / 18 | 400-500 | 0 | secondary text, Mini density cells, badges |
| `body` | 14 / 20 from `md`, 15 / 22 below | 400 | 0 | default text, Comfortable and Compact cells |
| `body-lg` | 16 / 24 | 400 | 0 | mobile inputs, reading text |
| `title-sm` | 16 / 24 | 600 | 0 | card and panel titles |
| `title` | 18 / 26 | 600 | -0.01em | section titles |
| `page-title` | 24 / 30 | 600 | -0.015em | one per page |
| `metric` | 28 / 34 | 600 | -0.02em | KPI values |
| `metric-lg` | 36 / 40 | 600 | -0.02em | one hero KPI per page at most |

- Inputs are at least 16px below `md` (iOS zooms on smaller inputs).
- Hierarchy order: text color role first, weight second, size last.
- Headings: `text-wrap: balance`. Paragraphs: `text-wrap: pretty`. Reading width 60-65ch.
- Labels are sentence case. No tracked all-caps labels. Monospace only for real code and machine IDs.

## Text and surface colors (neutral)

Neutrals have very low chroma and lean toward the accent hue (default hue 262). This gives the "not cold, not warm" temperature.

| Token | Light | Dark | Role |
|---|---|---|---|
| `--background` | `oklch(0.985 0.003 262)` | `oklch(0.165 0.006 262)` | app canvas |
| `--surface` | `oklch(1 0 0)` | `oklch(0.195 0.007 262)` | cards, tables, panels |
| `--surface-chrome` | `oklch(0.972 0.004 262)` | `oklch(0.18 0.007 262)` | sidebar, toolbars (second neutral layer) |
| `--popover` | `oklch(1 0 0)` | `oklch(0.225 0.008 262)` | menus, popovers, dialogs, sheets |
| `--muted` | `oklch(0.955 0.005 262)` | `oklch(0.235 0.008 262)` | component rest background |
| `--muted-hover` | `oklch(0.935 0.006 262)` | `oklch(0.265 0.009 262)` | hover |
| `--muted-pressed` | `oklch(0.915 0.007 262)` | `oklch(0.295 0.01 262)` | pressed, selected |
| `--border` | `oklch(0.915 0.005 262)` | `oklch(1 0 0 / 0.08)` | dividers, card edges |
| `--input` | `oklch(0.865 0.007 262)` | `oklch(1 0 0 / 0.16)` | interactive borders |
| `--border-strong` | `oklch(0.76 0.01 262)` | `oklch(1 0 0 / 0.28)` | emphasized edges |
| `--foreground` | `oklch(0.22 0.014 262)` | `oklch(0.95 0.004 262)` | primary text |
| `--foreground-secondary` | `oklch(0.47 0.014 262)` | `oklch(0.75 0.01 262)` | secondary text |
| `--foreground-tertiary` | `oklch(0.6 0.012 262)` | `oklch(0.6 0.01 262)` | meta, placeholders, disabled |

- Primary text targets about APCA Lc 90 on its surface, secondary text about Lc 60. Decorative borders and tertiary meta are not held to strict ratios. Under the WCAG flag, `accessibility.md` sets the contrast rules instead.
- Never pure black or pure white text. Text, borders and shadows lean toward the background hue.

## Accent

One accent per app, set by one token. Everything else derives from it.

| Token | Light | Dark |
|---|---|---|
| `--brand` | `oklch(0.53 0.2 265)` | `oklch(0.66 0.17 265)` |
| `--brand-foreground` | `oklch(0.99 0 0)` | `oklch(0.16 0.01 265)` |
| `--brand-hover` | `oklch(from var(--brand) calc(l - 0.04) c h)` | `oklch(from var(--brand) calc(l + 0.04) c h)` |
| `--brand-pressed` | `oklch(from var(--brand) calc(l - 0.08) c h)` | `oklch(from var(--brand) calc(l + 0.08) c h)` |
| `--brand-subtle` | `oklch(from var(--brand) 0.96 0.03 h)` | `oklch(from var(--brand) 0.28 0.05 h)` |
| `--ring` | `var(--brand)` | `oklch(from var(--brand) calc(l + 0.08) calc(c * 0.8) h)` |

- The accent covers a few percent of a screen: the primary action, selection, focus, links and the highlighted chart series. Not headings, not icons, not decoration.
- One or two prominent (filled) buttons per view. Other actions use secondary or ghost variants.
- Never one color for two meanings (for example, link color on text that is not a link).

## Status colors

Each status has `solid`, `solid-foreground`, `subtle` (background), `subtle-foreground` (text on subtle) and `border`. Solid values are listed; derive subtle and border with the same lightness and chroma pattern as the accent.

| Status | Light solid | Dark solid | Subtle bg light / dark | Text on subtle light / dark |
|---|---|---|---|---|
| success | `oklch(0.55 0.14 152)` | `oklch(0.72 0.15 152)` | `oklch(0.96 0.03 152)` / `oklch(0.27 0.05 152)` | `oklch(0.45 0.12 152)` / `oklch(0.82 0.12 152)` |
| warning | `oklch(0.75 0.15 75)` | `oklch(0.8 0.14 80)` | `oklch(0.97 0.04 85)` / `oklch(0.29 0.05 75)` | `oklch(0.48 0.11 60)` / `oklch(0.85 0.12 80)` |
| danger | `oklch(0.56 0.2 25)` | `oklch(0.68 0.18 22)` | `oklch(0.96 0.025 20)` / `oklch(0.28 0.06 22)` | `oklch(0.5 0.18 25)` / `oklch(0.82 0.1 20)` |
| info | `oklch(0.56 0.13 240)` | `oklch(0.72 0.12 240)` | `oklch(0.96 0.025 240)` / `oklch(0.27 0.05 240)` | `oklch(0.47 0.12 240)` / `oklch(0.82 0.09 240)` |

- Warning solid uses dark text (`--foreground` light value), not white.
- Status is never shown by color alone: pair it with a label, icon or sign.

## Chart and category colors

Categorical series use fixed lightness and chroma with even hue steps, so no series shouts.

| Token | Light | Dark |
|---|---|---|
| `--chart-1` | `var(--brand)` | `var(--brand)` |
| `--chart-2` | `oklch(0.62 0.12 195)` | `oklch(0.74 0.1 195)` |
| `--chart-3` | `oklch(0.64 0.13 150)` | `oklch(0.75 0.11 150)` |
| `--chart-4` | `oklch(0.72 0.13 75)` | `oklch(0.8 0.11 75)` |
| `--chart-5` | `oklch(0.6 0.15 15)` | `oklch(0.72 0.12 15)` |
| `--chart-muted` | `oklch(0.82 0.01 262)` | `oklch(0.4 0.01 262)` |

Category badges (tags, labels) reuse the same hues with the status `subtle` pattern.

## Spacing

Base unit 4px. **Allowed values:** 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96. 2px only for optical nudges (icon alignment, hairline offsets). No arbitrary values such as `p-[13px]`.

| Relationship | Value |
|---|---|
| Icon to its label | 8 (6 inside small controls) |
| Label to its input | 8 |
| Items inside a group | 8-12 |
| Field to field | 16-20 |
| Card to card, panel to panel | 16 mobile, 24 from `md` |
| Section to section | 32 mobile, 48 from `lg` |
| Space above a heading | larger than the space below it (for example 32 above, 12 below) |

Semantic layout tokens (implemented as `--space-*` and used through Tailwind `spacing-*` names):

| Token | Below `md` | `md` | `lg` and up |
|---|---|---|---|
| `--space-page` (page gutter) | 16 | 24 | 32 |
| `--space-card` (card and panel padding) | 16 | 20 | 24 |
| `--space-dialog` (dialog and sheet padding) | 20 | 24 | 24 |
| `--space-section` (between page sections) | 32 | 40 | 48 |
| `--space-stack` (between cards and blocks) | 16 | 24 | 24 |

Card padding below 16 reads cramped. Do not go below the table for Comfortable and Compact density.

## Layout sizes

| Item | Value |
|---|---|
| Breakpoints | Tailwind defaults: `sm` 640, `md` 768, `lg` 1024, `xl` 1280, `2xl` 1536. "Mobile" means below `md`. |
| Data page max width | 1440 |
| Overview or settings page max width | 1200 |
| Form column | 560-640, one column |
| Sidebar | 248 expanded, 64 collapsed |
| Top bar | 56 |
| Mobile tab bar | 56 plus `env(safe-area-inset-bottom)` |
| App shell height | `100dvh`, never `100vh` |

## Density

Density is one setting per view or per user, applied through tokens. Never mix densities inside one table or form.

| Token | Comfortable (default) | Compact | Mini (only when the product requires it) |
|---|---|---|---|
| Table row height | 48 | 40 | 32 |
| Table cell padding x | 16 | 12 | 8 |
| Table cell text | `body` 14 | `body` 14 | `small` 13 |
| Control height (desktop) | 40 | 36 | 32 |
| Icon in cell | 16 | 16 | 14 |

- On touch devices (`pointer: coarse`) Mini falls back to Compact, and controls keep a 44px hit area.
- The table header row has the same height as body rows.

## Control sizes

| Item | Value |
|---|---|
| Button, input, select, tabs, segmented control (desktop) | 40 (Comfortable), from the density table otherwise |
| Same controls below `md` | 44 |
| Sticky primary action on mobile | 48, full width |
| Icon button | visual 32-36, hit area 44 on touch (pseudo-element), at least 24 on desktop |
| Checkbox, radio | 16 visual, label shares the hit area |
| Switch | 20 x 36 |

Heights move together as one set: when one control height changes, all change.

## Radius

| Token | Value | Use |
|---|---|---|
| `--radius-item` | 6 | menu items, chips inside inputs, table row selection |
| `--radius-control` | 10 | buttons, inputs, selects, tabs |
| `--radius-card` | 14 | cards, panels, popovers, toasts |
| `--radius-dialog` | 20 | dialogs, sheet top corners |
| `--radius-pill` | 9999 | badges, avatars, switches only |

Nested corners are concentric: inner radius = outer radius - padding, never below 0. A child never has a larger radius than its parent.

## Elevation

Shadows show elevation; borders show structure. Light mode uses layered, low-alpha shadows tinted toward the background hue. Dark mode uses surface lightness steps and a faint light ring; shadows only for overlays.

| Token | Light | Dark |
|---|---|---|
| `--shadow-control` | `0 1px 2px oklch(0.22 0.02 262 / 0.06)` | `none` |
| `--shadow-raised` | `0 1px 2px oklch(0.22 0.02 262 / 0.04), 0 4px 12px oklch(0.22 0.02 262 / 0.06)` | `inset 0 0 0 1px oklch(1 0 0 / 0.06)` |
| `--shadow-overlay` | `0 2px 4px oklch(0.22 0.02 262 / 0.04), 0 8px 24px oklch(0.22 0.02 262 / 0.08), 0 24px 48px oklch(0.22 0.02 262 / 0.1)` | `inset 0 0 0 1px oklch(1 0 0 / 0.08), 0 16px 48px oklch(0 0 0 / 0.5)` |

- Light mode: a card uses either `--border` or `--shadow-raised`, not both at full strength.
- Never animate layered shadows; animate opacity of a pseudo-element if a lift effect is needed.
- Images and avatars get a 1px outline: `oklch(0 0 0 / 0.1)` light, `oklch(1 0 0 / 0.1)` dark.
- One z-index scale in the design system: base 0, sticky 10, dropdown 20, overlay 30, modal 40, toast 50. With UI SDK, popups render in the top layer and need no z-index.

## Motion

CSS and Tailwind only. No Motion (Framer Motion), GSAP or JavaScript spring libraries.

| Token | Value | Use |
|---|---|---|
| `--ease-out` | `cubic-bezier(0.23, 1, 0.32, 1)` | anything entering, hover, press, popovers |
| `--ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` | an element moving from one on-screen place to another (tab indicator) |
| `--ease-drawer` | `cubic-bezier(0.32, 0.72, 0, 1)` | sheets and drawers |
| `--duration-press` | 120ms | press, hover color |
| `--duration-fast` | 150ms | tooltips, small popovers, menus |
| `--duration-base` | 200ms | dropdown content, tab indicator, accordions |
| `--duration-slow` | 260ms | dialogs, sheets, page transitions |

- Exit duration is about 0.75x of the enter duration.
- Never `ease-in` for UI, never `linear` except for progress and spinners.
- Rules for what to animate are in `SKILL.md` (Motion) and `dashboard-patterns.md`.

## Icons

- One icon set per app (lucide with shadcn by default). One stroke width app-wide (default 1.75).
- 16px next to 13-14px text, 20px next to 16px text, 24px standalone.
- Outline icons by default; filled only for an active state (for example the selected tab).
- Icons use `currentColor`. Decorative icons use `--foreground-secondary`.

## Browser surfaces

- `::selection` background `--brand-subtle`, text `--foreground`.
- `caret-color: var(--brand)` on inputs.
- Thin, neutral scrollbars from `--border-strong`.
- Focus ring: 2px `--ring`, 2px offset (inset 2px inside tables and menus). Drawn with `outline` or `box-shadow` so it follows the radius.
- `color-scheme: light dark` on `html`, and `<meta name="theme-color">` matching `--background` for each theme.
- Links: underline on hover with `text-underline-offset: 3px`.
