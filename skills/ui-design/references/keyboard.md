# Keyboard navigation and shortcuts

Read when adding shortcuts, a command palette, or keyboard navigation in lists and tables, and for every app whose design profile says `Keyboard: power-user`. This reference applies with or without the accessibility flag.

## Levels

| Level | What the app provides |
|---|---|
| `basic` (default) | Everything works with Tab, Enter, Space, Esc and arrow keys inside components (menus, tabs, selects). Esc closes the top overlay. Enter submits forms. No custom shortcuts required. |
| `power-user` | `basic` plus a command palette, navigation sequences, list and table navigation, action shortcuts, a shortcut help overlay and a setting to turn off single-key shortcuts. |

## Shortcut design

- **Scopes:** global (works anywhere), view (works on one page), focused element (works only inside a focused table, list or editor). The innermost scope wins. A view shortcut is removed when the view unmounts.
- **Modifiers:** `Cmd` on macOS, `Ctrl` elsewhere. Detect the platform once; show the right symbol in hints (`⌘K` or `Ctrl K`).
- **Command palette:** `Cmd/Ctrl+K` opens it from anywhere. It lists navigation targets and actions with their shortcuts, supports fuzzy search and remembers recent items. When it closes, focus returns to where it was.
- **Navigation sequences:** two keys in order, for example `g` then `d` for Dashboard. The second key must follow within about 1 second. Show them as "G then D".
- **Single-key actions** (`c` create, `e` edit, `/` focus search) only in view or element scope, never while typing.
- **Lists and tables:** `↑`/`↓` (or `j`/`k`) move the active row, `Enter` opens it, `x` or `Space` toggles selection, `Shift` + arrows extend selection, `Esc` clears selection or closes the detail. One roving focus: the active row has `tabindex="0"`, other rows `-1`.
- **Help overlay:** `?` lists all shortcuts for the current scope, grouped by scope.
- **Forms:** `Cmd/Ctrl+Enter` submits a form whose main field is a textarea.

## Conflicts and safety

- Never override browser and OS shortcuts users rely on: `Cmd/Ctrl` + `C`, `V`, `X`, `Z`, `A`, `F`, `L`, `T`, `W`, `R`, `P`, `S` (unless the app saves), `Q`, number keys, and `Cmd/Ctrl+Shift+T`.
- Ignore key events whose target is editable: `input`, `textarea`, `select`, `[contenteditable]`, and elements with role `textbox`, `combobox` or `searchbox`. Exception: `Esc` and explicitly global modifier shortcuts such as the palette.
- Ignore events during IME composition.
- Match character shortcuts by the produced character (`event.key`), so `?` and `/` work on every keyboard layout. Match `Alt`/`Option` combinations by the physical key (`event.code`), because macOS Option produces special characters.
- Match modifiers exactly: a shortcut without `Shift` does not fire when `Shift` is held.
- No destructive action on a single key; require a modifier or a confirmation.
- Every action reachable by a shortcut is also reachable by pointer and touch.
- `power-user` apps have a setting that turns off single-key shortcuts while modifier shortcuts keep working.

## Discoverability

- Show the shortcut in tooltips ("Create invoice  C") and in menus, right-aligned in `--foreground-tertiary` with `<kbd>` styling: `small`, `--muted` background, the chip radius.
- The command palette shows shortcuts next to each item.
- No shortcut hints on touch devices.

## Implementation

- Shortcuts go through the app's single shortcut registry; `frontend-architecture` owns the registry and its placement.
- Keyboard-initiated actions run without animation, including route changes.

## Verify

- Every shortcut works in its scope and does nothing inside inputs.
- The help overlay lists exactly the registered shortcuts.
- Tab order is logical and focus is always visible.
