---
name: ui-design
description: Design, build, style or review user-facing dashboard UI (pages, tables, forms, KPI values, charts, filters, navigation, dialogs, sheets) with KataKit's design system rules - design-system components and tokens only, content from requirements and backend data (never invented), Inter typography, spacing and radius scales, OKLCH color roles, light and dark themes, table density, CSS-only motion, mobile app feel, keyboard shortcuts, and a bounded visual check; avoid the generic AI-made look.
---
# UI Design - calm, premium dashboards

Use for any change that affects how a dashboard looks or behaves for the user: new screens, components, styling, theming, tables, forms, charts, motion, mobile layout, keyboard interaction, or a UI review. Landing pages and marketing sites are out of scope.

**Ownership:** this skill owns what the user sees and does: design-system usage, token values, visual rules, interaction patterns and the visual check. `frontend-architecture` owns where code lives (layers, slices, `ui/` segment, CVA placement, shadcn CLI mechanics, shared hooks and helpers). `code-quality` owns TypeScript and comments, `testing` owns automated tests, `quality-gate` owns final verification.

## The target

Dashboards for regular, non-developer people. All work apps share one look and flow, and all personal apps share the same look; only the brand accent differs per app. Apple and Stripe direction: calm, crisp, focused and polished. Generous but not wasteful spacing, neutral temperature, refined motion that never shows off. Light and dark are both first-class. On a phone it feels like a native app.

"Beautiful" here means the smallest details are right: nested corners are concentric, numbers align on their digits, text sits optically centred, nothing is a pixel off. Spend effort on these details, not on decoration.

## 1. Read the project first

1. Read the app's `CLAUDE.md` and find its **Design profile**. If the app has none, propose this one and use the defaults until the user confirms:

   ```markdown
   ## Design profile
   - Design system: Punch UI (`@punch/core`) | shadcn + Base UI | shadcn + UI SDK
   - Brand accent: oklch(...) or "default"
   - Density: default 40px table rows; 32 and 48 allowed where the product asks
   - Keyboard: basic | power-user
   - Accessibility: baseline | accessible-colors setting | WCAG 2.2 AA required
   - Voice: plain, calm, direct (or the product's own line)
   - Exceptions: <deviation from KataKit defaults and the reason>
   ```

2. Inspect the design system's tokens, components and Storybook before writing markup.
3. Do not redesign unrelated screens. In an established project its design system wins over these defaults; surface a conflict for a decision instead of silently overriding it.

## 2. Core rules

Each rule has its reason; apply the reason at edge cases.

1. **Build from requirements and real data.** Every element on a screen comes from what the PM or business asked for and what the backend returns. Do not invent metrics, comparison lines, avatars, sparklines, badges, goals or sections, and do not add decoration for its own sake. When the content of a dashboard or screen is not specified, ask before building (see [dashboards.md](references/dashboards.md#requirements-first)). *Reason: invented content is wrong data in production and is the clearest sign of a template.*
2. **Design system first, tokens only.** Every visual value comes from a token: color, spacing, radius, shadow, font size, line height, duration, easing, z-index. No raw hex or OKLCH in components, no arbitrary Tailwind values (`p-[13px]`), no inline styles for token values. A missing value becomes a new design-system token. *Reason: one source of values is what makes all apps look the same.*
3. **Component sourcing order.** Never build what already exists:
   1. Use the component from the app's design system.
   2. If it is missing, install it from the base library (shadcn registry; UI SDK in UI SDK apps) with its CLI.
   3. Adapt it: tokens first, then its CVA variants (keep the variant names), then motion tokens. Do not rewrite its structure or behavior.
   4. Only when neither has it, build a custom component from the same primitives and tokens, and state the reason.

   In Punch UI, a component added this way becomes part of the design system. Restyle shadcn defaults (radius, focus ring, menus, toasts) through the tokens; an unmodified shadcn look counts as a defect.
4. **Libraries by behavior, not by function name.** This skill states what a table, chart or primitive must do. Look up how to do it in the current documentation of the installed version (Context7) before writing code. *Reason: API names change between majors; the design decision does not.*
5. **Hierarchy before decoration.** One primary action per view (two at most). Build hierarchy with text color, then weight, then size. Use cards only for objects the user acts on or clearly bounded groups; never a card inside a card.
6. **Frequency decides motion.** Actions used many times a day, keyboard actions, table rows, sorting and data refresh get no animation. Rare moments may get a little more.
7. **Light and dark, composed.** Both themes are designed, not inverted, and checked.
8. **Accessibility baseline always, full accessibility on request.** See section 6.

## 3. Visual rules

Values are in [tokens.md](references/tokens.md); this section states how to use them.

- **Type:** Inter with optical sizes (Display shapes from about 20px), OS font fallback, browser default smoothing. Only the type roles and weights 400, 500, 600. Numbers compared in a column use `tabular-nums`; IDs and inline counts do not. Sentence case; no tracked all-caps labels; no decorative monospace.
- **Spacing:** only the 4px scale and the semantic page, card, section and stack tokens. Tight inside a group, wider between groups; more space above a heading than below it.
- **Sizes:** controls 36px with a mouse (32 small, 40 large) and 44px on touch. Table rows 40 by default, 32 when the product asks for compact, 48 for airy; never mixed in one table.
- **Width:** pages use the full content width; only description text, form columns and single fields have a max width.
- **Color:** light gray canvas, white cards, white sidebar and top bar separated by borders (dark mode uses surface steps). One accent, a few percent of the screen: primary actions, selection, focus, links, the highlighted chart series. Status always paired with text, icon or sign.
- **Shape:** radius by role (control 8, card 12, dialog 16). Nested corners are concentric: inner radius = outer radius - border - padding; when the padding is as large as the outer radius, the inner element keeps its own role radius. The design system computes nested values; screens never pick a radius by eye.
- **Depth:** borders for structure; cards and panels are border-only. Shadows only on floating layers (popovers, menus, dialogs, sheets, toasts, a dragged item).
- **Icons:** one set, one stroke width, sized to the adjacent text, outline by default and filled for the active state.
- **Polish:** theme selection, caret, scrollbars and focus ring; `text-wrap: balance` on headings; the ellipsis character `…`; non-breaking space between a number and a non-currency unit; 1px outline on images.

## 4. Motion - CSS only

- CSS transitions, `@starting-style`, and the primitive library's open and close state attributes. No Motion (Framer Motion), GSAP or JavaScript spring libraries.
- Animate `transform` and `opacity` only (color and background for hover and press). Never `transition: all`. Never scale from 0; start at 0.95-0.97 with opacity 0. Popovers and menus grow from their trigger; dialogs scale from their centre. Animations stay interruptible.
- Durations and easing come from the motion tokens; exit is faster than enter; never `ease-in` for anything entering or responding to input.
- Press feedback: a slight scale on buttons through the design system's press utility; a background change on rows and list items (never scale a row).
- View Transitions only for rare hierarchical moves (list to detail, onboarding steps). Tab switches and keyboard navigation are instant.
- Tooltips: the first one waits about 500ms; neighbours then open instantly without animation.
- `prefers-reduced-motion: reduce`: remove movement and scale (View Transitions included), keep short opacity and color fades.

## 5. Patterns

Read the reference before building or reviewing any of these:

| Topic | Reference |
|---|---|
| Requirements intake, dashboard types, page anatomy, navigation, detail views, time controls, freshness, optional patterns (what changed, digests, onboarding, personalization, export) | [dashboards.md](references/dashboards.md) |
| KPI values, charts, tables, number, currency and date formatting | [data-display.md](references/data-display.md) |
| Loading, empty, error, optimistic updates, undo, toasts, alerts, feedback | [states-and-feedback.md](references/states-and-feedback.md) |
| Forms, filters, search | [forms-and-filters.md](references/forms-and-filters.md) |
| Copy, voice, error and empty-state text | [copy-and-voice.md](references/copy-and-voice.md) |
| Mobile shell, tab bar, sheets, touch, inputs | [mobile.md](references/mobile.md) |
| Shortcuts, command palette, list navigation | [keyboard.md](references/keyboard.md) |
| Token values | [tokens.md](references/tokens.md) |
| Inside the design system: fonts, nested radius, optical utilities, palettes, theme wiring | [design-system-build.md](references/design-system-build.md) |
| Correct and incorrect code pairs | [examples.md](references/examples.md) |
| Reviewing a screen | [review.md](references/review.md) |

## 6. Accessibility

- **Baseline, always:** real `button` and `a` elements, a label for every input, a visible `focus-visible` ring, readable text contrast, status never by color alone, no hover-only actions, 16px inputs on touch, hit areas from the token table. These are cheap and help every user.
- **Default palettes are chosen for beauty**, not for color-blind or low-vision users. Do not dim or desaturate them for accessibility by default.
- **On request only:** when the design profile says `accessible-colors setting` or `WCAG 2.2 AA required`, or the user asks, read [accessibility.md](references/accessibility.md). Accessible colors are then a user-switchable setting, never the default for everyone.

## 7. Process and visual check

Choose the tier from the size of the change. The limits are hard stops.

| Tier | Change | Before building | Visual check |
|---|---|---|---|
| 1 | Small tweak: copy, one style value, one component state | nothing | None by default. At most one screenshot of the changed element, and only when the user asked for a visual change. |
| 2 | Component or screen change | read the relevant reference | One screenshot of the affected screen at 375px and 1280px in the current theme (the other theme too if colors changed). One fix round, then report. |
| 3 | New screen or redesign | the confirmed content list (rule 1) and a 4-line brief: user and task, primary action, layout, density | 375, 768 and 1280px in light and dark, reviewed with [review.md](references/review.md). At most two critique and fix rounds. |

- Run `node <skill-dir>/scripts/check-ui.mjs <changed paths>` on changed UI files and fix what it reports, or state why a finding does not apply.
- A global change (font, base sizes, spacing scale, color roles) is tried on 2 real screens first, with one capture before and one after, then rolled out across the design system.
- Fix everything one look shows before looking again. Never loop on screenshot comparisons or chase pixel perfection in app screens; pixel-level alignment of primitives is checked once in the design system ([design-system-build.md](references/design-system-build.md)). When a limit is reached, stop and list the remaining issues.
- The user can say "no visual check" to skip it. If no browser or screenshot tool is available, say what remains unverified. Never claim a check that was not performed.

## 8. Handoff

Report the screens and states changed, new or changed tokens and components (and whether they belong in the design system), the check-ui result, the visual-check tier and what was actually checked, and remaining issues. Coordinate tests with `testing` and the final checkpoint with `quality-gate`. Do not commit or push without explicit authorization.
