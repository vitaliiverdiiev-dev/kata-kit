# Copy and voice

Read when writing any visible text: buttons, labels, empty states, errors, toasts, alerts, confirmations.

## Voice

- The default voice is plain, calm and direct, like a competent colleague. The design profile may give the product its own one-line voice; follow it.
- Write what the user would say out loud. No marketing tone, no jokes in errors, no exclamation marks, no "Oops".
- Use the user's words for things ("Payouts", "Accounts"), not internal or technical names.

## Formula for messages

- **Status and alerts:** cause, then next step, then timing when there is one. "Card expired. Update it by Dec 9." "Payout failed: the IBAN is invalid. Fix it to retry."
- **Errors:** what happened, then what to do. Never a raw error code alone; put the code after the sentence when support needs it.
- **Empty states:** what will appear here, then the action that creates it.
- **Confirmations:** the question names the object, the button names the action ("Remove payout account?" with "Remove account" and "Keep").

## Buttons and labels

- Buttons start with a verb and name the result ("Create invoice", not "Submit"). The same action keeps its name through the flow ("Publish" leads to "Published").
- Sentence case everywhere.
- Use the ellipsis character `…` for loading labels and for menu items that open a further step ("Remove…").

## Numbers and units in text

- Format numbers through the shared formatters ([data-display.md](data-display.md#formatting)), also inside sentences.
- Non-breaking space between a number and a non-currency unit (`10 MB`).

## Translation

- Popovers, menus, buttons and dialogs that hold text have no fixed width (use min and max widths).
- Check every new popup with the longest locale (Ukrainian) before handoff.
