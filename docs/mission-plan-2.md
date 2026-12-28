# Plan: two more number helpers

Small steps, in this order. One step per phase, never both in one. Keep the style of `src/math.ts`: pure named exports,
no new dependency, tests in `test/math.test.ts`.

## 1. `square(n)`

`square(n: number): number` in `src/math.ts`, `n * n`. Test a positive number, a negative number, zero and `NaN`.

## 2. `isPositive(n)`

`isPositive(n: number): boolean` in `src/math.ts`. True for numbers above zero, `Infinity` included. False for zero,
negative zero, negative numbers and `NaN`. One test for each of these cases.

## Done

The plan is complete when both steps are built and tested.
