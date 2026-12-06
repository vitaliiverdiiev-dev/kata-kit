# Keyboard navigation and shortcuts

Read when adding shortcuts, a command palette, or keyboard navigation in lists and tables, and for every app whose design profile says `Keyboard: power-user`. This reference applies with or without the accessibility flag.

## Levels

| Level | What the app provides |
|---|---|
| `basic` (default) | Everything works with Tab, Enter, Space, Esc and arrow keys inside components (menus, tabs, selects). Esc closes the top overlay. Enter submits forms. No custom shortcuts required. |
| `power-user` | `basic` plus a command palette, navigation sequences, list and table navigation, action shortcuts and a shortcut help overlay. |

## Shortcut design

- **Scopes:** global (works anywhere), view (works on one page), focused element (works only inside a focused table, list or editor). The innermost scope wins. A view shortcut is removed when the view unmounts.
- **Modifiers:** `Cmd` on macOS, `Ctrl` elsewhere. Detect the platform once; show the right symbol in hints (`⌘K` or `Ctrl K`).
- **Command palette:** `Cmd/Ctrl+K` opens it from anywhere. It lists navigation targets and actions with their shortcuts, supports fuzzy search, and remembers recent items.
- **Navigation sequences:** two keys pressed in order, for example `g` then `d` for Dashboard, `g` then `s` for Settings. The second key must follow within about 1 second.
- **Single-key actions** (`c` create, `e` edit, `/` focus search) only in view or element scope, never while typing.
- **Lists and tables:** `↑`/`↓` (or `j`/`k`) move the active row, `Enter` opens it, `x` or `Space` toggles selection, `Shift` + arrows extend selection, `Esc` clears selection or closes the detail. Use one roving focus: the active row has `tabindex="0"`, other rows `-1`.
- **Help overlay:** `?` opens a list of all shortcuts for the current scope, grouped by scope.

## Conflicts and safety

- Never override browser and OS shortcuts users rely on: `Cmd/Ctrl` + `C`, `V`, `X`, `Z`, `A`, `F`, `L`, `T`, `W`, `R`, `P`, `S` (unless the app saves), `Q`, number keys, and `Cmd/Ctrl+Shift+T`.
- Ignore key events whose target is editable: `input`, `textarea`, `select`, `[contenteditable]`, and elements with role `textbox`, `combobox` or `searchbox`. Exception: `Esc` and explicitly global `Cmd/Ctrl` shortcuts such as the palette.
- Ignore events during IME composition (`event.isComposing` or key code 229).
- Match modifiers exactly: a shortcut without `Shift` does not fire when `Shift` is held.
- Do not trigger destructive actions with a single key; require a modifier or a confirmation.
- Every action reachable by a shortcut is also reachable by pointer and touch.

## Discoverability

- Show the shortcut in tooltips ("Create invoice  C") and in menus, right-aligned in `--foreground-tertiary` using `<kbd>` styling: `small`, `--muted` background, `--radius-item`.
- The command palette shows shortcuts next to each item.
- Do not show shortcut hints on touch devices.

## Implementation

- Shortcuts go through the app's single shortcut registry; `frontend-architecture` owns the registry and its placement.
- Keyboard-initiated actions run without animation (see Motion in `SKILL.md`).
- Under the accessibility flag, single-character shortcuts must also meet WCAG 2.1.4: they can be turned off or remapped, or are active only when the relevant component has focus.

## Verify

- Every shortcut works in its scope and does nothing inside inputs.
- The help overlay lists exactly the registered shortcuts.
- Tab order is logical and focus is always visible.
