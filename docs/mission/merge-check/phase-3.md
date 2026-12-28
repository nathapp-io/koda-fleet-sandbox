# Phase 3 — merge-check

Plan: `docs/mission-plan-5.md`, step 3 of 6. The ledger had no open findings, so this phase starts
the next step of the plan (`halfOf`).

## What changed

- `src/math.ts`: added `export function halfOf(n: number): number { return n / 2 }`, placed after
  `isNegative` and before `clamp`, matching the file's existing append-in-plan-order style. Pure,
  one expression, no new dependency.
- `test/math.test.ts`: imported `halfOf` and added a `describe('halfOf')` block with five tests:
  - `halfOf(8)` is `4` (even number)
  - `halfOf(3)` is `1.5` (odd number)
  - `halfOf(0)` is `0`, and `Object.is(halfOf(0), 0)` is `true` (canonical positive zero)
  - `halfOf(-9)` is `-4.5` (negative odd number)
  - signature: assignable to `(n: number) => number` and callable as a named export
- `docs/mission/merge-check/phase-3.md` (this file) and one new line in
  `docs/mission/merge-check/ledger.md`.

## Evidence

Dependencies were installed first (`bun install`: `@types/bun@1.4.2`, `typescript@5.9.3`,
5 packages installed).

Baseline before the change:

```
bun test        -> 33 pass, 0 fail, 45 expect() calls (1 file)
bun run typecheck -> clean (exit 0)
```

After the change:

```
bun test        -> 38 pass, 0 fail, 51 expect() calls (1 file)
bun run typecheck -> clean (exit 0)
```

The five new tests are additive: no existing test was modified, skipped or removed, and all 33
tests that passed before still pass.

## Decisions

- Implemented the helper as the single expression `n / 2` rather than a branch, matching the
  style of `cubeOf` (`n * n * n`) and `isNegative` (`n < 0`). The plan describes exactly `n / 2`.
- Tests cover the three cases the plan names (even, odd, zero) plus one negative odd number and a
  named-export signature check, which is the pattern phases 1 and 2 established for every helper in
  this file.
- For the zero case I asserted both `toBe(0)` and `Object.is(..., 0)` so that a later refactor
  which produces `-0` fails loudly, consistent with how `negate`/`sign` zeros are asserted.
- I did not touch `.github/`, `.gitlab*` or `.nax/`, and I did not merge with `main`.

## What I could not verify

- No CI run: the workflows in `.github/workflows/` (which must not be changed) were not executed
  here; only the local `bun test` and `bun run typecheck` scripts from `package.json`.
- No merge with `main` was exercised in this phase; only the local working tree on
  `mission/merge-check` was built and tested.
- The plan's remaining three steps (`lastDigit`, `isMultipleOf`, `sumOf`) are intentionally not
  started — one step per phase.

## Open findings

None. No questions for a person came up in this phase.
