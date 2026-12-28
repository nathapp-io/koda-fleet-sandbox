# Phase 6 — merge-check

Plan: `docs/mission-plan-5.md`, step 6 of 6 (the last step). The ledger had no open findings, so this
phase starts the next step of the plan (`sumOf`). With this step built and tested, the plan's "Done"
condition — all six steps built and tested — is met.

## What changed

- `src/math.ts`: added
  ```ts
  export function sumOf(numbers: readonly number[]): number {
    let total = 0
    for (const n of numbers) total += n
    return total
  }
  ```
  placed after `isMultipleOf` and before `clamp`, matching the file's append-in-plan-order style.
  Pure, no new dependency, no mutation of the input list.
- `test/math.test.ts`: imported `sumOf` (added to the existing named-import list, which stays
  alphabetical) and added a `describe('sumOf')` block with six tests:
  - `sumOf([])` is `0` — empty list, asserted with `Object.is` so it is canonical positive zero
    (the plan's "0 for an empty list")
  - `sumOf([5])` is `5` — one number
  - `sumOf([1, 2, 3])` is `6` — three numbers
  - accepts a `readonly number[]` (`Object.freeze([1, -2, 4])`) and leaves it unchanged — pins the
    `readonly` signature and that the helper does not mutate its argument
  - `sumOf([-1, -2, -3])` is `-6` — negative inputs keep their sign
  - signature: assignable to `(numbers: readonly number[]) => number` and callable as a named
    export
- `docs/mission/merge-check/phase-6.md` (this file) and one new line in
  `docs/mission/merge-check/ledger.md`.

## Evidence

Dependencies were installed first (`bun install`: `@types/bun@1.4.2`, `typescript@5.9.3`,
5 packages installed).

Baseline before the change:

```
bun test          -> 54 pass, 0 fail, 72 expect() calls (1 file)
bun run typecheck -> clean (exit 0)
```

After the change:

```
bun test          -> 60 pass, 0 fail, 80 expect() calls (1 file)
bun run typecheck -> clean (exit 0)
```

The six new tests are additive: no existing test was modified, skipped or removed, and all 54
tests that passed before still pass. 60 - 54 = 6 new tests and 80 - 72 = 8 new `expect()` calls
(three tests assert two things: the empty-list test compares with and without `Object.is`, and the
readonly test checks both the sum and that the input is unchanged).

## Decisions

- An explicit `for...of` accumulation starting from `0` rather than
  `numbers.reduce((a, b) => a + b, 0)`. Both are pure and return `0` for an empty list; the loop
  avoids a closure, keeps a single `+` per element and reads as the plan's definition directly. It
  also never touches the input array, so a frozen array is fine.
- Kept the parameter type exactly as the plan states it, `readonly number[]`, rather than
  `number[]`. That makes the helper usable with readonly tuples/arrays and documents that it does
  not mutate the argument; the `Object.freeze` test pins that behaviour at runtime as well.
- The helper is total: like `isMultipleOf`, the plan names no error case for `sumOf`, so no guard
  was added. `NaN` in the list propagates to a `NaN` result and `Infinity`/`-Infinity` follow IEEE
  addition — an extension beyond the documented domain, not a second error contract.
- Tests cover the three cases the plan names (empty list, one number, three numbers) plus the
  readonly/no-mutation case, negative numbers and a named-export signature check, following the
  pattern phases 1–5 established for every helper in this file.
- I did not touch `.github/`, `.gitlab*` or `.nax/`, and I did not merge with `main`.

## What I could not verify

- No CI run: the workflows in `.github/workflows/` (which must not be changed) were not executed
  here; only the local `bun test` and `bun run typecheck` scripts from `package.json`.
- No merge with `main` was exercised in this phase; only the local working tree on
  `mission/merge-check` was built and tested.
- Behaviour for non-finite or non-number inputs (`NaN`, `Infinity`, floating-point drift such as
  `0.1 + 0.2`) is unspecified by the plan and is therefore only documented, not pinned by tests.
- The plan's "Done" condition is met by this phase's local run; whether the mission itself is
  finished depends on the merge, which is outside this phase.

## Open findings

None. No questions for a person came up in this phase.
