# Feature: average of two numbers

UI impact: none

## Summary
Add a pure function `average(a: number, b: number): number` to `src/math.ts` and unit tests to `test/math.test.ts`.

## Stories
### US-001: average
Files: `src/math.ts`, `test/math.test.ts`. No other file changes. No new dependency.
`average(a, b)` returns `(a + b) / 2`. It does no validation or rounding: NaN and Infinity follow from the arithmetic.

Acceptance criteria:
1. `average(2, 4)` returns 3.
2. `average(-2, 2)` returns 0.
3. `average(1, 2)` returns 1.5.

## Out of scope
Any other function, any change to existing functions or tests, documentation, a changelog.