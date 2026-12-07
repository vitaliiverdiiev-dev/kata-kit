---
name: frontend-architecture
description: Apply the reusable KataKit Architecture standard when designing, implementing, reviewing, or refactoring React and TypeScript frontend application code; includes layer ownership, slices, state, API, component boundaries, imports, UI primitives, and test placement.
---

# Frontend Architecture - React + TypeScript

Use for substantive React/TypeScript changes. Read the target repository's `CLAUDE.md`, architecture docs and ESLint config before editing. Project-specific exceptions are valid only when documented; **do not silently replace a project's existing architecture**. This skill is a generic default, not a Shiori-only rule or a substitute for automated lint.

## Structure and ownership

Recommended `src/` layers: `app/`, `pages/`, `domain/`, `blueprint/`, `shared/`, optional `test/`, and `main.tsx`. No default root `features/`, `widgets/`, `entities/`.

- `app/`: composition root: startup, providers, gates, routing, shell layout, branding, global styles. Binds blueprint declarations to code (route to page, nav item to badge hook); declares no values of its own. May import pages/domain/blueprint/shared.
- `pages/<page>/`: page slice, composition and page-specific logic. May import domain/blueprint/shared.
- `domain/<domain>/`: product functional slice, with or without a UI component. May import blueprint/shared.
- `blueprint/`: this app's declarations that no single domain owns: route map, environment values, app identity, permission names, app-wide error codes. Data and thin setup only; no business behaviour, no UI. May import shared. A new app gets a new blueprint.
- `shared/`: product/domain-agnostic utilities and UI that would work unchanged in any app. Must not import app/pages/domain/blueprint.
- Ownership before reuse: an item a domain owns (enum, status, limit, table/filter/form config) stays in that domain even when other domains use it; they import it through the domain's `index.ts`. Move an item to `blueprint/` only when no single domain owns it.
- No cross-slice deep imports: consumers enter an independent page/domain slice only through its public `index.ts`. Within a slice, import its internal files directly. Same-layer cross-slice dependencies, if genuinely necessary, must use the other slice's public entrypoint and remain acyclic.
- Only **public independent units** get `index.ts` (typically `pages/<page>`, `domain/<domain>`, `blueprint/<unit>` such as `blueprint/routes`, `shared/ui`, a shared functional module such as `shared/theme`). Do not add `index.ts` to `api/model/helpers/store/hooks/ui/tests` within a slice, or to a unit whose exports an aggregate entrypoint already owns (`shared/ui/composites/<name>/` is exported through `shared/ui/index.ts`). Export only consumers' needs, with explicit named/type re-exports; no `export *`.
- `@/` alias for external app/slice imports; relative paths for same-slice internals. Max two parent traversals (`../../`). Do not evade boundaries by changing import syntax.

## Optional slice segments - add only when needed

```text
<slice>/
├── index.ts
├── <main-component>.tsx         # only if the slice renders a main component
├── <main-component>.test.tsx
├── api/                         # requests.ts, queries.ts, mutations.ts, tests/
├── model/                       # consts.ts, types.ts, schema.ts, config.ts, tests/
├── helpers/                     # helpers.ts, validation.ts, mappers.ts, reducer.ts, tests/
├── store/                       # Zustand store and store-specific operations/tests
├── hooks/                       # React coordination hooks and tests/
├── ui/                          # internal subcomponents, <component>-variants.ts, tests/
└── features/<name>/             # large slice only: one sub-area with its own segments
```

**Large slice:** group the parts of one sub-area in `features/<name>/` inside the slice (`domain/domains/features/table/`), with the same optional segments. A part only that feature uses lives in the feature; a part two features or the slice root use stays in the root segments. From the slice root and inside a feature, import relatively; from a feature to the root or another feature, use the slice alias (`@/domain/domains/model/types`). `features/` exists only inside a slice, never as a root layer.

**Slice root:** a slice with a main component keeps only the main component file, its adjacent test and story (where used) and its `index.ts` (only with its own public API) at the root. All other files go into a segment. A functional module without a main component (e.g. `shared/theme` exposing a provider and a hook) keeps only `index.ts` at its root and places implementation in segments (provider in `ui/`, hook in `hooks/`). Do not invent a main component to fit the shape, and do not scaffold unused segments.

**WHAT / HOW convention**:

- `model/` = **WHAT**: types, request/response schemas (e.g. Zod), allowed values, constants, declarative configs. Model does not own UI classes or import API/helpers/hooks/store/ui; no React logic in model.
- `helpers/` = **HOW**: operations and pure computations: validation of answers, mappers (including API shape conversion), formatters, normalizers, reducers, general selectors, pure events, factories. Small coherent helpers may share one file; avoid one-file-per-function habits and redundant `.safeParse()` wrappers. Mapper location is `helpers/`, not sometimes `api/`.
- `api/` = server communication: `requests.ts` for actual transport, `queries.ts` for TanStack Query, `mutations.ts` for writes. Do not force TanStack Query on a simple fetch. Don't mirror server cache into Zustand unnecessarily.
- `store/` = client state (Zustand only when shared state genuinely needed); simple state/actions in the store file, optional store-specific selectors/reducer/actions. Reducers and separate selectors are not required by Zustand. Distinguish store-specific state helpers from general `helpers/` transformations; avoid cycles.
- `hooks/` = React state/effects and orchestration (including submit handlers using hooks/queries/mutations), and context objects next to the hook that reads them. Trivial handlers can stay inside a component; pure event transformations go in helpers. No pass-through hooks created solely to mirror queries.
- `ui/` = subcomponents owned by a slice and their CVA variants. Extract a subcomponent only when it has an independent meaning (a logo mark, a navigation item, form feedback); keep simple conditional JSX inline and do not split JSX only to reduce line count or to add pass-through props. UI-specific class mappings belong here, never in `model/`. No slice-local CSS files/CSS modules; reusable CSS rules/tokens belong in `app/styles`, Tailwind in JSX, deliberate inline styles when appropriate.

## Strict main component contract

Applies to the **main file of every independently owned component**: page and domain main components, the app root component, `shared/ui/composites/<name>/<name>.tsx`, other custom reusable component slices, and each component file in a `ui/` segment. The **only module-level declarations** are: imports; an optional `type Props`; exactly one **named `export const Component = (...) => ...`**.

No other module-level declaration or statement: no additional components, helper functions, hooks, constants, CVA variants, configuration or context objects, types, exports (including default and re-exports), or side-effect initialization. Move each to its owner: subcomponents and variants → `ui/`; constants, config and types → `model/`; pure operations → `helpers/`; hooks and context objects → `hooks/`; side-effect initialization → `app/` bootstrap.

The rule limits module-level declarations, not component logic. Hooks, derived values, event handlers, callbacks and conditional rendering **inside** the component body are normal. Extract only substantial or reusable logic; do not move every small callback to its own file.

Exceptions: generated shadcn primitive files; files that are not component files (helpers, hooks, config, variants); test and story files.

## Shared UI and styling

- `shared/ui/primitives/<name>/<name>.tsx` for real shadcn primitives on the project's configured primitive library (Base UI, Radix UI or UI SDK); `<name>.stories.tsx` and `<name>.test.tsx` adjacent where used. `shared/ui/composites/<name>/` for genuinely reusable domain-agnostic assemblies. `shared/ui/index.ts` is the public UI entrypoint.
- Which component to use (design system, then base library, then custom) follows `ui-design`'s component sourcing order. The mechanics are here: add a base-library component with its CLI and place it as described below. Restyle a generated primitive through tokens first, then by editing its CVA variants in place while keeping the variant names. Do not rewrite its structure or behavior, and do not wrap it only to restyle it.
- **Variant styling:** when a custom component's Tailwind classes depend on appearance props or states (`size`, `variant`, `color`, `intent`, `active`, `invalid`, `selected`), define them with `class-variance-authority` in `ui/<component>-variants.ts`, following shadcn conventions; use `VariantProps` where it improves typing. Reuse variants a shadcn primitive already provides, and keep native or library `data-*` state styling where it already works. No CVA for static class strings, configuration data or business logic.
- **Repeated styling:** semantic tokens own shared design decisions (their values and visual rules come from `ui-design`), CVA owns appearance variants, a reusable component owns repeated composition. Centralize repetition only when it is a genuine shared design decision. Do not copy long identical class lists across layouts; do not build global class-string objects, extract single utilities into constants, add `@apply` without need, or force unrelated screens into one layout.
- `shared/helpers/cn.ts` owns `cn`; other shared helpers only when truly domain-neutral. Never promote one-off domain functions prematurely.
- Keep shadcn `components.json` aliases consistent (`ui` to shared primitives; `utils` to `cn`), and after the CLI generates a component **move it into its own named folder**, fixing imports/stories. The CLI alone does not create the per-component folder.
- `className` on a design-system component sets layout only (margin, width, grid or flex placement); appearance goes through variants or tokens. No `dark:` color overrides: theme colors switch through tokens. Use `gap-*` between children, not `space-*`.
- Preserve Storybook and the current theme. Visual standards (tokens, accessibility level, touch targets, motion) are owned by `ui-design`. No ad-hoc local stylesheet proliferation.

## Test placement (deterministic)

- The test of a slice's main component is always adjacent at the slice root, regardless of directory name.
- Otherwise compare the immediate parent folder name with the filename segment before its first dot. If they match, the test is adjacent (`button/button.tsx` -> `button/button.test.tsx`).
- If not, the test goes into **`tests/` in that file's immediate parent folder** (`api/tests/requests.test.ts`, `hooks/tests/use-status.test.ts`, `ui/tests/status-row.test.tsx`, `model/tests/schema.test.ts`). Never `__tests__/`, never internal `tests/index.ts`.
- Apply this to new tests; do not relocate existing tests solely to satisfy it.
- `src/test/` is reserved for shared setup/utilities, not a second mirror of the app. Don't create empty test folders. Keep small tests targeted, including error/recovery scenarios.
- A test file may declare a small test-only component (e.g. a `ThemeProbe` that reads a context) or local helper. Do not create production components only for tests; move a helper to `src/test/` only when reuse or setup complexity justifies it.

## Frontend implementation choices

Apply `code-quality`'s library-first and no-accidental-complexity rules: start with the simplest official solution that fully meets the requirement, and add complexity only when justified.

- Before adding a provider, context, state variable, effect, custom hook, lazy-loading wrapper, preload handler, adapter, event listener, error-recovery layer, configuration factory or build plugin, identify the real requirement or demonstrated problem it solves. Weigh it against added files, state transitions, dependencies, debugging effort and runtime cost. This is a judgment, not a checklist to document.
- No speculative improvements or features outside the requested scope. Measure performance work where practical.
- Follow current stable React practices (e.g. derive values during render instead of syncing state in effects); do not adopt an API only because it is new.
- Never shorten code at the cost of security, accessibility, correctness or required error handling.
- **View state in the URL:** filters, sorting, pagination, the active tab and an open detail item live in URL search params through the project's router, so a view survives reload and can be shared. Transient UI state (open menus, hover, unsent input) stays in component state.
- **Optimistic mutations:** one shared hook in a shared functional module's `hooks/` segment (for example `shared/query/hooks/use-optimistic-mutation.ts`) on top of TanStack Query: cache snapshot, optimistic update, rollback on error, invalidation when settled, optional Undo toast. Slices pass the query key and the update function; never copy the rollback logic per slice. When to use it is defined in `ui-design`.
- **Keyboard shortcuts:** one app-level shortcut registry (a provider in `app/` plus a hook in a shared module, or an established library already in the project). Components register shortcuts through it and unregister on unmount; no scattered global `keydown` listeners. Shortcut behavior rules are in `ui-design` (`references/keyboard.md`).
- **Formatters:** one shared set of `Intl`-based formatters (number, currency, percent, date, relative time) in a shared functional module's `helpers/` segment, created once per locale. Screens call them and never format values inline. Output rules (minus sign, missing value, currency placement) are in `ui-design` (`references/data-display.md`).

## Enforcement and review

Respect existing ESLint architecture rules, TypeScript strictness, import/order conventions and component checks; request or implement missing automatic boundaries when tasked. Never mistake a skill for a lint engine: KataKit ships no lint config or fixtures, so each project enforces these rules with its own tooling. Prove coverage with fixtures: reject an extra module-level constant, an extra helper and a second exported component in a main component file (in every main-file location, including `shared/ui/composites`), an internal component at the slice root, an unnecessary nested `index.ts`, `shared` importing `blueprint`, and `blueprint` importing `domain`, `pages` or `app`; accept a generated shadcn primitive and a test-only component inside a test file. Avoid `any`, unsafe casts, non-null assertions, and `React.FC`; prefer named exports and precise public types.

Before completion: check wrong-layer imports, slice boundaries, circular imports, correct semantic ownership, component file contract, test location, lint/typecheck/tests/build and no unnecessary folder scaffolding. Explain any documented exception. Do not commit/push without explicit authorization.
