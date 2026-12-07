# Forms, filters and search

Read when building or reviewing a form, a settings page, a filter bar or search. Sizes come from [tokens.md](tokens.md); time-range presets are in [dashboards.md](dashboards.md#time-ranges-and-comparisons).

## Forms

- One column, 560-640px wide. Related short fields (city and postal code) may share a row on desktop only.
- Labels above fields, always visible. A placeholder is an example, never the label.
- Help text under the field in `caption`. Errors under the field in danger text with an icon, replacing the help text.
- Validate on blur and on submit, not on every keystroke. On submit, focus the first invalid field.
- Correct `type`, `inputmode` and `autocomplete`; `spellcheck="false"` for emails, codes and IDs. Never block paste. Trim values.
- Textareas grow with their content; `Cmd/Ctrl+Enter` submits a form whose main field is a textarea.
- Autofocus the single primary input on desktop only; never on touch devices.
- Toggles and switches in settings apply immediately and show "Saved" inline. Other forms save with one primary button at the end; Cancel is secondary.
- The submit button keeps its label and shows a spinner while pending; double submission is prevented.
- Warn before leaving a form with unsaved changes.
- Do not ask for information the user already entered in the same flow; prefill it.

## Filters

- Filter bar: search first, then the 2-4 most used filters as controls, then "More filters". Only filters the requirements name.
- Active filters are visible as removable chips with "Clear all".
- Applying a filter keeps the current data visible and shows a subtle loading state; it never blanks the page.
- Filters, sort and time range live in the URL.

## Search

- Search filters as the user types, debounced about 250ms.
- Never show "no results" before the request has finished.
- With no results, show the query and offer to clear it or the filters.
