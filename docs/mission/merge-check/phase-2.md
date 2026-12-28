# Phase 2 — merge-check

Plan: `docs/mission-plan-5.md`, step 2 of 6. No open findings in the ledger, so this phase starts the
next step of the plan.

## What changed

- `src/math.ts`: added `export function isNegative(n: number): boolean { return n < 0 }`, placed
  after `cubeOf` and before `clamp`, matching the file's existing order style. Pure, no new
  dependency.
- `test/math.test.ts`: imported `isNegative` and added a `describe('isNegative')` block with seven
  tests:
  - `isNegative(-1)` is `true`
  - `isNegative(3)` is `false`
  - `isNegative(-0.5)` is `true` (non-integer negative)
  - `isNegative(0)` is `false`
  - `isNegative(-0)` is `false` (negative zero, the case the plan names explicitly)
  - `isNegative(NaN)` is `false`
  - signature: assignable to `(n: number) => boolean` and callable as a named export
- `docs/mission/merge-check/phase-2.md` (this file) and one new line in
  `docs/mission/merge-check/ledger.md`.

## Evidence

Dependencies were installed first (`bun install`: `@types/bun@1.4.2`, `typescript@5.9.3`).

Baseline before the change:

```
bun test  -> 26 pass, 0 fail, 38 expect() calls (1 file)
bun run typecheck -> clean (exit 0)
```

After the change:

```
bun test  -> 33 pass, 0 fail, 45 expect() calls (1 file)
bun run typecheck -> clean (exit 0)
```

The seven new tests are additive; no existing test was modified, skipped or removed, and the
previous 26 tests still pass.

## Decisions

- Implemented the rule as the single comparison `n < 0` rather than an explicit branch per input.
  In IEEE arithmetic `-0 < 0` is `false` and `NaN < 0` is `false`, which is exactly what the plan
  asks for ("false for zero, negative zero and `NaN`"); no `Object.is` or `Number.isNaN` guard is
  needed, and the function stays one pure expression.
- Kept the helper in `src/math.ts` with tests in `test/math.test.ts`, as the plan requires the
  style of `src/math.ts` and a single `bun:test` file per module.
- Tested the two non-integer/edge forms the plan names (`-0`, `NaN`) as separate tests so a future
  refactor that switches to e.g. `Math.sign(n) < 0` or `Object.is` comparisons fails loudly.
- Nothing under `.github/`, `.gitlab*` or `.nax/` was touched.

## What I could not verify

- No CI run: the workflows in `.github/workflows/` (which must not be changed) were not executed
  here; only the local `bun test` and `bun run typecheck` commands from `package.json`.
- The plan's remaining four steps (`halfOf`, `lastDigit`, `isMultipleOf`, `sumOf`) are
  intentionally not started — one step per phase.
- No merge with `main` was exercised in this phase; only the local working tree was built and
  tested.

## Open findings

None. No questions for a person came up in this phase.
