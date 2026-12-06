# UI review checklist

Use for a Tier 3 change (new screen or redesign) or a full UI review. For Tier 1 and Tier 2 changes, check only the sections the change touches. This is a review guide, not an artifact to produce for every change. Report findings as: finding, location, impact, recommended fix.

## Design system

- Every color, spacing, radius, shadow, font size, duration and easing comes from a token. No raw hex, no arbitrary values (`p-[13px]`, `text-[15px]`), no inline styles for token values.
- Components come from the design system or the base library (shadcn, UI SDK); custom components have a stated reason.
- The screen follows the app's design profile (density, accessibility level, keyboard level).

## Hierarchy and focus

- The purpose of the screen and the next action are clear within seconds.
- One primary action per view (two at most); other actions are visibly secondary.
- Every element answers a user question or enables an action. Remove one element that does not.
- Squint test: the most important content is the most visible.
- No item from [anti-patterns.md](anti-patterns.md).

## Spacing and layout

- Only values from the spacing scale; page, card, section and stack spacing use the semantic tokens.
- Space inside a group is smaller than space between groups; more space above a heading than below it.
- Pages use the full width; only description text (75ch), form columns (560-640) and single fields (480) are limited.
- Columns and edges align; nothing overflows at 320px.

## Type

- Only the type roles from `tokens.md`; weights 400, 500 and 600 only.
- Hierarchy uses color roles and weight before size.
- Compared numbers use `tabular-nums`, IDs and inline counts do not; one number format per screen.
- Text containers fit the longest locale (Ukrainian); no fixed widths on popups with text.
- Sentence case, no tracked all-caps labels, no decorative monospace.

## Color and theme

- The accent appears only on primary actions, selection, focus, links and the highlighted series.
- Status colors come with text, icon or sign.
- Light and dark both checked; dark mode uses surface steps and rings, not inverted colors or heavy shadows.

## Depth and shape

- Radius by role; nested corners concentric.
- Cards and panels are border-only; shadows only on floating layers.
- Cards only for actionable objects or bounded groups; no nested cards.

## States

- Every interactive component: default, hover, focus-visible, pressed, disabled, loading, error.
- Data views: loading (skeleton with delay and minimum time), empty (no data vs no results), error with Retry.
- Long text truncates with access to the full value; numbers never truncate.

## Motion

- Only `transform` and `opacity` animate (plus color and background for hover). No `transition: all`.
- Durations and easing from the motion tokens; exit faster than enter.
- No animation on frequent actions, table rows, sorting, keyboard actions or data refresh.
- Popovers grow from their trigger; nothing scales from 0.
- Reduced motion keeps short fades and removes movement.

## Tables, forms, charts

- Tables follow the table rules in [dashboard-patterns.md](dashboard-patterns.md): density, header weight 600, alignment, no vertical lines, quiet sorted state, no own border inside a card, sticky header, pinned columns, mobile behavior, states.
- Forms: one column, visible labels, inline errors, first error focused on submit, correct input types.
- Charts: right chart type, 1-3 series, one highlighted series, token colors, no re-animation on filter change.

## Mobile

- Designed for the phone first; follows [mobile.md](mobile.md): tab bar, sheets, sticky action, safe areas, 16px inputs, press feedback.

## Accessibility baseline

- Real buttons and links; labels on inputs; visible focus; readable text contrast; no color-only status; no hover-only actions.
- Full WCAG checks only under the accessibility flag ([accessibility.md](accessibility.md)).

## Keyboard

- `basic` level always works; `power-user` apps follow [keyboard.md](keyboard.md).

## Evidence

- State which screens, widths and themes were actually checked, and how (screenshot, browser, code only).
- Never claim a visual check that was not performed.
