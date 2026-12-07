# Accessibility - on request only

Read only when one of these is true:

- the design profile says `Accessibility: accessible-colors setting` (section 1 applies), or
- the design profile says `Accessibility: WCAG 2.2 AA required` or stricter (sections 1 and 2 apply), or
- the user asks for an accessibility review or for colors for low-vision or color-blind users.

Without one of these, the baseline in `SKILL.md` applies, the default palettes stay as they are, and this file is not used.

## 1. Accessible colors - a user setting

The default palettes are chosen for beauty. Accessible colors are an alternative token set that the user switches on; they never replace the default for everyone.

- **Setting:** "Accessible colors" in the app's appearance settings, next to the theme. Store it with the theme preference. Also offer it when the OS reports `prefers-contrast: more`, but do not switch automatically.
- **Mechanism:** one attribute on the root (`data-colors="accessible"`) that overrides token values only. Components do not change; no component reads the setting.
- **What changes:**
  - Chart palette: the color-blind-safe set below, ordered so neighbours differ in lightness as well as hue.
  - `--foreground-secondary` and `--foreground-tertiary`: raised to at least 4.5:1 on their surfaces.
  - `--border` for inputs and controls: raised to at least 3:1 against the surface.
  - Status colors: darker text variants with at least 4.5:1.
  - Charts add a second channel: line dash patterns or direct labels for each series.
- **Accessible chart palette (light):**

  | Slot | Hex | OKLCH |
  |---|---|---|
  | 1 | `#0075c4` | `oklch(0.55 0.15 248)` |
  | 2 | `#d37812` | `oklch(0.66 0.15 60)` |
  | 3 | `#005b57` | `oklch(0.42 0.08 190)` |
  | 4 | `#d64651` | `oklch(0.6 0.18 20)` |
  | 5 | `#8a3d9a` | `oklch(0.5 0.16 320)` |

  Dark theme: raise lightness by about 0.1 and verify again. Verify any change with a color-blindness simulation (protanopia, deuteranopia, tritanopia) and with lightness alone (grayscale); adjacent slots must stay distinguishable in all of them.

## 2. WCAG 2.2 AA

### Structure and semantics

- Landmarks: `header`, `nav`, `main`, `footer`; one `h1` per page and a logical heading hierarchy.
- An accessible name for every control; icon-only buttons have `aria-label`.
- Use the primitive library's accessible components (Base UI, Radix, UI SDK) for dialogs, menus, tabs and comboboxes. Do not hand-roll their behavior.
- Tables use real `table` markup with `th` and `scope`, or the grid pattern when cells are interactive.
- Charts have a text alternative: a short summary and access to the data as a table.

### Keyboard and focus

- Everything works with the keyboard alone, in a logical tab order.
- A visible focus indicator (2.4.7). Sticky headers, toolbars and toasts never fully hide the focused element (2.4.11).
- Dialogs trap focus, close on Esc and return focus to the trigger.
- Single-key shortcuts can be turned off (2.1.4); [keyboard.md](keyboard.md) already requires this setting for `power-user` apps.
- Targets at least 24 x 24 CSS px (2.5.8).
- Every drag action has a single-pointer alternative, for example move up and down buttons or a "Move to" menu (2.5.7).

### Color and contrast

- Text at least 4.5:1; large text (24px, or 18.66px at weight 600 or more) at least 3:1. Non-text UI and focus indicators at least 3:1 (1.4.11).
- Switch the accessible-colors values on by default for this app, and keep the setting so users can turn them off.
- Never color alone (1.4.1).

### Forms

- Errors are tied to fields (`aria-describedby`, `aria-invalid`) and summarised on submit for long forms.
- Do not ask for information the user already entered in the same process; prefill it or offer to select it (3.3.7).
- Sign-in does not require a cognitive test: allow password managers and paste, and offer a non-memory alternative to puzzles (3.3.8).

### Dynamic content

- Loading, success and error changes are announced through a polite live region (`role="status"`), or an assertive one for errors that block the task.
- Mark loading regions with `aria-busy="true"`.

### Motion

- Under `prefers-reduced-motion: reduce`, remove movement and scale; keep short opacity fades.
- Nothing flashes more than 3 times per second. Motion that runs longer than 5 seconds has a pause control.

### Text and zoom

- Content works at 200% zoom and with text-spacing overrides (1.4.12).
- Reflow at 320 CSS px without two-dimensional scrolling, except for data tables.

## Verification

1. Run the project's automated checker (axe or equivalent) on the changed screens and report the results.
2. Walk through each changed flow with the keyboard only.
3. Spot-check each changed flow with a screen reader (VoiceOver or NVDA) when one is available; report when it is not.
4. For color changes: run the simulations from section 1 and report the contrast ratios.
5. Automated tools never prove compliance; report what was checked manually.

References: https://www.w3.org/TR/WCAG22/ and https://www.w3.org/WAI/ARIA/apg/
