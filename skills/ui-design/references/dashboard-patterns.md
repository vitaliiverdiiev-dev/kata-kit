# Dashboard patterns

Read when building or reviewing a dashboard page, a table, a KPI area, a chart, a form, filters, or loading, empty and error states. All sizes and colors come from [tokens.md](tokens.md).

## Page anatomy

1. Page title (`page-title`) with at most one primary action on the right. Name the page by its content ("Payouts", "Accounts"), not with filler ("Welcome back").
2. Optional filter bar directly under the title.
3. KPI row (3-5 values) when the page has key numbers.
4. One main view: a table, or a wide chart (at least two-thirds of the width, 280-360px high) followed by its detail table.
5. Secondary panels below or in a narrower column.

- Vary the grid rhythm: compact KPIs above one wide view. Do not fill a page with rows of identical cards.
- Use a card only for an object you act on or a clearly bounded group. Plain sections with a heading and whitespace otherwise. Never a card inside a card.
- Pages use the full content width, settings pages included. Only description text (75ch) and single form fields (480) get a max width.
- Every element answers a user question or enables an action. Remove the rest.
- A toolbar uses one control style: all bordered or all filled, not a mix.

## KPI values

- Structure: label (`small`, secondary color), value (`metric`, weight 600, `tabular-nums`), comparison line (`caption`): delta with sign and arrow plus an explicit period, for example "+12.4% vs last 30 days".
- Every metric declares polarity: higher-is-better or lower-is-better. For lower-is-better metrics (churn, cost, latency) a decrease is shown as positive.
- Delta color uses status `subtle-foreground` colors and is always paired with sign and arrow.
- Sparkline only when the trend is the point: 32-40px high, 1.5px stroke, optional 10% area fill, no axes, no grid, no animation. Never as decoration.
- One number format per screen: `Intl.NumberFormat` with the user's locale; compact notation (`1.2M`) only for values above 10 000 in KPIs and axes, never in tables where values are compared.
- Do not tween numbers on refresh. A value that changes may crossfade (150ms at most).

## Tables (TanStack Table)

Tables are the main component of the user's dashboards. They follow the design system's table component; these are the rules it implements.

**Layout and type**
- Row height, cell padding and text size come from the density setting (Comfortable 48, Compact 40, Mini 32; switch rules in `tokens.md`). Header row height equals body row height.
- Header text: the cell text size, weight 600, `--foreground`, sentence case, no fill or a `--muted` fill. Body cells weight 400. The weight difference is what separates the header from the rows.
- Text columns left-aligned. Numeric columns right-aligned with `tabular-nums` and a fixed decimal count per column. Dates, IDs and phone numbers left-aligned without `tabular-nums`. Header alignment matches its column. Never center a column.
- Show a unit once in the header ("Amount, ₴"), not in every cell.
- Dividers: 1px `--border` horizontal lines by default. Zebra stripes (`--table-stripe`) are an optional table setting when the product requires them; they must still read correctly with hover, selected and disabled rows. No vertical lines: a column resize handle is visible only while the header is hovered or a column is being resized.
- A table inside a card has no border or radius of its own; the card is its container. A table directly on the page canvas gets `--surface`, `--border` and `--radius-card`.
- Hover: every data row gets a hover background, instant (no transition), so the eye can follow a row across wide tables. A row that opens a detail view also gets a pointer cursor and keyboard focus.
- Selected row: `--brand-subtle` background.
- Sorted column: the sort arrow and `--foreground` header text. No fill and no accent color.

**Content**
- The first column is the human-readable identifier.
- Truncate long text with an ellipsis and show the full value on hover (tooltip or `title`). Text containers need `min-w-0`. Never truncate numbers.
- Long code values (paths, URLs, keys) break only at separators (`/`, `.`, `,`) through `<wbr>` or one value per line, never in the middle of a word.
- Multi-line cells only for genuinely long content; then align the row to the top.
- Status cells use a badge with text, not a colored dot alone.

**Behavior**
- Sticky header always. Sticky first column when the table scrolls horizontally. Pinned cells get an opaque `--surface` background and a 1px edge shadow on the scroll side (TanStack `column.getIsPinned()`, `getStart('left')`, `getAfter('right')`).
- Sorting: indicator next to the header text, without shifting alignment.
- Selection: checkbox column; checkboxes visible on hover on desktop and always on touch. A bulk-action bar appears only after at least one row is selected, fixed to the bottom of the table viewport.
- Inline row actions only when there are 1-2; otherwise a row menu.
- Column sizing: `columnResizeMode: 'onEnd'` by default.
- Persist sorting, column visibility, order and sizing per user, with "Reset to default".
- Above about 300 rows, virtualize (TanStack Virtual) or paginate. Below that, render all rows.
- Filters, sort, page and tab are stored in the URL (frontend-architecture owns the mechanics).

**Mobile**
- The table stays a table by default: horizontal scroll, sticky first column, low-priority columns hidden by breakpoint through column visibility.
- Convert to a card list only when all three hold: rows are independent records (people, orders, tickets), a row has about 5 or fewer meaningful fields, and users do not compare values across rows or sort by columns. A card shows the title field, 2-3 key fields and status, and opens the detail on tap.

**States**
- Loading: skeleton rows with the real row height and column count.
- Empty, no data yet: replace the whole grid (headers included) with one sentence on what will appear here and the primary action, for example "Authorizations appear here after the account owner uses your link." with "Generate link". Never only "No data yet".
- Empty, no results: keep the headers, show the active filters and a "Clear filters" action. The toolbar uses the same name, "Clear filters".
- Error: an inline message inside the table body with "Retry"; the header and filters stay visible.

## Charts (shadcn charts, Recharts v3)

- Use only when the shape of the data matters. For exact lookup use a table.
- Chart type: trend over time is a line or area; comparison across categories is a bar (horizontal when labels are long); part of a whole with 2-4 parts is a stacked bar; a value against a target is a KPI with a progress meter. No pie with more than 4 slices, no gauges, no 3D.
- Series: 1-3, at most 5. Beyond that, use small multiples or a table. Highlight the series that matters with `--chart-1`; others use the remaining chart colors or `--chart-muted`.
- Colors through `ChartConfig` with `color: 'var(--chart-1)'` and `fill="var(--color-<key>)"`. Never hardcoded colors.
- `<CartesianGrid vertical={false} />`, axes with `tickLine={false} axisLine={false}`, short `tickFormatter` with compact numbers. Bars start at zero, `radius={4}`.
- Tooltip with `ChartTooltipContent`; legend only with 2 or more series.
- Always give `ChartContainer` a height (`min-h-*` or `aspect-*`).
- Initial animation off or at most 300ms; no re-animation when filters change.

## Forms

- One column, 560-640px wide. Related short fields (for example city and postal code) may share a row on desktop only.
- Labels above fields, always visible. A placeholder is an example, never the label.
- Help text under the field in `caption`. Errors under the field in danger text, with an icon, replacing the help text.
- Validate on blur and on submit, not on every keystroke. On submit, focus the first invalid field.
- Correct `type`, `inputmode`, `autocomplete`; `spellcheck="false"` for emails, codes and IDs. Never block paste. Trim values.
- Toggles and switches in settings apply immediately. Other forms save with one primary button at the end; Cancel is secondary.
- The submit button keeps its label and shows a spinner while pending; double submission is prevented.
- Warn before leaving a form with unsaved changes.
- Destructive actions: prefer an Undo window (toast with "Undo", about 5-8 seconds) for reversible actions; a confirm dialog only for irreversible ones, with the action named on the button ("Delete 3 accounts").

## Filters and search

- Filter bar: search field first, then the most used 2-4 filters as controls, then "More filters". Active filters are visible as removable chips with "Clear all".
- Search filters as the user types, debounced about 250ms.
- Never show "no results" before the request finished.

## Loading, empty, error

- Under about 1 second: no indicator.
- Skeletons mirror the final layout exactly. Show them after a 150-300ms delay and keep them for at least 300-500ms to avoid flicker. Static or a slow, subtle pulse; no fast shimmer.
- A single small module may use a spinner instead of a skeleton.
- Longer than about 10 seconds: a progress indicator with status text.
- Empty states invite an action. Error messages say what happened and how to fix it, without apology, and offer Retry when it can help.
- Never leave a container blank.

## Optimistic updates and Undo

- When success is likely (toggle, rename, reorder, archive), update the UI immediately, roll back on error with a short error toast, and refetch when the request settles.
- Use the app's shared optimistic-mutation hook; never write rollback logic per screen. `frontend-architecture` defines the hook and where it lives.

## Alerts

- Structure: icon, title or text, optional action. The icon is centred on the first line's capital height (`optical-cap`), not on the line box.
- An action goes in the alert's action slot (shadcn `AlertAction` placed in the grid): on wide screens it is the last column, inside a one-line-high box, so any button height centres on the first line; on a phone it moves under the text. Never a flex row with a button inside the description.
- One-line alerts have no empty rows; the grid has only the rows it fills.

## Toasts

- Bottom right on desktop, bottom center above the tab bar on mobile. Maximum 3 visible.
- Success toasts are short and confirm the action with its name ("Payout scheduled"). Errors stay until dismissed when they need action.
- Copy-to-clipboard success is an inline check on the button, not a toast.

## Copy

- Buttons start with a verb and name the result ("Create invoice", not "Submit"). The same action keeps its name through the flow ("Publish" leads to "Published").
- Sentence case everywhere. No exclamation marks. No "Oops".
- Errors: what happened, then what to do. Empty states: what will appear, then the action.
- Numbers: non-breaking space between number and unit (`10 MB`, `12 450 ₴`). Use the ellipsis character `…` for loading labels and for menu items that open a further step.
- Translated text: popovers, menus, buttons and dialogs that hold text have no fixed width (use `min-w-*` and `max-w-*`). Check every new popup with the longest locale (Ukrainian) before handoff.
