# Anti-patterns - the generic AI look

Read when reviewing a screen, or when a new screen looks "generic". Each item is a concrete, checkable pattern. Remove it unless the design profile documents a reason.

## Layout and containers

- Rows of identical cards with equal weight, filling the page.
- A card inside a card.
- An icon in a colored circle or rounded square above every card title.
- A colored accent bar on one side of a card, list item or quote, used as decoration.
- Decorative containers around content that whitespace already groups.
- Everything centered on a data page.
- A "Welcome back" greeting or a hero banner on a working dashboard.

## Type

- A font other than the design system's font, or a second font for decoration.
- Small tracked all-caps labels ("eyebrows") above headings or values.
- Monospace for numbers, labels or meta as decoration.
- A colored or gradient word inside a heading.
- Gradient text anywhere.
- Weights 700-900 in product UI; more than three weights on a screen.
- Middle-dot meta strings ("Admin · 3 days ago · 12 items") where a structured layout is clearer.

## Color and effects

- Purple or violet gradients, glowing borders, neon accents.
- The accent used on headings, icons, sorted table headers and decorations instead of only actions, selection and state.
- Decorative glassmorphism and backdrop blur.
- Big, soft, colored shadows; one identical `rgba(0,0,0,.1)` shadow on everything.
- Pure black (#000) or near-black (#0B0B0B, #111) text instead of the foreground token.
- Hardcoded hex values or Tailwind palette colors (`bg-blue-500`) instead of tokens.

## Data display

- The "hero metric" template: a huge number, a tiny label, a gradient accent and a decorative sparkline.
- Sparklines, progress rings or donut charts as filler without a question they answer.
- Pie charts with more than 4 slices; gauges; 3D charts.
- Centered numbers in tables; numeric columns without `tabular-nums`, or `tabular-nums` on IDs and inline counts.
- An empty table grid with only "No data yet" in it.
- Status shown only by a colored dot.

## Components and copy

- Emoji used as icons.
- An arrow (→) appended to every button label.
- Badges on everything ("New", "Beta", "Pro") without meaning.
- Many equal-weight buttons; more than two filled buttons in one view.
- Numbered steps (01, 02, 03) for content that is not a sequence.
- Generic copy: "Get started", "Submit", "Oops! Something went wrong", exclamation marks.
- Placeholder text used as the field label.

## Motion

- Fade-and-slide-up on every section or card on page load.
- `animate-pulse` or shimmer on things that are not loading.
- Looping decorative animation.
- Animation on frequent actions, table rows, sorting or keyboard actions.
- `transition: all`; scaling from 0; bouncy springs.

## The test

Ask: "Would this screen look the same if it were made for a completely different product?" If yes, it is generic. Make the content, hierarchy and one signature detail specific to this product.
