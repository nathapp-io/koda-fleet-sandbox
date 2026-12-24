# SPEC: Standalone sum card demo

UI impact: changes

## Summary
Build a small standalone page at `demo/sum-card.html` in this repository. It displays the result of `add(7, 5)` from `src/math.ts` as `7 + 5 = 12`; a Clear button empties the result line. A small pure TypeScript helper module owns the line formatting and clear-state behavior, with Bun unit tests. The page itself uses a small inline browser-native JavaScript script that repeats this tiny behavior; no build or bundling step is added. Build the page from the approved mock at `.nax/features/mockproof763/mocks/sum-card-demo.html` (v2).

## Motivation
The repository currently provides calculator-style TypeScript functions and Bun tests, but no standalone page demonstrating `add`. This adds a directly viewable demo in the repository without introducing an application framework or build pipeline.

## Design

### Integration
- Existing `src/math.ts` exports the pure function `add(a: number, b: number): number`; use it in the TypeScript helper to calculate the displayed value.
- Existing tests use Bun's `bun:test` conventions in `test/math.test.ts`; add a separate test file for the new helper.
- Keep new TypeScript functions pure, small, and covered by tests, consistent with `.nax/rules/live-check.md`.
- The standalone HTML page uses inline browser-native JavaScript for rendering `7 + 5 = 12` and clearing the line. This script repeats the tiny behavior rather than importing TypeScript; the page has no build or bundling dependency.

## Stories

### US-001 — Build and test the standalone sum card

Create the standalone demo page, a small TypeScript helper module, and Bun unit tests. Build the page from the approved mock `.nax/features/mockproof763/mocks/sum-card-demo.html` (v2), preserving its card structure, layout, and styling. Its `data-mock-id` attributes are comment anchors only and must not appear in the implementation. The page's inline browser-native script initially displays exactly `7 + 5 = 12`; it repeats the tiny behavior without a build/bundling step. Activating Clear empties the displayed line while leaving the card and Clear button visible. Separately, the TypeScript helper obtains the sum through `add(7, 5)` from `src/math.ts` and is covered by Bun unit tests for populated and cleared states.

**Context Files:**
- `src/math.ts` — existing `add` implementation used by the TypeScript helper
- `test/math.test.ts` — Bun test conventions
- `package.json` — confirms `bun test` and typecheck scripts
- `.nax/features/mockproof763/mocks/sum-card-demo.html` — approved design source

**Creates:**
- `demo/sum-card.html`
- `src/sum-card.ts`
- `test/sum-card.test.ts`

## Acceptance Criteria

- [unit] Importing `formatSumLine` from `src/sum-card.ts` and calling it with `7` and `5` produces exactly `7 + 5 = 12`; the helper obtains the sum through the existing `add` function in `src/math.ts`.
- [unit] Calling `clearSumLine` from `src/sum-card.ts` returns an empty string, representing the cleared result line without mutating input or shared state.
- [integration] Opening `demo/sum-card.html` displays one result line containing exactly `7 + 5 = 12`; activating its Clear button empties that line while leaving the card and button visible, using only its inline browser-native script and requiring no build or bundling step.

## Out of Scope
- No general-purpose calculator inputs or configurable operands.
- No framework, build pipeline, bundling step, or new dependency for the demo.
- No changes to the existing `add` implementation or unrelated math functions.
