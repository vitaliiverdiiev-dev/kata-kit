# Building the design system

Read only when editing the design system itself (Punch UI, or the shadcn theme of a personal app): fonts, token wiring, utilities, primitives. App screens never need this file. Values come from [tokens.md](tokens.md). Check every library mechanism below against the current documentation of the installed version (Context7) before you implement it.

Contents: [Font files](#font-files) · [Font metrics](#font-metric-shift) · [Shipping fonts](#shipping-fonts) · [Type utilities](#type-utilities) · [Nested radius](#nested-radius) · [Optical alignment](#optical-alignment) · [Theme wiring](#theme-wiring) · [Palettes](#palettes) · [Verification](#verification)

## Font files

- Use the Inter files that carry both the weight and the optical-size axes (Fontsource `inter` *opsz* variants, family `'Inter Variable'`), and set `font-optical-sizing: auto` on `html`. The weight-only files have no `opsz` axis, so titles and KPI values would render with the 14px shapes.
- Do not enable stylistic alternates (`cv*`, `ss*`); the decision is stock Inter shapes.
- Preload only the two first-paint files (latin and cyrillic). With Vite, import them with `?url` so the preload URL matches the hashed file.
- Subsets: digits are in latin; the hryvnia sign ₴ is in cyrillic-ext.

## Font metric shift

Inter 4 is 96.88% ascent and 24.22% descent, which puts text slightly above centre in controls. The design system moves 2% from ascent to descent on every Inter face and moves the fallback face by the same scaled amount, so lowercase text is centred in controls and capitals sit about 1px above centre. 4% was tried and makes capitals and digits look high.

```css
@font-face {
  font-family: 'Inter Variable';
  src: url('<inter-latin-opsz-normal.woff2>') format('woff2-variations');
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

- The Fontsource CSS cannot take overrides, so the design system declares its own `@font-face` rules for the font files.
- The overrides were measured on the weight-only files. Re-measure them once on the opsz files before release (rendered ink measurement, see Verification), and again when Inter's major version changes.

## Shipping fonts

A missing font raises no error: the browser silently falls back to Arial.

- The design system's build copies the woff2 files into its package and rewrites every `url()` to a path relative to the built CSS.
- The build fails when the built CSS contains `node_modules` in a `url()`, or a `url()` whose file is missing from the package.
- Before a release, install the packed package (`pnpm pack`, then add the `.tgz` to an app), not a local link, and check that every font request returns 200 and the faces carry the overrides.
- In automated font checks, call `document.fonts.load()` before `document.fonts.check()`; `check()` returns false while any matching subset is unloaded.
- Changing the font is a global change: try it on 2 real screens (a table and a form) with one capture before and one after.

## Type utilities

- Define each type role once (`@utility type-<role>`), with size, line height, weight and tracking together.
- No custom utility name may start with `text-` (or another Tailwind prefix) unless the project's `tailwind-merge` configuration registers it. `cn()` drops an unregistered `text-*` class when a text color class follows it, so it looks applied in the source but never renders.
- No raw `leading-*` in components: a fractional line height (for example 14px x 1.375 = 19.25px) pushes every control below it off the pixel grid.

## Nested radius

Implement the nesting table from [tokens.md](tokens.md#radius) as derived tokens, so screens never compute a radius:

```css
:root {
  --radius-menu-item: calc(var(--radius-card) - 4px);
  --radius-thumb: calc(var(--radius-control) - 2px);
  --radius-chip: calc(var(--radius-control) - 4px);
}
```

- The subtracted amount is border plus padding: popover and input 1 + 3, segmented track 0 + 2. Popovers and menus use padding 3 and border 1 so their items land on 8, the control radius.
- When a component changes its padding, recompute its inner radius in the same change.
- A card that holds a table or list edge to edge clips its content (`overflow: clip`) instead of giving the content its own radius.

## Optical alignment

- Digits and initials in round elements (count badges, stepper circles, avatar initials) sit 0.5px high in even-sized circles. Wrap them in an inner span with the `optical-center` utility (`display: block; translate: 0 0.5px`).
- An icon next to one line of text is centred on the capital height, not on the line box: the `optical-cap` utility (`translate: 0 -1px`) does this for alert and inline status icons.
- These utilities exist only in the design system; screens never add their own pixel nudges.

## Theme wiring

- **Hover:** Tailwind v4's `hover:` variant applies only where the device can hover (`(hover: hover)`); it does not test for a fine pointer. If hybrid touch laptops show sticky hover states, define a custom hover variant that also requires `(pointer: fine)`, and use it everywhere.
- **Motion tokens:** easing tokens in the `--ease-*` theme namespace become utilities; durations have no theme namespace in Tailwind v4, so components consume them through an arbitrary-property form or a design-system utility. Verify the exact syntax in the current Tailwind documentation.
- **Press:** a `press` utility holds the button press scale (0.97) with `--duration-press` and `--ease-out`, so screens never write an arbitrary scale.
- **Reduced motion:** under `prefers-reduced-motion: reduce`, disable movement in components and in View Transition pseudo-elements; keep short opacity fades.
- **Popups:** use the primitive library's open and close state attributes and transform-origin variable for enter and exit; prefer transitions over keyframes so animations can be interrupted.
- **Sheets:** use the primitive library's drawer (Base UI Drawer with shadcn's Base UI default); its swipe variables drive the exit duration.
- **Theme switch:** no transitions while the theme changes.

## Palettes

- The default chart and category palettes are chosen for appearance. Do not lower their saturation for accessibility.
- The accessible palette ([accessibility.md](accessibility.md)) is a second token set applied by a root attribute when the user turns the setting on.

## Verification

- Optical alignment of primitives (button and field text, badge digits, alert icons) is checked once, in the design system, by an automated rendered-pixel (ink) measurement at DPR 2. Screenshots and DOM metrics miss 0.5-1.5px errors. App screens reuse the primitives and do not repeat this check.
- Every token is checked in both themes on a reference page (Storybook) before release.
