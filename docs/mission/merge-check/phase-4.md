# Phase 4 — merge-check

Plan: `docs/mission-plan-5.md`, step 4 of 6. The ledger had no open findings, so this phase starts
the next step of the plan (`lastDigit`).

## What changed

- `src/math.ts`: added
  ```ts
  export function lastDigit(n: number): number {
    if (!Number.isInteger(n)) throw new RangeError('lastDigit: integers only')
    return Math.abs(n % 10)
  }
  ```
  placed after `halfOf` and before `clamp`, matching the file's append-in-plan-order style. Pure,
  no new dependency.
- `test/math.test.ts`: imported `lastDigit` and added a `describe('lastDigit')` block with eight
  tests:
  - `lastDigit(0)` is `0`, and `Object.is(lastDigit(0), 0)` is `true` (canonical positive zero)
  - `lastDigit(17)` is `7`
  - `lastDigit(-17)` is `7` (never negative)
  - `lastDigit(1.5)` throws a `RangeError` whose message is exactly `lastDigit: integers only`
  - `lastDigit(-9)` and `lastDigit(9)` both return `9`
  - `lastDigit(-0)` is canonical `+0`
  - `NaN` and `Infinity` (also non-integers) throw the same exact `RangeError`
  - signature: assignable to `(n: number) => number` and callable as a named export
- `docs/mission/merge-check/phase-4.md` (this file) and one new line in
  `docs/mission/merge-check/ledger.md`.

## Evidence

Dependencies were installed first (`bun install`: `@types/bun@1.4.2`, `typescript@5.9.3`,
5 packages installed).

Baseline before the change:

```
bun test          -> 38 pass, 0 fail, 51 expect() calls (1 file)
bun run typecheck -> clean (exit 0)
```

After the change:

```
bun test          -> 46 pass, 0 fail, 63 expect() calls (1 file)
bun run typecheck -> clean (exit 0)
```

The eight new tests are additive: no existing test was modified, skipped or removed, and all 38
tests that passed before still pass.

## Decisions

- Implemented the digit as `Math.abs(n % 10)`. `%` already yields the correct digit for positive
  integers and `Math.abs` removes the sign for negative integers, so `-17 -> 7` as the plan
  requires ("never negative"). `Math.abs` also canonicalises `-0` to `+0`, so `lastDigit(-0)` and
  `lastDigit(0)` both return positive zero.
- Used `Number.isInteger(n)` as the guard. It rejects fractions, `NaN` and `±Infinity` in one
  check, so every non-integer argument throws the exact `RangeError` the plan names. The message
  string is asserted with `toThrow(new RangeError('lastDigit: integers only'))`, which compares
  message text in Bun, so a rewording would fail the gate.
- Tests cover the four cases the plan names (0, 17, -17, 1.5) plus a "never negative" symmetry
  check, `-0`, the other non-integers (`NaN`, `Infinity`) and a named-export signature check,
  following the pattern phases 1–3 established for every helper in this file.
- I did not touch `.github/`, `.gitlab*` or `.nax/`, and I did not merge with `main`.

## What I could not verify

- No CI run: the workflows in `.github/workflows/` (which must not be changed) were not executed
  here; only the local `bun test` and `bun run typecheck` scripts from `package.json`.
- No merge with `main` was exercised in this phase; only the local working tree on
  `mission/merge-check` was built and tested.
- Very large integers beyond `Number.MAX_SAFE_INTEGER` were not tested; the plan only asks for
  integer arguments and such inputs are outside the representable-integer range this helper
  targets.
- The plan's remaining two steps (`isMultipleOf`, `sumOf`) are intentionally not started — one
  step per phase.

## Open findings

None. No questions for a person came up in this phase.
