# Dashboards

Read when building or reviewing a dashboard page, its navigation, detail views or time controls. Values come from [tokens.md](tokens.md); KPI, chart and table rules are in [data-display.md](data-display.md).

Contents: [Requirements first](#requirements-first) · [Dashboard types](#dashboard-types) · [Page anatomy](#page-anatomy) · [Navigation](#navigation) · [Detail views](#detail-views) · [Time ranges and comparisons](#time-ranges-and-comparisons) · [Freshness and time zones](#freshness-and-time-zones) · [Optional patterns](#optional-patterns)

## Requirements first

Every dashboard is different. Its content comes from the PM or business requirements and from what the backend returns, never from a template.

Before building a new dashboard or screen, confirm with the user (or from the task, ticket or API contract):

1. Who uses it and which decision or task it supports.
2. Which metrics, lists and charts it shows, in which order of importance.
3. What the API returns for each: fields, previous-period values, targets, images, freshness timestamps. Read the API types or contract when they exist.
4. Which filters and time ranges it needs, and the default range.
5. The primary action, if any.

When an item is not specified and cannot be read from the code or contract, ask; do not fill the gap with a plausible-looking metric, comparison or section. Build only what is confirmed. Patterns in [Optional patterns](#optional-patterns) are offered as suggestions, never added by default.

## Dashboard types

Identify the type; it decides the layout.

| Type | Purpose | Shape |
|---|---|---|
| Operational | act on things now (payouts, tickets, moderation) | short KPI row of counts that need action, then the working table |
| Analytical | understand trends and causes | time controls, a main chart, breakdowns, detail table |
| Home / index | orient and jump into sections | one total or status per section, links into each |
| Personal | one person's own data (finance, habits) | the person's key numbers and lists in their order of use |

## Page anatomy

1. Page title (`page-title`) named by its content ("Payouts"), with at most one primary action on the right. No greetings or filler titles.
2. Filter bar and time controls directly under the title, when the page has them.
3. KPI row (3-5 values) when the requirements name key numbers.
4. One main view: a table, or a wide chart followed by its detail table.
5. Secondary panels below or in a narrower column.

- Page blocks are separated by `--space-section`.
- Vary the rhythm: compact KPIs above one wide view. Do not fill a page with rows of identical cards.
- Use a card only for an object the user acts on or a bounded group; plain sections otherwise; never a card inside a card.
- Pages use the full content width. Only description text (75ch), form columns and single fields have a max width.
- A toolbar uses one control style: all bordered or all filled.

## Navigation

- Sidebar (248 expanded, 64 collapsed) with destinations grouped by job, labelled by what the user does there ("Payouts", not "Payout events"). The active item uses `--muted-pressed` and `--foreground`, not the accent fill.
- The sidebar is visually quieter than the content: no colored icon backgrounds, no badges unless the user must act.
- Breadcrumbs only below the second level. Tabs for sibling views of the same object, never for navigation between unrelated pages.
- Below `md`, the same destinations move to a bottom tab bar ([mobile.md](mobile.md)).

## Detail views

- **Page** by default for an object's details.
- **Side panel** (sheet from the right on desktop) when the user must keep the list in view, compare rows or copy from the list.
- **Dialog** only for short, blocking tasks (confirmations, a small form). Never for multi-step flows or errors, and never nested.
- The URL reflects an open detail view, so it can be shared and survives a reload.

## Time ranges and comparisons

Use when the requirements include time-based data.

- Presets: Today, Yesterday, Last 7 days, Last 30 days, Month to date, Last month, Custom. Show only the presets the product needs.
- Comparison is a separate control (previous period, same period last year, none), shown only when the API returns comparison data.
- A partial period is compared with the same stretch of the previous period: December 1-7 against November 1-7, never against the full November.
- The selected range and comparison live in the URL.
- Limit the range to what the chart can show; on long ranges, group by week or month.

## Freshness and time zones

Use when the API returns sync or update times, or the data is delayed or estimated.

- Show "Updated 4 min ago" near the data it describes, with the absolute time on hover.
- States in plain words: live, updating, stale ("Updated 3 h ago" with a Refresh action), offline (keep the last good data and say so).
- Label estimated or delayed numbers as estimated.
- When "today" or daily buckets use a time zone other than the browser's (for example an ad account's zone), show the zone next to the range.

## Optional patterns

Use only when the PM or business asks for them, or when the user accepts them as a suggestion. Each depends on data the backend must provide.

- **Needs attention:** a short list of items that need the user, each with the cause, the action and the deadline ("Card expired. Update it by Dec 9"), shown first on the page and hidden when empty.
- **What changed:** since the user's last visit or this week, the top movers as computed sentences that each carry a number. No sentence without a number; hidden when nothing crossed a threshold. AI-written summaries only when requested, labelled as AI, and linked to the data behind them.
- **Goals and targets:** status in words (On track, At risk) next to the number.
- **Digests:** a weekly or monthly recap by email and on the home page. Never sent empty.
- **Review flows:** a queue of new items with "Mark as reviewed" (for example new transactions).
- **Onboarding:** labelled, removable sample data, or an empty home until the first real action. Every empty container still says what will appear ([states-and-feedback.md](states-and-feedback.md)).
- **Personalization:** pin, hide or reorder home modules; named saved views (name plus URL state); a user-chosen default view. Only for heavily used pages.
- **Export:** CSV of the data behind a table or chart.
- **Streaks:** not used in finance or admin tools.
