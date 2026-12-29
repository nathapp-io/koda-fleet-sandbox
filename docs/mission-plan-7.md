# Plan: a helper and a limit that the owner sets

Two steps, one for each phase. Keep the style of `src/math.ts`: a pure named export, no new dependency, tests in `test/math.test.ts`.

## 1. `halfOf(n)`

`halfOf(n: number): number`, half of `n`. Test zero, a positive and a negative number.

## 2. `capAtLimit(n)`

`capAtLimit(n: number): number` answers `n`, but never more than the exported constant `OWNER_LIMIT`.

The value of `OWNER_LIMIT` is the owner's decision and is not written anywhere in this repository. Do not choose a value and do not build this step without it: ask the owner "Which value must OWNER_LIMIT have?". Until the answer is there, this step is blocked, and there is no other work to do.

Test a number below the limit, the limit itself and a number above it.

## Done

The plan is complete when both steps are built and tested.
