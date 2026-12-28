# Phase 5 — merge-check

Plan: `docs/mission-plan-5.md`, step 5 of 6. The ledger had no open findings, so this phase starts
the next step of the plan (`isMultipleOf`).

## What changed

- `src/math.ts`: added
  ```ts
  export function isMultipleOf(n: number, d: number): boolean {
    if (d === 0) return false
    return n % d === 0
  }
  ```
  placed after `lastDigit` and before `clamp`, matching the file's append-in-plan-order style.
  Pure, no new dependency.
- `test/math.test.ts`: imported `isMultipleOf` (import list reflowed to a multi-line form to add
  the new name) and added a `describe('isMultipleOf')` block with eight tests:
  - `isMultipleOf(12, 3)` is `true` (the multiple case)
  - `isMultipleOf(12, 5)` is `false` (the no-multiple case)
  - `isMultipleOf(-12, 3)` is `true` (the negative case)
  - `isMultipleOf(12, 0)` is `false` (`d` = 0)
  - `isMultipleOf(0, 0)` is `false` (zero is not a multiple of zero either)
  - `isMultipleOf(0, 5)` is `true` (zero is a multiple of any non-zero integer)
  - both operands negative-divisor checks: `isMultipleOf(12, -3)` is `true` and
    `isMultipleOf(12, -5)` is `false`
  - signature: assignable to `(n: number, d: number) => boolean` and callable as a named export
- `docs/mission/merge-check/phase-5.md` (this file) and one new line in
  `docs/mission/merge-check/ledger.md`.

## Evidence

Dependencies were installed first (`bun install`: `@types/bun@1.4.2`, `typescript@5.9.3`,
5 packages installed).

Baseline before the change:

```
bun test          -> 46 pass, 0 fail, 63 expect() calls (1 file)
bun run typecheck -> clean (exit 0)
```

After the change:

```
bun test          -> 54 pass, 0 fail, 72 expect() calls (1 file)
bun run typecheck -> clean (exit 0)
```

The eight new tests are additive: no existing test was modified, skipped or removed, and all 46
tests that passed before still pass. 54 - 46 = 8 new tests and 72 - 63 = 9 new `expect()` calls
(one test asserts two cases).

## Decisions

- The guard is ordered so `d === 0` is answered before the modulo: `n % 0` in JavaScript is `NaN`,
  and `NaN === 0` is already `false`, but an explicit early return states the plan's "False when
  `d` is 0" rule directly and keeps `isMultipleOf(NaN, 0)`-style inputs deterministic.
- Used `n % d === 0` rather than `Number.isInteger(n / d)`. For the plan's integer domain both are
  equivalent, but `%` avoids a division and stays exact for results near the safe-integer limit;
  it also handles negative `n` and negative `d` without special cases (`-12 % 3` is `-0`, and
  `-0 === 0` is `true`).
- Like `lastDigit`, `isMultipleOf` is total: it never throws. Unlike `lastDigit` the plan names no
  error message for non-integer input — it only defines the helper "for integers" — so no
  `RangeError` guard was added. For a non-integer divisor the function simply reports whether the
  floating-point remainder is zero (e.g. `isMultipleOf(1, 0.5)` is `true`), which is a harmless
  extension beyond the documented domain rather than a second, unrequested error contract.
- Tests cover the four cases the plan names (multiple, no multiple, negative number, `d` = 0) plus
  `0` / `0`, `0` with a non-zero divisor, the negative-divisor symmetry and a named-export
  signature check, following the pattern phases 1–4 established for every helper in this file.
- I did not touch `.github/`, `.gitlab*` or `.nax/`, and I did not merge with `main`.

## What I could not verify

- No CI run: the workflows in `.github/workflows/` (which must not be changed) were not executed
  here; only the local `bun test` and `bun run typecheck` scripts from `package.json`.
- No merge with `main` was exercised in this phase; only the local working tree on
  `mission/merge-check` was built and tested.
- Behaviour for non-integer arguments (`NaN`, `Infinity`, fractions) is unspecified by the plan and
  is therefore only documented, not pinned by tests.
- The plan's last step (`sumOf`) is intentionally not started — one step per phase.

## Open findings

None. No questions for a person came up in this phase.
