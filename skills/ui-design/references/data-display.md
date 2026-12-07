# Data display - KPI values, charts, tables, formatting

Read before building or reviewing a KPI row, a chart, a table or any formatted number or date. Values come from [tokens.md](tokens.md). Rules describe behavior; look up the current API of the installed library version (Context7) before writing code.

Contents: [KPI values](#kpi-values) · [Charts](#charts) · [Tables](#tables) · [Formatting](#formatting)

## KPI values

**Default look (decided Dec 2026):** a plain card with a label, the value, and at most one text line under it. No sparkline, progress bar, ring or icon unless the prompt or the PM asks for it.

- Label: `small`, `--foreground-secondary`. Value: `metric`, weight 600, `tabular-nums`.
- The line under the value appears only when the data has something for it: a comparison, a count ("3 payouts") or a deadline ("Fix by Dec 9"). A card with only a label and a value is complete.
- Cards in one row share the same height; the value lines align across cards.

When the line is a comparison:
- Show the direction arrow, the change and the period it is compared with: "↑ 8.2% vs Nov 1-6". Add the absolute change when it matters ("↑ ₴ 31 200 (8.2%)").
- A partial period is compared with the same days of the previous period ([dashboards.md](dashboards.md#time-ranges-and-comparisons)), and the label says so ("Paid out, Dec so far").
- Every metric has a polarity. For lower-is-better metrics (refund rate, cost, payout time) a decrease is green.
- Rates change in percentage points ("↓ 0.6 pp").
- A change below the metric's noise threshold is neutral: `--foreground-secondary`, no arrow color.
- Missing data is not zero: show "-" in `--foreground-tertiary` with no comparison, and a short reason when the API gives one.
- Delta colors use the status `subtle-foreground` tokens and always come with an arrow or sign.

Formatting: one number format per screen through `Intl.NumberFormat` with the user's locale; compact notation (`1.2M`) only for values above 10 000 in KPIs and chart axes. Do not tween numbers on refresh; a changed value may crossfade (150ms at most).

## Charts

**When:** only when the shape of the data matters. For exact lookup, use a table.

**Type:**
- Trend over time: line or area.
- Comparison across categories: bar (horizontal when labels are long).
- Part of a whole with 2-4 parts: stacked bar.
- A value against a target: a KPI with the target in words, or a bar with a target line.
- No pie with more than 4 slices, no gauges, no 3D.

**Series and color:**
- 1-3 series, at most 5; beyond that, small multiples or a table.
- The series that answers the question uses `--chart-1`; the rest use the other chart tokens or `--chart-muted`.
- The same entity has the same color in every chart of the app.
- Colors come from the chart tokens through the chart component's config; never hardcoded.

**Drawing:**
- Horizontal grid lines only, no axis lines or tick marks, 3-5 y-axis ticks, short compact tick labels. Never rotate axis labels; shorten them or switch to horizontal bars.
- Bar and area charts start at zero; line charts may start elsewhere.
- Lines are 2px without dots; a dot appears only on the hovered point.
- Bars have a 4px radius on the end away from the baseline only (top for positive, bottom for negative), and only on the outer segment of a stack.
- Do not draw a line across missing data.
- With 2-4 lines, label each line at its end instead of a legend. A legend only for bars and areas with 2 or more series.

**Reference and comparison** (only when the data has them):
- Target or average: a dashed `--foreground-secondary` line with a short label ("Goal ₴ 570k").
- Previous period: a dotted `--chart-muted` line behind the current one.
- Incomplete current period: the last segment dashed, and "Incomplete" in its tooltip.
- Events: a thin vertical marker with a short label ("Campaign paused").

**Tooltip:** one shared crosshair; the period as the header; values sorted by size; the change versus the comparison period when it exists.

**Behavior:**
- Every chart has a fixed height (280-360px for a main chart, about 180px in a card), and its loading, empty and error states keep that height.
- Animation is off by default, including on data or filter changes. Chart libraries animate by default (Recharts lines for 1.5s, again on every data change), so turn it off explicitly.
- Clicking a bar or segment may filter the table on the same page when the requirements ask for it.

## Tables

Tables are the main component of these dashboards. They follow the design system's table component, built on the project's table library (TanStack Table); these are the behaviors it implements.

**Layout and type**
- Row height, cell padding and text size come from the density (Compact 32, Default 40, Comfortable 48; [tokens.md](tokens.md#density)). Header row height equals body row height.
- Header: cell text size, weight 600, `--foreground`, sentence case, no fill or a `--muted` fill. Body cells weight 400.
- Text columns left-aligned. Numeric columns right-aligned with `tabular-nums` and a fixed decimal count per column. Dates, IDs and phone numbers left-aligned without `tabular-nums`. Header alignment matches its column. Never center a column.
- Dividers: 1px `--border` horizontal lines. Zebra stripes only when the product asks. No vertical lines; a column resize handle appears only while the header is hovered or a column is resized, with a guide line while dragging.
- A table inside a card has no frame or radius of its own; the card clips it. A table directly on the canvas gets `--surface`, `--border` and `--radius-card`.
- Hover: every data row gets an instant hover background. A row that opens a detail view also gets a pointer cursor and keyboard focus.
- Selected row: `--brand-subtle` background. Sorted column: the sort arrow and `--foreground` header text, no fill.

**Content**
- The first column is the human-readable identifier. An entity image (logo, avatar) appears in it only when the API returns one or the PM asks for it; no generated initials as decoration.
- Truncate long text with an ellipsis and show the full value on hover; text containers need `min-w-0`. Never truncate numbers.
- Long code values (paths, URLs, keys) break only at separators.
- Multi-line cells only for genuinely long content; then align the row to the top.
- Status cells use a badge with text, not a colored dot alone.
- Empty cells show "-" in `--foreground-tertiary` when the value is missing; 0 only when the value is zero.

**Totals and grouping** (when the requirements include them)
- A totals row at the bottom, sticky to the bottom of the table viewport, with `--table-total`, weight 600, labelled "Total" with the row count.
- Grouped rows show the group total in the group header.

**Behavior**
- Sticky header always. Sticky first column when the table scrolls horizontally; a pinned actions column on the right when rows have actions. Pinned cells have an opaque `--surface` background and a 1px edge shadow on the scroll side.
- Default sort: the most recent or the most urgent first, as the requirements say.
- Selection: checkbox column, checkboxes visible on hover on desktop and always on touch. A bulk-action bar appears after at least one row is selected, fixed to the bottom of the table viewport.
- Inline row actions only when there are 1-2; otherwise a row menu.
- Inline edit: Enter or blur commits, Esc cancels, the cell confirms the save in place. High-stakes edits go through the detail view.
- Row details: an expandable row for a few extra fields, a side panel for more ([dashboards.md](dashboards.md#detail-views)).
- Column resizing commits on release by default.
- Persist sorting, column visibility, order and sizing per user, with "Reset to default".
- Above about 300 rows, virtualize or paginate.
- Filters, sort, page and tab live in the URL (frontend-architecture owns the mechanics).

**Mobile**
- The table stays a table: horizontal scroll, sticky first column, low-priority columns hidden by breakpoint.
- A card list only when all three hold: rows are independent records, a row has about 5 or fewer meaningful fields, and users do not compare or sort across rows. A card shows the title field, 2-3 key fields and status, and opens the detail on tap.

**States**
- Loading: skeleton rows with the real row height and column count.
- Empty, no data yet: replace the grid with one sentence on what will appear and the primary action. Never only "No data yet".
- Empty, no results: keep the headers, show the active filters and "Clear filters".
- Error: an inline message inside the table body with "Retry"; header and filters stay.

## Formatting

Formatter helpers are shared (frontend-architecture owns their placement); screens never format by hand.

- **Numbers and currency:** `Intl.NumberFormat` with the user's locale decides grouping, decimals, currency symbol position and spacing. Non-breaking space only between a number and a non-currency unit (`10 MB`).
- **Negative numbers:** the true minus sign `−` (U+2212), which has the width of a digit and keeps signed columns aligned. Accounting parentheses only when the PM asks for them. Never red alone: the sign carries the meaning.
- **Positive changes and income** may show `+`; only income or gains get a color, and only when the product uses color for direction.
- **Currency in tables:** follow the requirements. With one currency, put it in the header ("Amount, ₴") and not in the cells. With mixed currencies, either a currency column (no sign in the amount cells) or the sign in each cell; totals state their currency and conversion rate.
- **Missing values:** "-" in `--foreground-tertiary`, distinct from 0 and from N/A when the API distinguishes them.
- **Dates and times:** relative time ("2 h ago") only within the last 24 hours, absolute dates otherwise ("Dec 4", with the year when it is not the current year), the full absolute time on hover. Exact timestamps (transactions, logs) are absolute. `Intl.DateTimeFormat` with the user's locale.
- **Percentages:** no trailing zeros in charts (27%, not 27.0%); a fixed decimal count per table column.
