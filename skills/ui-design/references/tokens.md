# Design tokens - the KataKit default values

These are the default values for every KataKit app and dashboard. All work apps share one look and flow, and all personal apps share the same look; only the brand accent differs per app. A design system (Punch UI at work, shadcn on UI SDK for personal apps) implements these values as CSS custom properties and Tailwind v4 `@theme` tokens. Screens use the tokens, never the raw values. A project changes a value only through its design system, and records the reason in its design profile.

**Token names are a contract.** Design systems use the names in this file exactly. When a name changes here, the design system keeps the old name as an alias for one minor version, so apps can migrate without a forced codemod.

OKLCH values are tuned starting points. Adjust a value in the design system after a visual check, never in a screen.

## Font

- **UI font:** Inter (variable, Latin and Cyrillic including Ukrainian і ї є ґ). Install `@fontsource-variable/inter`; the family name is `'Inter Variable'`. Users are on macOS and Windows, so the app ships its own font instead of the OS font.
- **Fallback:** the OS system font, with a metric-matched fallback face to avoid layout shift.
- **Weights:** only 400 (body, table cells), 500 (labels, controls) and 600 (headings, table headers, key numbers). No 700+ in product UI. Never change weight on hover or selection.
- **Smoothing:** the browser default. Do not set `-webkit-font-smoothing: antialiased` or `-moz-osx-font-smoothing: grayscale`; on macOS they make body text and button labels look thin.

**Optical metric shift (standard):** Inter 4 is 96.88% ascent and 24.22% descent, which puts text slightly above centre in controls. The design system moves 2% from ascent to descent on every Inter face, and the fallback face moves by the same scaled amount. Result: lowercase text is centred in controls and capitals sit about 1px above centre. 4% was tried and makes capitals and digits look high. Because the Fontsource CSS cannot take overrides, the design system declares its own `@font-face` rules for the Inter files.

```css
@font-face {
  font-family: 'Inter Variable';
  src: url('<inter-latin-wght-normal.woff2>') format('woff2-variations');
  font-weight: 100 900;
  font-display: swap;
  ascent-override: 94.88%;
  descent-override: 26.22%;
  line-gap-override: 0%;
  /* one rule per subset, with the Fontsource unicode-range */
}

@font-face {
  font-family: 'Inter Fallback';
  src: local('Arial'), local('ArialMT');
  size-adjust: 107.12%;
  ascent-override: 88.57%;
  descent-override: 24.48%;
  line-gap-override: 0%;
}

@theme {
  --font-sans: 'Inter Variable', 'Inter Fallback', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, 'Noto Sans', sans-serif;
}
```

- **Font files ship with the design system.** The design system's build copies the woff2 files into its package and rewrites every `url()` to a path relative to the built CSS (for example `./fonts/inter-latin-wght-normal.woff2`). A missing font does not raise an error: the browser silently falls back to Arial. So:
  - The design system's build fails when its built CSS contains `node_modules` in a `url()`, or a `url()` whose file is missing from the package.
  - Before a release, install the packed package (`pnpm pack`, then add the `.tgz` to an app), not a local link, and check that every font request returns 200 and the faces carry the metric overrides.
  - In automated font checks, call `document.fonts.load()` before `document.fonts.check()`: `check()` returns false while any matching subset is still unloaded, even when the visible text already uses the font.
- The metrics are for Inter 4. Recheck them when the Inter major version changes.
- Preload only the two first-paint files: the latin and cyrillic `wght-normal` woff2 files. With Vite, import them with `?url` so the preload URL matches the hashed file.
- Fontsource subsets: digits are in the latin subset; the hryvnia sign ₴ is in cyrillic-ext.
- Inter digits are proportional by default. Apply `tabular-nums` only where numbers are compared vertically or change in place: numeric table columns, KPI values, totals, chart axes, timers. Do not apply it to IDs, codes, counts inside text ("0 / 2") or dates in prose.
- Changing the font is a global change: try a candidate on 2 real screens (a table and a form), with one capture before and one after, before rolling it out.

## Type scale

Fixed rem steps; no fluid type inside apps. Define each role once in the design system as `@utility type-<role>`, unless the project's `tailwind-merge` configuration registers custom `text-*` sizes. No custom utility name may start with `text-` (or another Tailwind prefix) unless `tailwind-merge` knows it: `cn()` drops an unregistered `text-*` class when a text color class follows it, so it looks applied in the source but never renders.

- Every line height is a whole pixel and comes from a type role. No raw `leading-*` utilities (`leading-snug` at 14px gives 19.25px lines, which push every control below a label off the pixel grid).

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

- Inputs are at least 16px on touch devices (iOS zooms on smaller inputs).
- Hierarchy order: text color role first, weight second, size last.
- Headings: `text-wrap: balance`. Paragraphs: `text-wrap: pretty`. Reading width 60-65ch.
- Labels are sentence case. No tracked all-caps labels. Monospace only for real code and machine IDs.

## Text and surface colors (neutral)

Neutrals have very low chroma and lean toward the accent hue (default hue 262). This gives the "not cold, not warm" temperature.

| Token | Light | Dark | Role |
|---|---|---|---|
| `--background` | `oklch(0.985 0.003 262)` | `oklch(0.165 0.006 262)` | app canvas |
| `--surface` | `oklch(1 0 0)` | `oklch(0.195 0.007 262)` | cards, tables, panels |
| `--surface-chrome` | `oklch(1 0 0)` | `oklch(0.18 0.007 262)` | sidebar, top bar, toolbars; in light mode white, separated from the canvas by `--border` |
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
| success | `oklch(0.53 0.14 152)` | `oklch(0.72 0.15 152)` | `oklch(0.96 0.03 152)` / `oklch(0.27 0.05 152)` | `oklch(0.45 0.12 152)` / `oklch(0.82 0.12 152)` |
| warning | `oklch(0.75 0.15 75)` | `oklch(0.8 0.14 80)` | `oklch(0.97 0.04 85)` / `oklch(0.29 0.05 75)` | `oklch(0.48 0.11 60)` / `oklch(0.85 0.12 80)` |
| danger | `oklch(0.56 0.2 25)` | `oklch(0.68 0.18 22)` | `oklch(0.96 0.025 20)` / `oklch(0.28 0.06 22)` | `oklch(0.5 0.18 25)` / `oklch(0.82 0.1 20)` |
| info | `oklch(0.55 0.13 240)` | `oklch(0.72 0.12 240)` | `oklch(0.96 0.025 240)` / `oklch(0.27 0.05 240)` | `oklch(0.47 0.12 240)` / `oklch(0.82 0.09 240)` |

- Every light-mode solid status color except warning gives white text at least 4.5:1. Warning solid uses dark text (`--foreground` light value), not white.
- Status is never shown by color alone: pair it with a label, icon or sign.
- Toast colors derive from the status tokens (subtle background, border, solid icon); toasts need no tokens of their own.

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

**Category colors** for tags, labels and user-chosen colors: 12 named sets, each with a background, `-foreground` and `-border` token (`--category-blue`, `--category-blue-foreground`, `--category-blue-border`).

| Pattern | Light | Dark |
|---|---|---|
| background | `oklch(0.96 0.03 h)` | `oklch(0.27 0.05 h)` |
| foreground | `oklch(0.47 0.12 h)` | `oklch(0.82 0.1 h)` |
| border | `oklch(0.87 0.06 h)` | `oklch(0.4 0.07 h)` |

Hues: blue 240, green 152, teal 185, amber 80, red 25, purple 305, pink 350, orange 50, indigo 275, cyan 215, lime 130. `gray` uses the neutral `--muted` background, `--foreground-secondary` text and an `--input`-like border. A category color is a label, never a status: status uses the status tokens.

## Table tokens

| Token | Light | Dark | Use |
|---|---|---|---|
| `--table-stripe` | `oklch(0.98 0.004 262)` | `oklch(0.218 0.007 262)` | optional zebra rows |
| `--table-computed` | `oklch(0.98 0.03 95)` | `oklch(0.24 0.03 85)` | computed or read-only cells, when the product marks them |

A sorted column has no token: it shows the sort arrow and `--foreground` header text, without a fill.

## Spacing

Base unit 4px. **Allowed values:** 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96. 2px only for optical nudges (icon alignment, hairline offsets). No arbitrary values such as `p-[13px]`.

| Relationship | Value |
|---|---|
| Icon to its label | 8 (6 inside small controls) |
| Label to its input | 8 |
| Items inside a group | 8-12 |
| Field to field | 16-20 |
| Card to card, panel to panel | 16 mobile, 24 from `md` |
| Section to section | 24 mobile, 32 from `md` |
| Space above a heading | larger than the space below it (for example 32 above, 12 below) |

Semantic layout tokens (implemented as `--space-*` and used through Tailwind `spacing-*` names):

| Token | Below `md` | `md` | `lg` and up |
|---|---|---|---|
| `--space-page` (page gutter) | 16 | 24 | 32 |
| `--space-card` (card and panel padding) | 16 | 20 | 20 |
| `--space-dialog` (dialog and sheet padding) | 20 | 24 | 24 |
| `--space-section` (between page sections) | 24 | 32 | 32 |
| `--space-stack` (between cards and blocks) | 16 | 24 | 24 |

Card padding below 16 reads cramped; 24 and more reads airy on data screens. Do not go outside these values in product screens.

## Layout sizes

| Item | Value |
|---|---|
| Breakpoints | Tailwind defaults: `sm` 640, `md` 768, `lg` 1024, `xl` 1280, `2xl` 1536. "Mobile" means below `md`. |
| Page width | full width of the content area for every page type, including settings; no max width |
| Description and help text | max 75ch |
| Form column | 560-640, one column |
| Single field in a wide section | max 480 |
| Sidebar | 248 expanded, 64 collapsed |
| Top bar | 56 |
| Mobile tab bar | 56 plus `env(safe-area-inset-bottom)` |
| App shell height | `100dvh`, never `100vh` |

## Density

Density sets table rows only. It does not change toolbar, form or page control sizes. Never mix densities inside one table.

| Token | Comfortable (default) | Compact | Mini (only when the product requires it) |
|---|---|---|---|
| Table row height | 48 | 40 | 32 |
| Table cell padding x | 16 | 12 | 8 |
| Table cell text | `body` 14 | `body` 14 | `small` 13 |
| Control inside a row (inline edit, row button) | 32 | 28 | 24 |
| Icon in cell | 16 | 16 | 14 |

- On touch devices (`pointer: coarse`) Mini falls back to Compact.
- The table header row has the same height as body rows.
- The product sets the density per table. A user density switch is opt-in per table (for example a `densitySwitch` table config flag). When it is on, each user's choice is saved per table. When it is off, the configured density wins over any saved choice.

## Control sizes

Sizes switch by pointer type, not by screen width: a tablet with a mouse gets desktop sizes, a touch laptop gets touch sizes.

| Item | Fine pointer (mouse, trackpad) | Touch (`pointer: coarse`) |
|---|---|---|
| Button, input, select, tabs, segmented control: `sm` / `md` (default) / `lg` | 32 / 36 / 40 | 44 for all sizes |
| Icon button | square, the same size as the controls next to it | 44 |
| Sticky primary action on mobile | - | 48, full width |
| Checkbox, radio | 16 visual, label shares the hit area | 16 visual, 44 hit area |
| Switch | 20 x 36 | 20 x 36, 44 hit area |

- On touch, controls are 44 visually. Only small items inside dense rows (checkbox, row icon button) may look smaller; they get a 44 hit area from a pseudo-element, and hit areas never overlap.
- The sizes form one set: when one size changes in the design system, all sizes change with it.
- A control's height is set explicitly from its token, and its vertical padding plus line height plus borders fits inside that height. When they do not fit, reduce the padding, never the line height.

## Optical alignment

- Digits and initials in round elements (count badges, stepper circles, avatar initials) sit 0.5px high in even-sized circles because the baseline snaps to whole pixels. Wrap them in an inner span with the design system's `optical-center` utility (`display: block; translate: 0 0.5px`). `text-box: trim-both cap alphabetic` does not fix it.
- An icon next to one line of text is centred on the capital height, not on the line box. With the metric shift above, the design system's `optical-cap` utility (`translate: 0 -1px`) does this for alert and inline status icons.
- These utilities live only in the design system. Screens never add their own pixel nudges.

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

Borders show structure; shadows show elevation above the page. Cards, panels and tables on the page are border-only, with no shadow. Shadows are for things that float: popovers, menus, dialogs, sheets, toasts, and a dragged item. Light mode uses very low-alpha shadows tinted toward the background hue. Dark mode uses surface lightness steps and a faint light ring; shadows only for overlays.

| Token | Light | Dark |
|---|---|---|
| `--shadow-control` | `0 1px 2px oklch(0.22 0.02 262 / 0.04)` | `none` |
| `--shadow-raised` | `0 1px 2px oklch(0.22 0.02 262 / 0.04), 0 2px 8px oklch(0.22 0.02 262 / 0.035)` | `inset 0 0 0 1px oklch(1 0 0 / 0.06)` |
| `--shadow-overlay` | `0 2px 4px oklch(0.22 0.02 262 / 0.04), 0 8px 24px oklch(0.22 0.02 262 / 0.08), 0 24px 48px oklch(0.22 0.02 262 / 0.1)` | `inset 0 0 0 1px oklch(1 0 0 / 0.08), 0 16px 48px oklch(0 0 0 / 0.5)` |

- `--shadow-raised` is for raised elements that are not overlays (a sticky bulk-action bar, a dragged row), never for cards.
- Never animate layered shadows; animate opacity of a pseudo-element if a lift effect is needed.
- Images and avatars get a 1px outline: `oklch(0 0 0 / 0.1)` light, `oklch(1 0 0 / 0.1)` dark.
- One z-index scale in the design system: base 0, sticky 10, header 20, overlay 30, modal 40, popover 50, tooltip 60, toast 70. Popovers, selects and tooltips sit above modals, so a select inside a dialog opens on top. With UI SDK, popups render in the top layer and need no z-index.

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
- `color-scheme: light dark` on `html`, and `<meta name="theme-color">` matching `--surface-chrome` for each theme (one meta tag per `prefers-color-scheme`).
- Links: underline on hover with `text-underline-offset: 3px`.
