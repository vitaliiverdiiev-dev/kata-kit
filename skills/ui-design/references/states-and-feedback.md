# States and feedback

Read when building loading, empty or error states, optimistic updates, undo, toasts, alerts, or feedback after a user action. Copy for these states is in [copy-and-voice.md](copy-and-voice.md).

## Loading

- Show nothing for the first 300ms. After that, a skeleton that mirrors the final layout exactly (same heights, columns and card sizes), kept for at least 500ms to avoid flicker.
- Skeletons are static or pulse slowly and subtly; no fast shimmer.
- A single small module may use a spinner instead of a skeleton.
- Longer than about 10 seconds: a progress indicator with status text.
- Never show "no results" or an empty state before the request has finished.
- Mark loading regions with `aria-busy="true"`.

## Empty

- Never leave a container blank.
- **No data yet:** one sentence on what will appear here and the action that creates it ("Authorizations appear here after the account owner uses your link." with "Generate link"). A muted product icon is allowed; no colored circle behind it.
- **No results:** keep the structure, show the active filters and "Clear filters".
- **Missing value** in a KPI or cell: "-", never 0 ([data-display.md](data-display.md#formatting)).

## Error

- Say what happened and how to fix it, without apology. Offer "Retry" when it can help.
- Inline errors stay inside the region that failed; the rest of the page keeps working.
- On a failed refresh, keep the last good data visible and say it may be out of date.

## Optimistic updates and undo

- When success is likely (toggle, rename, reorder, archive), update the UI immediately, roll back on error with a short error toast, and refetch when the request settles.
- Use the app's shared optimistic-mutation hook; never write rollback logic per screen (frontend-architecture defines the hook).
- Reversible destructive actions use an Undo window (toast with "Undo", 5-8 seconds). A confirmation dialog only for irreversible actions, with the action named on the button ("Delete 3 accounts").

## Feedback after an action

These details are the shared KataKit "life": defined once in the design system, the same in every app.

- A row created or updated by the user gets a `--brand-subtle` background that fades out over about 1 second, once. Never on a data refresh or on rows the user did not touch.
- A copy button turns into a check for about 1.5 seconds; no toast.
- A setting that saves immediately shows "Saved" inline next to it.
- A submit button keeps its label and adds a spinner while pending; double submission is prevented.

## Toasts

- Bottom right on desktop, bottom center above the tab bar on mobile. At most 3 visible; enter and exit in the same direction.
- Success toasts are short and name the action ("Payout scheduled"). Errors that need action stay until dismissed.
- Toast colors derive from the status tokens.

## Alerts

- Structure: icon, title or text, optional action. The icon is centred on the first line's capital height (the design system's `optical-cap`), not on the line box.
- An action goes in the alert's action slot: on wide screens it is the last column, inside a one-line-high box, so any button height centres on the first line; on a phone it moves under the text. Never a flex row with a button inside the description.
- One-line alerts have no empty rows.

## Rare moments

- At most one celebratory moment per product, at a real milestone (first payout, setup complete, review queue cleared): a short, quiet animation or illustration. Never on a daily path, never on keyboard-triggered actions.
