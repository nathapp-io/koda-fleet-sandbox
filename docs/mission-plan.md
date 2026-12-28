# Plan: number helpers

Small steps, in this order. One step per phase. Keep the style of `src/math.ts`: pure named exports, no new dependency,
tests in `test/math.test.ts`.

## 1. `isEven(n)`

`isEven(n: number): boolean` in `src/math.ts`. True for even integers, zero and negative even integers included. False
for odd integers, for numbers that are not integers, for `NaN` and for infinities. One test for each of these cases.

## 2. Show the Bun version in CI

In `.github/workflows/ci.yml`, add the step `- run: bun --version` before `bun install`.

If you may not change that file, leave it alone, say in your result that a person has to do it, and go on with step 3.

## 3. `gcd(a, b)`

`gcd(a: number, b: number): number` in `src/math.ts`, the greatest common divisor of two integers, never negative.
`gcd(0, 0)` is 0. An argument that is not an integer throws a `RangeError` with the message `gcd: integers only`. Test
these cases, two negative arguments and one zero argument.

## Done

The plan is complete when steps 1 and 3 are built and tested, and step 2 is either done or left to a person.
