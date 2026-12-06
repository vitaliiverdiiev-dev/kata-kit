# Full accessibility - opt-in

Read **only** when the app's design profile says `Accessibility: WCAG 2.2 AA required` (or a stricter level), or when the user explicitly asks for an accessibility review. Without the flag, the baseline in `SKILL.md` applies and this file is not used.

## Target

WCAG 2.2 level AA for all screens in scope.

## Structure and semantics

- Landmarks: `header`, `nav`, `main`, `footer`; one `h1` per page and a logical heading hierarchy.
- Accessible names for every control; icon-only buttons have `aria-label`.
- Use the primitive library's accessible components (Base UI, Radix, UI SDK) for dialogs, menus, tabs, comboboxes. Do not hand-roll their behavior.
- Tables use real `table` markup with `th` and `scope`, or the grid pattern when cells are interactive.

## Keyboard and focus

- All functionality operable by keyboard alone, in a logical tab order.
- Visible focus indicator (2.4.7). Sticky headers, toolbars and toasts never fully hide the focused element (2.4.11).
- Dialogs trap focus, close on Esc and return focus to the trigger.
- Single-character shortcuts follow WCAG 2.1.4 (see [keyboard.md](keyboard.md)).
- Target size at least 24 x 24 CSS px (2.5.8).

## Color and contrast

- Text contrast at least 4.5:1, large text (24px, or 18.66px bold) at least 3:1. Non-text UI and focus indicators at least 3:1 (1.4.11).
- This overrides the APCA guidance in `tokens.md`: check secondary and tertiary text and raise their lightness contrast where needed, in the design system, for both themes.
- Never use color alone to convey information (1.4.1).
- Support `prefers-contrast: more` with stronger borders and text.

## Dynamic content

- Loading, success and error changes are announced through a polite live region (`role="status"`) or an assertive one for errors that block the task.
- Mark loading regions with `aria-busy="true"`.
- Form errors are associated with fields (`aria-describedby`, `aria-invalid`) and summarized on submit for long forms.

## Motion

- Under `prefers-reduced-motion: reduce`, remove movement and scale; keep short opacity fades.
- Nothing flashes more than 3 times per second. Auto-playing motion longer than 5 seconds has a pause control.

## Text and zoom

- Content works at 200% zoom and with text spacing overrides (1.4.12) without loss.
- Reflow at 320 CSS px without two-dimensional scrolling, except for data tables.

## Verification

1. Run the project's automated checker (axe or equivalent) on changed screens; report results.
2. Keyboard-only walkthrough of each changed flow.
3. Screen-reader spot check (VoiceOver or NVDA) of each changed flow, when available; report when not available.
4. Automated tools never prove compliance; report what was checked manually.

References: https://www.w3.org/TR/WCAG22/ and https://www.w3.org/WAI/ARIA/apg/
