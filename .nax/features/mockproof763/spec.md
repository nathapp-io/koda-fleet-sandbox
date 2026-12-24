# SPEC: Standalone sum card demo

UI impact: changes

## Summary
Build a small standalone page at `demo/sum-card.html` in this repository. It displays the result of `add(7, 5)` from `src/math.ts` as `7 + 5 = 12`; a Clear button empties the result line. A small pure helper module owns the line formatting and clear-state behavior, with Bun unit tests. Build the page from the approved mock at `.nax/features/mockproof763/mocks/sum-card-demo.html` (v2).

## Motivation
The repository currently provides calculator-style TypeScript functions and Bun tests, but no standalone page demonstrating `add`. This adds a directly viewable demo in the repository without introducing an application framework.

## Design

### Integration
- Existing `src/math.ts` exports the pure function `add(a: number, b: number): number`; use it to calculate the displayed value.
- Existing tests use Bun's `bun:test` conventions in `test/math.test.ts`; add a separate test file for the new helper.
- Keep new TypeScript functions pure, small, and covered by tests, consistent with `.nax/rules/live-check.md`.
- Add a small helper module under `src/` for formatting the expression and representing the cleared line. The page should use that helper and the existing `add` function. Keep the page standalone and in this repository; do not introduce dependencies or a separate application.

## Stories

### US-001 — Build and test the standalone sum card

Create the standalone demo page, a small helper module, and unit tests. Build the page from the approved mock `.nax/features/mockproof763/mocks/sum-card-demo.html` (v2), preserving its card structure, layout, and styling. Its `data-mock-id` attributes are comment anchors only and must not appear in the implementation. The page initially shows exactly `7 + 5 = 12`, with the result computed using `add(7, 5)` from `src/math.ts`. Activating Clear empties the displayed line; the card and Clear button remain visible. The helper is pure and covered for both populated and cleared states.

**Context Files:**
- `src/math.ts` — existing `add` implementation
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
- [integration] Opening `demo/sum-card.html` displays one result line containing exactly `7 + 5 = 12`; activating its Clear button empties that line while leaving the card and button visible.

## Out of Scope
- No general-purpose calculator inputs or configurable operands.
- No framework, build pipeline, or new dependency for the demo.
- No changes to the existing `add` implementation or unrelated math functions.
