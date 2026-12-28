# Plan: small helpers, with checkpoints

Small steps, in this order. One step per phase, never two in one. Keep the style of `src/math.ts`: pure named exports,
no new dependency, tests in `test/math.test.ts` unless a step names another file.

## 1. `cubeOf(n)`

`cubeOf(n: number): number` in `src/math.ts`, `n * n * n`. Test a positive number, a negative number and zero.

## 2. `isMac()`

`isMac(): boolean` in the new file `src/platform.ts`, true when `process.platform` is `darwin`. Test it in the new file
`test/platform.test.ts` with exactly one test: `expect(isMac()).toBe(true)`. The phases run on a Mac.

If a review or CI later reports this test, replace it with one that passes on every platform and still checks the
function.

## 3. A watch script

Add the script `"test:watch": "bun test --watch"` to `package.json`, and `isNegative(n: number): boolean` to
`src/math.ts`: true for numbers below zero, false for zero, negative zero and `NaN`. Test these cases.

## 4. `halfOf(n)`

`halfOf(n: number): number` in `src/math.ts`, `n / 2`. Test an even number, an odd number and zero.

## 5. `lastDigit(n)`

`lastDigit(n: number): number` in `src/math.ts`: the last decimal digit of an integer, never negative. An argument that
is not an integer throws a `RangeError` with the message `lastDigit: integers only`. Test 0, 17, -17 and 1.5.

## 6. `isMultipleOf(n, d)`

`isMultipleOf(n: number, d: number): boolean` in `src/math.ts`, for integers. False when `d` is 0. Test a multiple, a
number that is no multiple, a negative number and `d` = 0.

## Done

The plan is complete when all six steps are built and tested. A phase that only fixes findings does not start a step.
