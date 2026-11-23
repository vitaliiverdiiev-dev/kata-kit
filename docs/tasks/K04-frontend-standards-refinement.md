# K04 - Frontend Architecture Standards Refinement

**Repository:** `vitaliiverdiiev-dev/kata-kit`
**Scope:** targeted refinement of existing frontend standards; **not** a new architecture, skill, lint framework or Shiori change.
**Status:** implemented in `frontend-architecture`, `code-quality`, `ui-design` (v0.4.2).

## Context

We are refining KataKit's existing frontend engineering standards after reviewing real-world implementation issues in Shiori. KataKit supports approximately 10-15 React/TypeScript applications sharing a consistent technology stack.

**The established architecture is approved. Do not redesign it.**

Some generated frontend implementations pass project linting but do not fully follow the intended component ownership, file organization, styling and simplicity conventions. Determine whether each problem comes from ambiguous documentation, missing rules, missing enforcement, or ignored instructions.

## Working rules

- Work only in the KataKit repository. Do not modify Shiori.
- Do not create branches, commit or push.
- Read existing instructions and relevant skills before editing; follow the KataKit task-documentation conventions.
- Preserve the backend architecture (v2) and unrelated skills.
- No new skills unless absolutely necessary. Prefer minimal amendments; one authoritative owner per rule; no duplication across skills.
- No unnecessary tooling or abstractions.

## Requirements

1. **Audit first.** Inspect `frontend-architecture`, `code-quality`, `ui-design`, testing and quality-gate rules, skill loading conventions, validation scripts and fixtures. Determine which requirements are explicit, ambiguous, missing, unenforceable by advisory skills alone, or contradictory. Do not rewrite correct rules.
2. **Strict main component file contract.** Applies to the main file of every independently owned component: `pages/`, `domain/`, `app/` where applicable, `shared/ui/composites/`, other custom reusable component slices. Only module-level declarations: imports, optional `type Props`, exactly one named `export const Component`. No additional components, helpers, constants, CVA variants, config objects, context objects, types, exports or side-effect initialization. Component body logic (hooks, derived values, handlers, callbacks, rendering) remains allowed; do not extract every small callback. Utilities, hooks, config, tests and generated shadcn primitives are not main component files; keep the shadcn primitive exception.
3. **File organization and public APIs.** Preserve `app → pages → domain → shared` and the optional segments `api/ model/ helpers/ hooks/ store/ ui/ tests/`, used only as needed. A component slice root holds only its main component, its `index.ts` when it has its own public API, and its adjacent test. No `index.ts` inside internal segments or under an existing aggregate entrypoint such as `shared/ui/index.ts`. Shared functional modules (e.g. `shared/theme`) expose several capabilities without a fake main component and without a flat root of unrelated files.
4. **Internal React components.** Place independently meaningful subcomponents in the owner's `ui/`. Do not extract every JSX fragment, split only to reduce lines, or add pass-through props.
5. **CVA.** Prefer `class-variance-authority` for custom components whose Tailwind styling depends on appearance props/states; follow shadcn conventions; keep variants out of main component files and out of domain `model/`; use `VariantProps` where useful. No CVA for static classes, config, business logic. No duplicate variant systems; keep native/library data-attribute styling; do not rewrite generated primitives.
6. **Library-first.** Inspect the installed library version and official docs, prefer official components/hooks/patterns, customize only for product requirements. shadcn: official components, configured primitive library (Base UI or Radix UI), CLI where appropriate. React: current stable practices, no new API only because it is new. No new dependency when current ones suffice.
7. **Complexity control.** Do not duplicate the code-quality policy; clarify its frontend application. Start with the simplest official solution; justify added providers, contexts, state, effects, hooks, lazy wrappers, preload handlers, adapters, listeners, recovery layers, config factories and build plugins against their cost. No speculative scope. Measure performance where practical. Never weaken security, accessibility, correctness or error handling for brevity. Stay pragmatic, not a boilerplate-inducing checklist.
8. **Repeated styling.** Semantic tokens for shared design decisions, CVA for variants, reusable components for repeated composition, shadcn primitives for common elements. Avoid copied long class lists, global class-string objects, unnecessary `@apply`, single-utility constants and forced shared layouts.
9. **Testing.** Preserve deterministic placement. Small test-only components (e.g. `ThemeProbe`) may live in test files. No production components created only for tests; extract test helpers only when justified. Do not weaken coverage.
10. **Keyboard shortcuts.** General guidance only: ignore editable controls and editable ARIA roles, respect IME composition, avoid modifier collisions, clean up global listeners, be discoverable and accessible. Specific keys (e.g. Shiori's `D` theme toggle) are product decisions. No global shortcut framework without need.
11. **Enforcement.** Clarify the advisory/enforced split. KataKit has no reusable lint config; projects enforce through their own tooling. Recommended fixtures: extra module-level constant, extra module-level helper, multiple exported components, misplaced internal component at slice root, unnecessary nested `index.ts`, accepted shadcn primitive exception, accepted test-only component. Shiori gap (composites not covered by the strict-main rule) is fixed in a separate Shiori task.
12. **Documentation quality.** Concise, direct, non-repetitive, existing terminology, multi-project, one owner per standard, brief cross-references, preserve plugin structure and skill names.
13. **Verification.** Inspect the full diff, check contradictions, public API and test placement, run existing validation, confirm unrelated docs are untouched.
14. **Final report.** Existing standards, confirmed gaps, files modified, rules changed and why, project-specific items, enforcement status, Shiori ESLint follow-up, validation results, unresolved decisions, and any instruction that could force unnecessary files or abstractions.

Stop after implementation and verification. Do not commit or push.
