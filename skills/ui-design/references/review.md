# Reviewing a screen

Use for a Tier 3 change (new screen or redesign) or a full UI review. For Tier 1 and Tier 2 changes, check only the sections the change touches. Report each finding as: finding, location, impact, fix. This is a review guide, not an artifact to produce for every change.

Contents: [Run first](#run-first) · [Content](#content) · [Design system](#design-system) · [Hierarchy](#hierarchy-and-layout) · [Type](#type) · [Color](#color-and-depth) · [Shape](#shape) · [Data](#data-display) · [Components and copy](#components-and-copy) · [States](#states) · [Motion](#motion) · [Mobile and keyboard](#mobile-and-keyboard) · [Accessibility](#accessibility) · [Evidence](#evidence) · [The final test](#the-final-test)

## Run first

`node <skill-dir>/scripts/check-ui.mjs <changed paths>` finds the mechanical defects (arbitrary values, raw colors, palette classes, `transition-all`, `ease-in`, heavy weights, `space-*`, `dark:` color overrides). Fix those first; the rest of this list needs judgment.

## Content

- Every element comes from the requirements or the API. Instead of an invented metric, comparison, sparkline, avatar, goal or badge, remove it or ask the PM.
- Instead of a "Welcome back" greeting or a hero banner on a working dashboard, start with the content the user came for.
- Instead of placeholder or sample data in a finished screen, use the real API shape and its real empty state.

## Design system

- Instead of a raw hex, OKLCH or Tailwind palette color (`bg-blue-500`), use a color token.
- Instead of an arbitrary value (`p-[13px]`, `text-[15px]`, `rounded-[10px]`), use the scale; a missing value becomes a design-system token.
- Instead of a hand-built component the design system or shadcn already has, install and adapt that component.
- Instead of an unmodified shadcn default (radius, focus ring, menus, toasts), restyle it through the tokens.
- The screen follows the app's design profile (density, keyboard level, accessibility level).

## Hierarchy and layout

- The purpose of the screen and its next action are clear within seconds. Squint test: the most important content is the most visible.
- Instead of many equal buttons, one primary action per view (two at most); others are secondary or in a menu.
- Instead of rows of identical cards filling the page, give the content a hierarchy; use cards only for objects the user acts on or bounded groups.
- Instead of a card inside a card, use whitespace or a divider inside the outer card.
- Instead of decorative containers around content that whitespace already groups, remove the container.
- Instead of centred content on a data page, align to the left edge of the content area.
- Instead of a max width on the whole page, use the full width and limit only description text, form columns and single fields.
- Spacing: only the scale and the semantic tokens; tight inside a group, wider between groups; more space above a heading than below it. Nothing overflows at 320px.

## Type

- Instead of a second font or decorative monospace, use Inter in its type roles.
- Instead of weights 700-900, use 600 at most; 400, 500 and 600 only.
- Instead of small tracked all-caps labels ("eyebrows"), use a sentence-case `small` label in `--foreground-secondary`.
- Instead of gradient or colored words inside a heading, use `--foreground`.
- Instead of a middle-dot meta string ("Admin · 3 days ago · 12 items"), use a structured layout when the parts mean different things.
- Instead of hierarchy by size alone, use text color, then weight, then size.
- Compared numbers use `tabular-nums`; IDs and inline counts do not. Text containers fit the longest locale (Ukrainian).

## Color and depth

- Instead of the accent on headings, icons, sorted headers and decorations, keep it for primary actions, selection, focus, links and the highlighted series.
- Instead of a colored accent bar on the side of a card or list item, use a status badge or nothing.
- Instead of purple gradients, glows, neon or decorative glass and blur, use flat surfaces and borders.
- Instead of pure black or near-black text, use `--foreground`.
- Instead of a shadow on cards, use a border; shadows only on floating layers.
- Instead of `dark:` color overrides in a component, use tokens that already switch with the theme.
- Instead of a status shown by color alone, add text, an icon or a sign.
- Light and dark both checked; dark uses surface steps and rings, not inverted colors.

## Shape

- Instead of a radius chosen by eye, use the role radius (control 8, card 12, dialog 16).
- Instead of the same radius on a parent and its padded child, use the nested values from the design system (inner = outer - border - padding).
- A table inside a card has no frame or radius of its own.

## Data display

Check against [data-display.md](data-display.md).
- KPI: instead of the "hero metric" template (huge number, tiny label, gradient, decorative sparkline), use label, value and at most one line from the data.
- KPI comparisons: matched period, correct polarity, pp for rates, neutral below the threshold, "-" for missing data.
- Charts: instead of a pie with more than 4 slices, a gauge or 3D, use bars or a table. 1-3 series, one highlighted, token colors, no dots on lines, animation off.
- Tables: density from the design profile, header weight 600, numbers right-aligned with `tabular-nums`, no centred columns, no vertical lines, sticky header, pinned columns when scrolling, "-" for missing cells.
- Instead of an empty table grid with only "No data yet", use one sentence and the primary action.
- Numbers never truncate; negative numbers use `−` (U+2212).

## Components and copy

Check against [copy-and-voice.md](copy-and-voice.md).
- Instead of emoji as icons, use the app's icon set.
- Instead of an arrow (→) on every button, use a verb label.
- Instead of badges with no meaning ("New", "Beta", "Pro"), show a badge only when it changes what the user does.
- Instead of numbered steps (01, 02, 03) for content that is not a sequence, use plain headings.
- Instead of "Submit", "Get started" or "Oops! Something went wrong", name the action and say the cause, the next step and the timing.
- Instead of a placeholder used as the label, use a visible label.

## States

Check against [states-and-feedback.md](states-and-feedback.md).
- Every interactive component: default, hover, focus-visible, pressed, disabled, loading, error.
- Data views: loading (no indicator for 300ms, then a skeleton for at least 500ms), empty (no data and no results differ), error with Retry.
- Instead of `animate-pulse` or a shimmer on things that are not loading, show the content or nothing.
- Long text truncates with access to the full value.

## Motion

- Instead of `transition: all`, list the properties; only `transform` and `opacity` move (color and background for hover and press).
- Instead of `ease-in` on entering elements, use `--ease-out`; exit is faster than enter.
- Instead of fade-and-slide-up on every section on page load, render the page at once.
- Instead of animation on frequent actions, rows, sorting, keyboard actions or data refresh, change instantly.
- Instead of scaling from 0 or bouncy springs, start at 0.95-0.97 with opacity 0; popovers grow from their trigger.
- Instead of scaling a pressed row, change its background.
- Reduced motion keeps short fades and removes movement.

## Mobile and keyboard

- Mobile follows [mobile.md](mobile.md): designed for the phone first, tab bar, sheets with swipe and back, sticky action, safe areas, 16px inputs, press feedback, no sticky hover.
- Keyboard: `basic` always works; `power-user` apps follow [keyboard.md](keyboard.md).

## Accessibility

- Baseline: real buttons and links, labels on inputs, visible focus, readable text contrast, no color-only status, no hover-only actions.
- Full checks only under the accessibility flag ([accessibility.md](accessibility.md)).

## Evidence

- State which screens, widths and themes were actually checked, and how (screenshot, browser, code only), plus the check-ui result.
- Never claim a visual check that was not performed.

## The final test

Would this screen look the same if it were made for a completely different product? If yes, it is generic: make the content and hierarchy come from this product's data and tasks, and get the small details right (nested corners, aligned digits, optical centring). Do not add decoration to make it look specific.
