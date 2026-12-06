---
name: ui-design
description: Design, build, style or review user-facing dashboard UI (pages, tables, forms, KPI values, charts, filters, navigation, dialogs, sheets) with KataKit's design system rules - tokens only, design-system components first, Inter typography, spacing scale, OKLCH color roles, light and dark themes, density levels, CSS-only motion, mobile-first app feel, keyboard shortcuts, and a bounded visual check; avoid the generic AI-made look.
---
# UI Design - calm, premium dashboards

Use for any change that affects how a dashboard looks or behaves for the user: new screens, components, styling, theming, tables, forms, motion, mobile layout, keyboard interaction, or a UI review. Landing pages and marketing sites are out of scope.

**Ownership:** this skill owns what the user sees and does: design-system usage, token values, visual rules, interaction patterns and the visual check. `frontend-architecture` owns where code lives (layers, slices, `ui/` segment, CVA file placement, shadcn CLI mechanics, shared hooks). `code-quality` owns TypeScript and comments, `testing` owns automated tests, `quality-gate` owns final verification. Do not duplicate their rules here.

## The target

Dashboards for regular, non-developer people. All work apps share one look and flow, and all personal apps share the same look; only the brand accent differs per app. Apple and Stripe direction: calm, crisp, focused and polished, a "million-dollar dashboard". Not too dense, generous and consistent spacing, neutral temperature (not cold, not playful). Only the information and controls the task needs; nothing pulls attention away. Refined motion that exists but never shows off. Light and dark themes are both first-class. On a phone it feels like a native app.

Not the target: the developer-tool look (dense monospace chrome), and the generic AI look (see [anti-patterns](references/anti-patterns.md)).

## 1. Read the project first

1. Read the app's `CLAUDE.md` and find its **Design profile**. If the app has none, propose this one to the user and use the defaults until they confirm:

   ```markdown
   ## Design profile
   - Design system: Punch UI (`@punch/core`) | shadcn + Base UI | shadcn + UI SDK
   - Accessibility: baseline | WCAG 2.2 AA required
   - Keyboard: basic | power-user
   - Density: comfortable (default); compact and mini allowed where the product requires them
   - Brand accent: oklch(...) or "default"
   - Exceptions: <deviation from KataKit defaults and the reason>
   ```

2. Inspect the design system's tokens, components and Storybook before writing markup.
3. Do not redesign unrelated screens. In an established project, its design system wins over these defaults; surface a conflict for a decision instead of silently overriding it.

## 2. Design system first - tokens only (core rule)

- Every app builds on a design system: Punch UI for work projects (itself a shadcn-based design system), shadcn on UI SDK for personal apps, or the system named in the design profile.
- Every visual value comes from a token: color, spacing, radius, shadow, font size, line-height, duration, easing, z-index. Line heights come only from type roles and are whole pixels; no raw `leading-*`. Optical nudges (`optical-center`, `optical-cap`) exist only in the design system. No raw hex or OKLCH in components, no arbitrary Tailwind values (`p-[13px]`, `text-[15px]`), no inline styles for token values. A value the system lacks becomes a new token in the design system, not a one-off in a screen.
- Default token values for all KataKit apps are in [tokens.md](references/tokens.md). Design systems implement them so every app looks the same; a deviation is recorded in the design profile.
- **Component sourcing order** - never build what already exists:
  1. Use the component from the app's design system.
  2. If it is missing, install it from the base library (shadcn registry; UI SDK in UI SDK apps) with its CLI.
  3. Adapt it: tokens first, then the component's CVA variants (keep the variant names); add motion with the motion tokens if needed. Do not rewrite its structure or behavior.
  4. Only when neither has it, build a custom component from the same primitives and tokens, and state the reason.
  In Punch UI, a component added this way becomes part of the design system so every app reuses it.

## 3. Visual rules

Values are in [tokens.md](references/tokens.md); this section states how to use them.

- **Type:** Inter with the OS font as fallback and the browser default smoothing. Only the type roles from the scale and weights 400, 500, 600. Build hierarchy with text color roles and weight before size. Numbers compared in a column use `tabular-nums`; IDs and inline counts do not. Sentence case; no tracked all-caps labels; no decorative monospace.
- **Spacing:** only the 4px scale. Tight inside a group, generous between groups (about 2x); more space above a heading than below it. Use the semantic page, card, section and stack tokens.
- **Density and control size:** density sets table rows only: Comfortable 48 by default, Compact 40 and Mini 32 where the product requires them, never mixed in one table. Controls are 36px with a mouse and 44px on touch (`pointer: coarse`), independent of density.
- **Width:** pages use the full content width; only description text, form columns and single fields have a max width.
- **Color:** a light gray canvas with white cards, and a white sidebar and top bar separated by borders (dark mode uses surface steps). One accent, a few percent of the screen, only for primary actions, selection, focus, links and the highlighted chart series. One or two filled buttons per view. Status always paired with text, icon or sign.
- **Light and dark:** both are required and each is composed, not inverted. Dark uses lighter surfaces for higher layers, a faint light ring instead of shadows, and a slightly lighter, less saturated accent. No transitions while the theme switches.
- **Depth and shape:** borders for structure; cards and panels are border-only. Shadows only for floating layers (popovers, menus, dialogs, sheets, toasts), one elevation scale. Radius by role; nested corners concentric. A card only for an object the user acts on or a bounded group; never a card inside a card; plain sections otherwise.
- **Icons:** one set, one stroke width, sized to the text next to it, outline by default and filled for the active state.
- **Polish:** theme selection, caret, scrollbars and focus ring; `text-wrap: balance` on headings; real ellipsis `…`; non-breaking space between number and unit; 1px outline on images.

## 4. Motion - CSS only

- CSS transitions, `@starting-style` (Tailwind `starting:` with `transition-discrete`), Base UI `data-starting-style` / `data-ending-style` and `--transform-origin`, and same-document View Transitions (React `<ViewTransition>`) for route and tab changes. `interpolate-size` only as an enhancement (Chromium only). No Motion (Framer Motion), GSAP or JavaScript spring libraries.
- Animate `transform` and `opacity` only (color and background for hover and press). Never `transition: all`. Never scale from 0; start at 0.95-0.97 with opacity 0. Popovers and menus grow from their trigger. Animations stay interruptible.
- Durations and easing come from the motion tokens; exit is faster than enter; never `ease-in`.
- Frequency rule: actions used many times a day, keyboard-triggered actions, table rows, sorting and data refresh get no animation. Rare moments (a dialog, a completed setup) may get a little more.
- Press feedback `active:scale-[0.97]` on buttons and tappable rows. Hover effects only for fine pointers.
- No fade-and-slide-up on page sections; no looping decoration.
- `prefers-reduced-motion: reduce`: remove movement and scale, keep short opacity and color fades.

## 5. Life without noise (being tested)

Calm must not mean flat. These details are the shared KataKit signature, defined once in the design system and the same in every app. They are being tested in Punch UI and Adpilot (Dec 2026); keep what works, record what does not.

- **Color with meaning, beyond the accent:** soft status badges, category tag colors, entity icons and avatars in the first table column (platform logo, account avatar), colored KPI deltas.
- **Feedback where something changed:** a created or updated row gets a `--brand-subtle` background that fades out over about 1 second (once, never on a data refresh); a copy button turns into a check; a setting shows "Saved" inline.
- **Empty states with character:** a muted product icon (no colored circle), one sentence and one action.

## 6. Patterns

- Dashboard pages, KPI values, tables (TanStack Table), charts, forms, filters, loading, empty and error states, optimistic updates, toasts and copy: [dashboard-patterns.md](references/dashboard-patterns.md). Read it before building or reviewing any of these.
- Mobile shell, tab bar, sheets, sticky actions, touch and inputs: [mobile.md](references/mobile.md). Design the phone layout first.
- Keyboard navigation, shortcuts and the command palette: [keyboard.md](references/keyboard.md). Read it for any shortcut work and for every app with `Keyboard: power-user`.

## 7. Accessibility

- **Baseline, always:** real `button` and `a` elements, a label for every input, a visible `focus-visible` ring, readable text contrast (tokens are tuned for it), status never by color alone, no hover-only actions, 16px inputs on mobile, hit areas from the token table. These are cheap and help every user.
- **Full accessibility only when the design profile says `Accessibility: WCAG 2.2 AA required`** (or the user asks): then read and apply [accessibility.md](references/accessibility.md). Without the flag, do not spend effort on screen-reader announcements, ARIA live regions, landmark audits or WCAG contrast ratios.

## 8. Process and visual check

Choose the tier from the size of the change. The limits are hard stops.

| Tier | Change | Before building | Visual check |
|---|---|---|---|
| 1 | Small tweak: copy, one style value, one component state | nothing | None by default. At most one screenshot of the changed element, and only when the user asked for a visual change. |
| 2 | Component or screen change | read the relevant reference | One screenshot of the affected screen at 375px and 1280px in the current theme (the other theme too if colors changed). One fix round, then report. |
| 3 | New screen or redesign | a 5-line brief: user and task, primary action, layout, the one detail that makes it specific, density | 375, 768 and 1280px in light and dark, reviewed with [review-checklist.md](references/review-checklist.md). At most two critique and fix rounds. |

- A global change (font, base sizes, spacing scale, color roles) is tried on 2 real screens first, with one capture before and one after, then rolled out across the design system.
- Optical alignment of design-system primitives (button and field text, badge digits, alert icons) is checked once, in the design system, by an automated rendered-pixel (ink) measurement at DPR 2. Screenshots and DOM-metric assertions miss 0.5-1.5px errors. App screens reuse the primitives and do not repeat this check.
- Never loop on screenshot comparisons or chase pixel perfection. When a limit is reached, stop and list the remaining issues for the user.
- The user can say "no visual check" to skip it.
- Use the project's browser or run workflow when available. If no browser or screenshot tool is available, say what remains unverified.
- Never claim a screenshot, browser check or device test that was not performed.

## 9. Handoff

Report the screens and states changed, new or changed tokens and components (and whether they belong in the design system), the visual-check tier and what was actually checked, and remaining issues. Coordinate tests with `testing` and the final checkpoint with `quality-gate`. Do not commit or push without explicit authorization.
